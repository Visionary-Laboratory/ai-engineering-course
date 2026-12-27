# AI 工程学课程网站

上海创智学院 AI 工程学课程网站，提供连续阅读、演示模式、分层目录和课程资源。

访问课程：<https://visionary-laboratory.github.io/ai-engineering-course/>

## 课程内容

- **模型原理**：人工神经网络基础、CNN 与图像识别、RNN 与 LSTM、Transformer 模型、自监督学习、生成模型。
- **并行计算**：01 理解并行计算（并行基础与性能模型、并行硬件与执行模型）；02 走进 CUDA 编程（CUDA编程入门（上）、CUDA编程入门（下））；03 GPU 与 AI 实践（FlashAttention、3D Gaussian Splatting）。
- **智能体开发**：智能体基础与发展脉络、生成式大语言模型与提示工程、多智能体与安全、智能体评估与架构及记忆管理、工具调用与推理规划及树搜索、多智能体推理与自主协作。六讲共 58 个小节、224 个演示步骤，入口为 `agent-development/`。

共 18 讲。三个章节共用 AI 工程学课程框架；章节使用 `01`、`02`、`03` 编号，小节使用罗马数字。生成模型包含 Part I 与 Part II，提供 43 个阅读主题和 114 个演示步骤。

模型原理的页面、图解、媒体和原版课件统一位于 `model-foundations/`，六讲入口为 `model-foundations/lectures/`。并行计算的六讲内容与资源位于 `parallel-computing/`，在主课程内通过 `lectures/parallel-*` 阅读。

源码中的模型正文位于 `site/content/model-foundations/`，资源位于 `site/public/model-foundations/`；并行计算资源位于 `site/public/parallel-computing/`。

智能体开发前 3 讲位于 `site/lib/agent-content.ts`，第 4 至 6 讲位于 `site/lib/agent-advanced-notes.ts`，内部来源索引保存在 `site/content/agent-development/`。编辑 `site/scripts/agent-catalog.mjs` 后运行 `node site/scripts/agent-figures.mjs`，生成图解与来源映射。原图按 `illustrations.json` 里的页序与裁切区域插入。将两份 PPTX 按原顺序导出 PDF 后，从项目根目录运行 `swift site/scripts/extract-agent-illustrations.swift 第一讲.pdf 第二讲.pdf 第三讲.pdf` 可重新生成前 3 讲的图片。第 4 至 6 讲直接运行 `swift site/scripts/extract-agent-illustrations.swift --advanced`，原 PDF 保存在 `site/public/courseware/agent-development/`。

## 源码与本地开发

`site/` 保存当前网站源码、课程内容、教学图解和嵌入课件。需要 Node.js 22.13 或以上版本及 pnpm：

```sh
cd site
pnpm install --frozen-lockfile
pnpm dev
```

打开 <http://127.0.0.1:3001/>。`pnpm check` 检查类型，`pnpm build` 进行常规生产编译。

## 发布

仓库根目录保留可供 GitHub Pages 直接使用的静态页面。更新源码后，从仓库根目录执行：

```sh
cd site
pnpm build:pages
cd ..
node site/scripts/publish-local.mjs
```

确认页面后提交源码与静态产物，推送至 `main`。GitHub Pages 沿用 `main` 分支根目录发布，网址保持不变。静态产物包含 `.nojekyll`，无需服务器或数据库。

源码保留教学素材；本地缓存、依赖目录和原页截图归档不上传。原版课件生成脚本和 PDF 仍保留在仓库中，历史维护说明见 [LEGACY_MAINTENANCE.md](model-foundations/LEGACY_MAINTENANCE.md)。
