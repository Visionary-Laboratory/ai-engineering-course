# AI 工程学 · 课程网站

课程网站，沿用《并行计算与算子编程》的绿色侧栏、连续阅读与翻页演示方式。支持本地预览与公开访问。

当前课程包含「模型原理」「并行计算」「智能体开发」各六讲。并行计算分为「01 理解并行计算」（并行基础与性能模型、并行硬件与执行模型）、「02 走进 CUDA 编程」（CUDA编程入门（上）、CUDA编程入门（下））和「03 GPU 与 AI 实践」（FlashAttention、3D Gaussian Splatting），均在 AI 工程学课程内阅读。左右目录共用小节标题和罗马数字编号，下级内容可点击直达。

模型六讲页面集中在 `/model-foundations/lectures/`，对应正文和资源分别集中在 `content/model-foundations/` 与 `public/model-foundations/`。

## GitHub Pages

```sh
pnpm install --frozen-lockfile
pnpm build:pages
```

运行 `node scripts/publish-local.mjs` 将构建产物同步到仓库根目录，再通过 GitHub Pages 发布。该命令静态生成首页、课程目录、下载页和 18 讲页面，处理 `/ai-engineering-course/` 子路径，并保留生成模型与并行计算的嵌入内容。普通本地预览仍使用 `pnpm dev` 和根路径。

`public/model-foundations/materials/*/*.webp` 是本地原课件截图归档，不纳入源码提交和发布产物；教学图解、照片、动态素材与嵌入课件均保留。`scripts/check-content.mjs` 的完整来源截图核验需要本地归档；归档另存时，可设置 `COURSE_SOURCE_ARCHIVE=/绝对路径/materials`。

## 预览

在课程目录双击 `启动课程网站.command`，或在本目录执行 `npm run dev`。

地址：<http://127.0.0.1:3001>

学生接手包不附带 `node_modules`。首次运行时，需要安装 Node.js（已验证 24.19.0）与 pnpm 11.19.0，并执行 `pnpm install --frozen-lockfile`。完整接手步骤见上一层的 `README_先读我.md` 和 `开发交接.md`。

## 内容与原课件对应

| 顺序 | 内容 | 原页数 | 原隐藏页数 | 网页知识段落 |
| --- | --- | ---: | ---: | ---: |
| 1 | 人工神经网络基础 | 165 | 15 | 26 |
| 2 | CNN 与图像识别 | 120 | 1 | 22 |
| 3 | RNN 与 LSTM | 158 | 22 | 23 |
| 4 | Transformer 模型 | 184 | 0 | 28 |
| 5 | 自监督学习 | 112 | 0 | 21 |

合计 739 页、38 个原隐藏页、120 个连续段落（含目录与过渡），保留 25 份独立教学动态素材（GIF 与 MP4）。内容来源为按编号排列的五个原始 PPTX。原 PPT 已由老师单独发给学生，本交接包不重复附带；如需重新提取素材，请将其放入上一层 `PPT材料` 目录。

`content/model-foundations/*.json` 包含每页原文、原始页码、隐藏标记、引用、动态素材、中文讲解，以及新图解的标题与图片来源。`public/model-foundations/materials/` 保存原页的 1920 像素图、缩略图和动态素材，仅作为离线来源存档，不在网站中展示。PPT 原文件没有修改。

主要教学图解为 739 份透明背景 SVG，按原页映射，以 135 类图解呈现模型结构、矩阵运算、计算关系与训练流程。连续推导使用分步高亮或分阶段内容；教学算例注明了示意数据或原课件参数。67 个原始图片元素用于照片、图像样本、模型输出和实验结果；多图片结果保留原来的相对排列，部分图片仅裁取内容区域。没有重新生成实验结果或测量数据。完整对应记录在 `public/model-foundations/diagrams/manifest.json`。网页仅显示教学内容，不显示来源对照、原文、引用入口或原页码；图解标题、说明和分步导航是原生网页组件，SVG 内仅包含图形。

源文件中的独立 GIF / MP4 仍可由“观看动态演示”打开；PPT 原生对象动画不作为动画播放。视频没有额外制作字幕。

## 使用

- 阅读：中文正文、公式、知识点目录、分步骤矢量图解与 5 个简化概念实验。
- 演示：按知识顺序切换图解，可选择是否包含拓展内容。
- `←` / `→`、PageUp / PageDown 翻页；Home / End 跳到首尾。
- `F` 切换专注演示，Esc 退出。Space 在非按钮焦点下翻到下一页。
- 搜索按钮可按知识点、关键词或图解编号定位。
- 图解可放大查看，网址保存当前讲次、模式与页码。

交互实验为对应概念的简化演示，不是完整训练程序：激活函数曲线、3×3 卷积、标量 RNN 状态、简化注意力、MAE 遮挡输入。

## 校验与维护

- `npm run check`：类型检查。
- `node scripts/check-parallel-content.mjs`：检查 GPU 与 AI 实践的 130 页内容及 33 份配图与导入版本一致，并检查六讲入口与资源完整性。
- `npm test`：验证五讲、739 页、原图与媒体、图解映射和素材来源，并检查正文公式；段落页码不得有缺口或重叠。
- `npm run build`：生产编译。

修改课程简介：`lib/course.ts`。修改知识点讲解与范围：`content/model-foundations/*.json`。展示逻辑：`components/lecture-view.tsx`。交互示例：`components/learning-labs.tsx`。主题：`app/globals.css`。

图解定义在 `scripts/diagrams/`，由 `npm run diagrams` 生成。生成脚本读取课程目录 `.course-build/redraw/elements.json` 和 `original-elements/` 缓存，仅把实际使用的图片复制到网站。需要重新提取时，在课程根目录用含 lxml 的 Python 运行 `.course-build/redraw/extract-elements.py`，再生成图解。

课件署名 Xue Yang，网站中文正文依据所给课件整理；课程负责人及考核信息依据本目录课程大纲。课程授课顺序为杨学、张少锋、钟志航、夏纫秋、任麒冰。

公开发布前，运行 `node scripts/prepare-publish.mjs`，从构建产物中排除离线原页截图；教学图解与动态演示仍会发布。
