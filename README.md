# LLM Insight Visualizer

<p align="center">
  <img src="https://img.shields.io/badge/LLM-Models-blue" alt="LLM Models">
  <img src="https://img.shields.io/badge/Benchmarks-MMLU-orange" alt="Benchmarks">
  <img src="https://img.shields.io/badge/Pricing-Comparison-green" alt="Pricing">
  <img src="https://img.shields.io/badge/Auto-Update-purple" alt="Auto Update">
</p>

## 项目简介

LLM Insight Visualizer 是一个交互式的主流大模型对比分析平台，旨在帮助开发者，研究人员和 AI 爱好者快速了解各模型厂商的产品能力差异。通过直观的可视化图表，您可以对比不同模型在性能、定价和性价比等方面的表现，从而做出更明智的技术选型决策。

**核心特点：**

- 7 家主流模型厂商全覆盖
- 6 大权威 Benchmark 评测基准实时对比
- Token 价格体系完整呈现
- 性价比分析一目了然
- 每周数据自动更新

---

## 在线访问（存在问题）

**网站地址：** https://6qzrrm6htl9c.space.minimax.io

## 本地打开

由于线上环境网络/权限等原因，用户可能**无法直接访问上述公网地址**。下面是完整的本地运行步骤，你可以在自己的电脑上本地部署并访问本项目。

### 1. 环境准备

- 已安装 **Node.js 18+**（建议使用长期支持版本 LTS）
- 推荐安装 **pnpm** 作为包管理器：

```bash
npm install -g pnpm
```

### 2. 安装依赖

```bash
pnpm install
```

这一步会根据 `package.json` 自动安装 React、Vite、Recharts、Tailwind 等所需依赖，无需手动逐个安装。

### 3. 启动本地开发服务器

```bash
pnpm dev
```

启动成功后，打开浏览器访问 `http://127.0.0.1:5173/` 即可使用 LLM Insight Visualizer。

### 4. 构建与本地预览（可选）

如果你想以接近生产环境的方式查看页面，可以先构建再预览：

```bash
pnpm build
pnpm preview
```

`pnpm preview` 会启动一个只绑定在 `127.0.0.1` 的本地预览服务器，访问方式同样是浏览器打开 `http://127.0.0.1:4173/`（具体端口以终端输出为准）。

---

## 自动更新

项目配置了定时任务，**每周一上午 9:00** 自动执行以下操作：

1. 调研7大模型厂商最新动态
2. 收集最新 Benchmark 评分和定价信息
3. 更新数据文件并重新构建
4. 自动部署发布最新版本

---

## 包含的模型（2026年最新）

### Azure OpenAI

- GPT-5 (2026) - 旗舰模型，支持 272k 上下文
- GPT-5 Mini (2026)
- GPT-5 Nano (2026) - 边缘计算版本
- GPT-realtime-1.5 - 实时语音交互
- GPT-image-1.5 - 图像生成与编辑

### Meta

- Llama 4 Maverick - 开源主力
- Llama 4 Scout - 超长上下文（1000万Token）
- Avocado (Preview) - 闭源旗舰，对标 GPT-5

### Google

- Gemini 3.1 Pro (2026) - 旗舰多模态
- Gemini 3.1 Flash Lite (2026) - 最低成本版本
- Nano Banana 2 - 图像生成

### 通义千问（阿里）

- Qwen3.5-Plus (2026) - 开源旗舰，MoE架构
- Qwen3.5-122B-A10B
- Qwen3.5-Flash

### 字节跳动

- Seed 2.0 Pro
- Seed 2.0 Lite
- Doubao 2.0
- Seedance 2.0 - 视频生成

### Minimax

- MiniMax M2.5 (2026) - Agent原生设计

### 智谱AI

- GLM-5 (2026) - 旗舰开源
- GLM-4.7
- GLM-Image (2026)

---

## 评估维度介绍

### 1. Benchmark 评测基准

| 评测基准 | 英文名 | 说明 |
|---------|--------|------|
| MMLU | Massive Multitask Language Understanding | 大规模多任务语言理解，涵盖57个学科 |
| MMLU-Pro | MMLU Professional | MMLU的专业版升级，难度更高 |
| GPQA | Graduate-Level Google-Proof Q&A | 研究生水平问答测试 |
| HumanEval | HumanEval | 代码生成能力基准 |
| SWE-bench | SWE-bench Verified | 软件工程能力基准 |
| MATH-500 | MATH-500 | 数学问题求解基准 |

### 2. 能力矩阵

| 能力维度 | 说明 |
|---------|------|
| 文本 | 文本生成与理解能力 |
| 音频 | 语音识别与合成能力 |
| 视频 | 视频理解与生成能力 |
| 图像 | 图像识别与理解能力 |
| 代码 | 编程与代码生成能力 |
| 推理 | 逻辑推理与问题解决能力 |

### 3. 价格体系

- **输入价格**：每百万输入 Tokens 的费用
- **输出价格**：每百万输出 Tokens 的费用
- **上下文长度**：模型支持的最大上下文窗口

---

## 技术栈

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 6
- **可视化库**：Recharts
- **样式方案**：Tailwind CSS + 自定义 CSS
- **图标资源**：Lucide React

---

## 项目结构

```
llm-visualization/
├── src/
│   ├── App.tsx          # 主应用组件
│   ├── App.css         # 样式文件
│   ├── data/
│   │   └── llmData.ts  # 模型数据配置
│   └── index.css       # 全局样式
├── dist/               # 构建产物
└── package.json        # 项目配置
```

---

## 数据来源

所有数据严格来源于各厂商官方网站：

- Azure OpenAI 官方定价页
- Meta AI 官方博客
- Google AI 开发者文档
- 阿里云百炼定价页
- 火山引擎产品页
- Minimax 官方文档
- 智谱AI 开放平台
- Hugging Face 评测官网
- LangDB 基准测试数据库

---

## License

MIT License

---

*本项目由 MiniMax Agent 自动生成并维护*
*最后更新时间：2026年3月*
