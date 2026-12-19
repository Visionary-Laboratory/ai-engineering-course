import { Download } from 'lucide-react';
import { CourseShell } from '@/components/course-shell';
import { courseUrl } from '@/lib/course-url';

const groups = [
  {
    title: '模型原理',
    english: 'MODEL FOUNDATIONS',
    path: '/courseware/model-foundations/',
    files: [
      ['人工神经网络基础', 'Fundamentals of Artificial Neural Networks.pdf'],
      ['卷积神经网络与图像识别', 'CNNs and Image Recognition.pdf'],
      ['循环神经网络与长短期记忆', 'RNNs and LSTMs.pdf'],
      ['Transformer 模型', 'Transformer Models.pdf'],
      ['自监督学习', 'Self-supervised Learning.pdf'],
      ['生成模型 · Part I', 'Part I-Generative.pdf'],
      ['生成模型 · Part II', 'Part II-Generative.pdf'],
    ],
  },
  {
    title: '智能体开发',
    english: 'AGENT DEVELOPMENT',
    path: '/courseware/agent-development/',
    files: [
      ['智能体基础与发展脉络', 'lecture1-2.pdf'],
      ['生成式大语言模型与提示工程', 'lecture2.pptx'],
      ['多智能体与安全', 'lecture3多智能体和安全.pptx'],
    ],
  },
  {
    title: '并行计算',
    english: 'PARALLEL COMPUTING',
    path: '/courseware/parallel-computing/',
    files: [
      ['并行基础与性能模型', '01-introduction.pdf'],
      ['并行硬件与执行模型', '02-execution-models.pdf'],
      ['CUDA 编程入门（上）', '05-cuda-introduction.pdf'],
      ['CUDA 编程入门（下）', '06-memory-hierarchy.pdf'],
      ['FlashAttention', '10-flash-attention.pdf'],
      ['3D Gaussian Splatting', '11-gaussian-splatting.pdf'],
    ],
  },
];

export const metadata = { title: '下载课件' };

export default function DownloadsPage() {
  return (
    <CourseShell title="下载课件">
      <div className="reading-layout downloads-layout">
        <main id="main-content" className="home-content">
          <section className="course-intro compact-intro">
            <div className="eyebrow"><span className="green-rule" />课程资源</div>
            <h1>下载课件</h1>
            <p className="english-title">Course Materials</p>
            <p className="intro-copy">原始 PDF 与 PowerPoint 课件，供课堂备课和离线阅读使用。</p>
          </section>
          {groups.map((group) => (
            <section className="course-section" key={group.title}>
              <div className="section-title"><h2>{group.title}</h2><span>{group.english}</span></div>
              <div className="download-list">
                {group.files.map(([label, file], index) => {
                  const href = courseUrl(group.path + encodeURIComponent(file));
                  return <article key={file}>
                    <span className="download-number">{String(index + 1).padStart(2, '0')}</span>
                    <div><h3>{label}</h3><p>{file.toUpperCase().endsWith('.PPTX') ? 'PowerPoint' : 'PDF'}</p></div>
                    <a className="button secondary small-button" href={href} download><Download size={15} />下载</a>
                  </article>;
                })}
              </div>
            </section>
          ))}
        </main>
      </div>
    </CourseShell>
  );
}
