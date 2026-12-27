'use client';

import { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';

function Choices({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: string[];
  selected: number;
  onSelect: (index: number) => void;
}) {
  return (
    <fieldset aria-label={label} className="lab-choice">
      {options.map((name, i) => (
        <button
          key={name}
          aria-pressed={selected === i}
          onClick={() => onSelect(i)}
        >
          {name}
        </button>
      ))}
    </fieldset>
  );
}

export function RetrievalLab() {
  const [scale, setScale] = useState(1);
  const [metric, setMetric] = useState(0);
  const candidates = [
    { name: '小狗', x: 0.9 * scale, y: 1.1 * scale, color: '#235e8a' },
    { name: '苹果', x: -1, y: -1, color: '#9c5018' },
  ].map(({ name, x, y, color }) => ({
    name,
    x,
    y,
    color,
    score: [
      (x + y) / (Math.SQRT2 * Math.hypot(x, y)),
      Math.hypot(x - 1, y - 1),
      Math.abs(x - 1) + Math.abs(y - 1),
    ][metric],
  }));
  const [dog, apple] = candidates;
  const tie = Math.abs(dog.score - apple.score) < 1e-9;
  const best = (
    metric === 0 ? dog.score > apple.score : dog.score < apple.score
  )
    ? dog
    : apple;

  return (
    <>
      <p>以小猫 (1, 1) 为查询。只改变小狗向量的长度，第一名会变吗？</p>
      <Choices
        label="相似度度量"
        options={['余弦相似度', '欧氏距离', '曼哈顿距离']}
        selected={metric}
        onSelect={setMetric}
      />
      <svg viewBox="0 0 390 240">
        <title>以原点为起点的三个向量，虚线连接查询与两个候选</title>
        <path d="M50 175H350 M145 10V230" fill="none" stroke="#b5c9be" />
        <text x="129" y="169" fontSize="12" fill="#547364">
          0
        </text>
        {candidates.map(({ name, x, y, color, score }, i) => {
          const cx = 145 + x * 35,
            cy = 175 - y * 35;
          return (
            <g key={name} fill={color}>
              <path
                d={`M180 140 L${cx} ${cy}`}
                stroke={color}
                strokeDasharray="4 4"
              />
              <line
                x1="145"
                y1="175"
                x2={cx}
                y2={cy}
                stroke={color}
                strokeWidth="2"
              />
              <circle cx={cx} cy={cy} r="5" />
              <text
                x={i ? cx - 10 : cx + 10}
                y={cy - 5}
                textAnchor={i ? 'end' : 'start'}
                fontSize="14"
              >
                {name} {score.toFixed(3)}
              </text>
            </g>
          );
        })}
        <path d="M145 175L180 140" stroke="#17664e" strokeWidth="2" />
        <circle cx="180" cy="140" r="4" fill="#17664e" />
        <text x="186" y="160" fill="#17664e" fontSize="14">
          小猫 · 查询
        </text>
      </svg>
      <label className="lab-range agent-scale">
        <span>
          小狗向量的倍数 <strong>{scale.toFixed(1)} ×</strong>
        </span>
        <input
          type="range"
          min="1"
          max="4"
          step="0.1"
          value={scale}
          onChange={(e) => setScale(e.target.valueAsNumber)}
        />
      </label>
      <p aria-live="polite">
        小狗 ({dog.x.toFixed(2)}, {dog.y.toFixed(2)}) · 苹果 (−1, −1)。
        {tie
          ? '两者并列。'
          : `按${metric === 0 ? '相似度从高到低' : '距离从小到大'}排序，首先召回${best.name}。`}
      </p>
      <p className="lab-footnote">
        图中数字为度量值。试把倍数调到
        4，再切换度量。向量的方向保持不变，端点却离查询越来越远。
      </p>
    </>
  );
}

type Frame = [string, string];

function Replay({ frames }: { frames: Frame[] }) {
  const [index, setIndex] = useState(0);
  return (
    <>
      <ol className="agent-timeline" aria-live="polite">
        {frames.slice(0, index + 1).map(([stage, detail], i) => (
          <li key={i} aria-current={i === index ? 'step' : undefined}>
            <strong>{stage}</strong> {detail}
          </li>
        ))}
      </ol>
      <div className="lab-choice">
        <button onClick={() => setIndex(0)} disabled={!index}>
          <RotateCcw size={14} />
          重置
        </button>
        <span>
          {index + 1} / {frames.length}
        </span>
        <button
          disabled={index === frames.length - 1}
          onClick={() => setIndex(index + 1)}
        >
          下一步
          <ArrowRight size={14} />
        </button>
      </div>
    </>
  );
}

export function ToolsLab() {
  const [failure, setFailure] = useState(0);
  const [budget, setBudget] = useState(2);
  const rate = 7.2;
  const calls: Frame[] =
    failure === 0
      ? [['汇率查询', '返回 1 美元兑 7.20 元人民币。']]
      : [
          ['汇率查询', '服务超时，尚未获得汇率。'],
          [
            '备用查询',
            failure === 1
              ? '返回 1 美元兑 7.20 元人民币。'
              : '没有可用的汇率记录。',
          ],
        ];
  if (failure !== 2)
    calls.push(['计算器', `10 × ${rate} = ${(10 * rate).toFixed(2)}`]);
  const result =
    calls.length > budget
      ? '调用次数已用完，任务未完成。'
      : failure === 2
        ? '缺少汇率，停止计算并报告原因。'
        : '按本次模拟汇率，10 美元可兑换 72.00 元人民币。';
  return (
    <>
      <p>把 10 美元换算成人民币。选择查询结果和工具调用上限。</p>
      <Choices
        label="查询结果"
        options={['查询成功', '首选超时', '两次均失败']}
        selected={failure}
        onSelect={setFailure}
      />
      <Choices
        label="调用上限"
        options={['限 1 次', '限 2 次', '限 3 次']}
        selected={budget - 1}
        onSelect={(i) => setBudget(i + 1)}
      />
      <Replay
        key={failure + '-' + budget}
        frames={[
          ['规划', '先取得汇率，再计算人民币金额。'],
          ...calls.slice(0, budget),
          ['结束', result],
        ]}
      />
      <p className="lab-footnote">
        模拟数据。每次查询或计算各占用一次调用，规划和汇报不计入上限。
      </p>
    </>
  );
}

function nextMoves(numbers: number[]) {
  return numbers.flatMap((a, i) =>
    numbers.slice(i + 1).flatMap((b, j) => {
      const rest = numbers.filter((_, k) => k !== i && k !== i + 1 + j);
      const operations: [string, number][] = [
        [`${a} + ${b}`, a + b],
        [`${a} × ${b}`, a * b],
        [`${a} − ${b}`, a - b],
        [`${b} − ${a}`, b - a],
        [`${a} ÷ ${b}`, a / b],
        [`${b} ÷ ${a}`, b / a],
      ];
      return operations
        .filter(([, value]) => Number.isFinite(value))
        .map(([label, value]) => ({
          label,
          numbers: [...rest, value].sort((x, y) => x - y),
        }));
    }),
  );
}

function reaches24(numbers: number[]): boolean {
  return numbers.length === 1
    ? Math.abs(numbers[0] - 24) < 1e-9
    : nextMoves(numbers).some((move) => reaches24(move.numbers));
}

export function SearchLab() {
  const [history, setHistory] = useState([
    { numbers: [4, 9, 10, 13], label: '起点' },
  ]);
  const current = history[history.length - 1].numbers;
  // 先复现课件的两条分支，再列出正整数候选。可行性检查独立于展示筛选。
  const moves = nextMoves(current);
  const options =
    history.length === 1
      ? moves.filter((m) => ['4 + 9', '10 − 4'].includes(m.label))
      : moves.filter((m) =>
          m.numbers.every((n) => n > 0 && Number.isInteger(n)),
        );
  const canFinish = reaches24(current);
  return (
    <>
      <p>四张牌各用一次，目标是 24。选一个运算，观察剩余数字。</p>
      <ol className="agent-timeline" aria-live="polite">
        {history.map(({ label, numbers }, i) => (
          <li
            key={i}
            aria-current={i === history.length - 1 ? 'step' : undefined}
          >
            <strong>{label}</strong>剩余 {numbers.join(' · ')}
          </li>
        ))}
      </ol>
      {canFinish && current.length > 1 && (
        <div className="lab-choice">
          {options.map((move, i) => (
            <button key={i} onClick={() => setHistory([...history, move])}>
              {move.label}
            </button>
          ))}
        </div>
      )}
      <p aria-live="polite">
        {!canFinish
          ? '这条分支无法得到 24。回退一步，试另一条路径。'
          : current.length === 1
            ? '得到 24，四张牌恰好各用了一次。'
            : '该节点仍有解。哪一步能保留一条可行路径？'}
      </p>
      <div className="lab-choice">
        <button
          disabled={history.length === 1}
          onClick={() => setHistory(history.slice(0, -1))}
        >
          回退一步
        </button>
        <button
          disabled={history.length === 1}
          onClick={() => setHistory(history.slice(0, 1))}
        >
          <RotateCcw size={14} />
          重新开始
        </button>
      </div>
      <p className="lab-footnote">
        首步展示课件中的两个候选，后续按钮只列正整数结果。可行性由程序穷举四则运算检验，允许中间值为负数或分数。
      </p>
    </>
  );
}

export function EventsLab() {
  const [scenario, setScenario] = useState(0);
  const paths: Frame[][] = [
    [
      ['Worker A', 'v1 复现完成，返回日志。'],
      ['Router', '版本一致，合并复现日志与审查结果。'],
    ],
    [
      ['新指令', '改查 v2。Router 更新当前版本，重新派发任务。'],
      ['迟到事件', 'v1 结果到达，单独归档，不覆盖 v2。'],
      ['Router', '收到 v2 的复现与审查结果，核对后汇报。'],
    ],
    [
      ['Watchdog', 'Worker A 超时，独立检查确认已停滞。'],
      ['恢复', '从已保存的进度重启 A，保留 B 的审查结果。'],
      ['Router', '收到 A 的结果，按任务标识和版本合并后汇报。'],
    ],
  ];
  return (
    <>
      <p>
        同一个项目的测试失败了。观察 Router 怎样在后台任务运行期间接收新事件。
      </p>
      <Choices
        label="事件情境"
        options={['正常完成', '中途改版', '执行者停滞']}
        selected={scenario}
        onSelect={setScenario}
      />
      <Replay
        key={scenario}
        frames={[
          ['Trigger', '规则过滤重复通知，模型判断本次失败需要跟进。'],
          [
            'Router',
            '收到 Started。A 复现 v1，B 并行审查 v1，前台可继续对话。',
          ],
          ['Worker B', '审查完毕，保存 v1 结果。'],
          ...paths[scenario],
        ]}
      />
      <p className="lab-footnote">
        教学模拟。对照三条时间线，找出必须持久化的任务信息，以及可以复用的执行结果。
      </p>
    </>
  );
}
