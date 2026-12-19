import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { catalog } from './agent-catalog.mjs';

const green='#17664e', blue='#235e8a', ochre='#9c5018', ink='#203d35';
const colors=[green,blue,ochre,'#684d91', '#486454'];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function label(x,y,t,size=24,color=ink,bold=false,align='middle',max=880){
  const units=[...String(t)].reduce((sum,c)=>sum+(c.charCodeAt(0)>255?1:0.62),0);
  const font=Math.min(size,Math.floor(max/units));
  assert(font>=17, 'Label too long: '+t);
  return `<text x="${x}" y="${y}" text-anchor="${align}" fill="${color}" font-weight="${bold?650:450}" font-size="${font}">${esc(t)}</text>`;
}
const line=(d,arrow=true,color='#618476')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="3" ${arrow?'marker-end="url(#arr)"':''}/>`;
const rect=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
function render(kind,items){
  const n=items.length;
  if(kind==='matrix'){
    const step=302/n;
    return items.map(([a,b,c],i)=>{
      const y=65+step*(i+.5),color=colors[i];
      return rect(28,y-step/2+3,904,step-6,i%2?'#f6f9f7':'#edf5f1')+rect(28,y-step/2+3,6,step-6,color)
        +label(59,y+8,a,23,color,true,'start',208)+label(289,y+8,b,22,ink,false,'start',264)
        +label(589,y+8,c,22,ink,false,'start',320);
    }).join('');
  }
  if(kind==='bars'){
    const max=Math.max(...items.map(x=>+x[1]));
    return items.map(([a,b,c],i)=>{
      const y=66+(i+.5)*295/n,w=470*b/max;
      return label(195,y+8,a,23,ink,true,'end',170)+rect(218,y-15,470,30,'#edf2ef')
        +rect(218,y-15,w,30,colors[i])+label(710,y+8,b+' '+c,22,colors[i],true,'start',220);
    }).join('');
  }
  if(kind==='tree'||kind==='merge'){
    const [root,...leaves]=items,flip=kind==='merge';
    const x=flip?747:210;
    return dot(x,209,90,'#e3f3eb')+label(x,202,root[0],25,green,true,'middle',163)
      +label(x,240,root[1],20,ink,false,'middle',164)
      +leaves.map(([a,b],i)=>{
        const y=52+(i+.5)*310/leaves.length;
        return line(flip?`M468 ${y} C560 ${y} 556 209 650 209`:`M300 209 C402 209 405 ${y} 499 ${y}`)
          +dot(flip?451:514,y,9,colors[i])+label(flip?413:544,y-7,a,24,colors[i],true,flip?'end':'start',380)
          +label(flip?413:544,y+24,b,21,ink,false,flip?'end':'start',380);
      }).join('');
  }
  if(kind==='tokens'){
    return items.map(([prefix,next,score],i)=>{
      const y=76+92*i;
      return label(46,y+39,'t + '+i,22,blue,true,'start')+rect(145,y,420,60,'#eff5f1')
        +label(167,y+39,prefix,24,ink,false,'start',385)+line('M577 '+(y+30)+' h65')
        +rect(665,y,138,60,'#d8efe4')+label(734,y+39,next,25,green,true)+label(868,y+39,score,22,ochre);
    }).join('');
  }
  if(kind==='attention'){
    return items.map(([term,desc],i)=>label(345,125+57*i,term,22,ink,true,'end',180)
      +label(403+78*i,66,term,20,green,true,'middle',74)
      +items.map((_,j)=>rect(370+78*j,88+57*i,67,50,j>i?'#f2f3f3':j===i?green:'#c6e3d5')
      +label(403+78*j,121+57*i,j>i?'×':'✓',25,j===i?'white':j>i?'#85928d':green)).join('')
      +label(796,124+57*i,desc,20,ink,false,'start',150)).join('');
  }
  assert(['flow','loop'].includes(kind));
  const dx=904/n;
  return items.map(([a,b],i)=>{
    const x=28+dx*(i+.5);
    return (i?line('M'+(x-dx+40)+' 172 H'+(x-46)):'')
      +dot(x,172,33,colors[i])+label(x,181,i+1,25,'white',true)
      +label(x,253,a,27,colors[i],true,'middle',dx-12)+label(x,291,b,22,ink,false,'middle',dx-12);
  }).join('')+(kind==='loop'?line(`M${932-dx/2} 125 V77 H${28+dx/2} V123`)+rect(369,58,222,37,'white')+label(480,84,'反馈至下一轮',20,green,true):'');
}

const dir=join(import.meta.dirname,'../content/agent-development');
for(const [i,rows] of catalog.entries()){
  const folder=join(import.meta.dirname,'../public/agent-development/diagrams',String(i+1));
  mkdirSync(folder,{recursive:true});
  const source=JSON.parse(readFileSync(join(dir,(i+1)+'.json'),'utf8'));
  const figures=rows.map((row,j)=>{
    const [start,kind,title,caption,...cells]=row.split('|');
    const end=rows[j+1]?Number(rows[j+1].split('|')[0])-1:source.length;
    assert(+start<=end && (j>0||+start===1));
    const data=cells.map(s=>s.split('/'));
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 417" width="960" height="417" font-family="PingFang SC,Microsoft YaHei,Noto Sans CJK SC,sans-serif">
<title>${esc(title)}</title><desc>${esc(caption)}</desc>
<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10Z" fill="#618476"/></marker></defs>
<rect width="960" height="417" fill="white"/>
${render(kind,data)}
</svg>\n`;
    writeFileSync(join(folder,(j+1)+'.svg'),svg);
    return {start:+start,end,title,caption,kind,labels:data.flat()};
  });
  writeFileSync(join(dir,(i+1)+'.figures.json'),JSON.stringify(figures,null,2)+'\n');
  console.log(i+1,source.length,figures.length);
}
