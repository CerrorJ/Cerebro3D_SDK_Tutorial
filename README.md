<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/public/logo-dark.svg">
    <img src="./docs/public/logo.svg" alt="Cerebro3D SDK 教程" width="72">
  </picture>
</p>

<h1 align="center">Cerebro3D SDK 1.0.0 权威中文指南</h1>

<p align="center"><strong>面向业务开发者的交互式 Web 3D 学习手册与全量公开契约参考，与 <a href="https://github.com/CerrorJ/Cerebro3D-SDK/releases/tag/v1.0.0">Cerebro3D-SDK v1.0.0</a> 同步封版。</strong></p>

<p align="center">
  <code>SDK 1.0.0 同步封版</code> ·
  <code>133 页中文文档</code> ·
  <code>445 项全量 API 契约</code> ·
  <code>Vue 3 / React 18 / 原生 GPU 实操</code> ·
  <code>MIT License</code>
</p>

---

## 这是什么

**Cerebro3D SDK 教程**是 [Cerebro3D-SDK](https://github.com/CerrorJ/Cerebro3D-SDK) `1.0.0` 正式版的官方配套中文权威指南与交互式演练站点（基于 Vue 3 + VitePress 构建）。

它不是脱离代码的静态文档，而是一套直接链接真实 `@cerebro3d/core` 运行时、可在线操作 3D 场景、可编译校验所有示例代码的完整学习手册——帮助前端团队从第一个 3D 模型起步，一路掌握业务编辑工具、生命周期治理、原生 WebGPU / TSL / Physics / WebXR 接入边界与生产发布验收。

## 核心特点

- 从 SDK 源码生成 **445 个包根导出**的声明参考，涵盖 **31 个公开门面**、**211 项门面方法与属性**和 **26 个类型化事件**。构建时逐项核对 SDK 的公开 API 基线。指南另提供 `C3D-*` 错误码速查及 Scene JSON revision 1 快照说明。
- **内置真实可交互 3D 演练场**：文档内嵌真实运行的模型查看器、双片段动画演示、Draco / Meshopt / KTX2 压缩模型加载台、动态 Data / Canvas / 视频纹理台、原生 WebGPU Compute 读回与 PostFX 像素验收台，以及 React 18 StrictMode 压力挂载示例。
- **代码片段即源码**：正文代码通过 region 引用直接来自 `examples/` 中参与 `vue-tsc` 严格类型检查的真实文件，避免示例与实际运行代码失步。
- **零外部 CDN 依赖**：自带教学装配件、双片段动画模型、三种压缩教学样本及本地 Draco / Basis 解码器与许可证文件，支持离线启动与任意子路径静态部署。
- **权威透明的能力边界**：明确区分“公开契约存在”“受控样本通过”与“真实硬件实测”，完整同步 SDK 1.0.0 的 3MF 安全守卫、容器独占、终止故障恢复与跨浏览器/单卡 GPU/无物理头显覆盖边界。

## 内容全景

| 板块 | 核心内容 |
| --- | --- |
| **快速上手与基础** | 安装与 `.tgz` 打包验收、创建引擎、模型加载（9 种格式 / Draco / Meshopt / KTX2 / 3MF 安全守卫）、相机与视口、交互选择、材质与环境、场景查询、网格与坐标轴 |
| **编辑、显示与动画** | 对象变换与 Gizmo、悬停与选择高亮、四通道纹理与 Data/Canvas/视频资源、阴影、后处理视觉语义、时间控制与动画序列编排 |
| **业务工具与可观测性** | 距离/角度/面积测量、世界与部件标注、CSS3D 与 HUD 覆盖层、Scene JSON revision 1 导出与持久化、对象检查器、性能分析、诊断快照与 `C3D-*` 错误码速查 |
| **高阶 Provider 接入** | SDK 架构与能力边界、Provider 共同契约、Physics（Basic / Rapier）、WebGPU Compute 读回、Three TSL NodeMaterial、WebGPU PostFX 管线、WebXR 原生会话生命周期 |
| **工程实践** | 并发加载与五态生命周期（`C3D-CORE-005` / 故障重建）、Vue 3 / React 18 / SSR 接入边界、子路径静态部署与生产验收矩阵、源码阅读与契约维护 |
| **全量 API 与类型参考** | 按业务门面组织的 31 份逐项 API 手册 + 按源码模块组织的 445 项包根导出完整 TypeScript 声明索引 + 中文全文搜索与明暗主题 |

## 本地运行与构建

环境要求：**Node.js 22.12+**、**pnpm 10.23.0**。与同级 [Cerebro3D-SDK](https://github.com/CerrorJ/Cerebro3D-SDK) 仓库保持如下目录结构：

```text
workspace/
├─ Cerebro3D-SDK/          # https://github.com/CerrorJ/Cerebro3D-SDK (v1.0.0)
└─ Cerebro3D-Tutorial/     # 本仓库（如克隆为 Cerebro3D_SDK_Tutorial，按相同层级放置并同步 link 路径）
```

在工作目录克隆 SDK 封版标签，再构建核心包。已有同级 SDK 时，请先确认用于复建的是 `v1.0.0`（提交 `0809092717749b8931404555ac8809d8aa926d64`）。

```sh
git clone --branch v1.0.0 --single-branch https://github.com/CerrorJ/Cerebro3D-SDK.git
cd Cerebro3D-SDK
pnpm install --frozen-lockfile
pnpm build:core

# 2. 启动交互式指南
cd ../Cerebro3D-Tutorial
pnpm install --frozen-lockfile
pnpm dev
```

启动后访问：<http://127.0.0.1:5174/>（在线模型查看器：<http://127.0.0.1:5174/examples/viewer.html>）。

### 常用命令

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 本地开发预览（默认端口 `5174`） |
| `pnpm build` | 执行 API 契约、源码片段与指纹、本地资产、类型与文档链接全套校验，并输出静态站点至 `docs/.vitepress/dist/` |
| `pnpm preview` | 预览生产构建产物（默认端口 `4174`） |
| `pnpm typecheck` | 运行 `vue-tsc --noEmit` 检查配置、主题与全部 Vue / React / TS 示例 |
| `pnpm docs:sync` / `pnpm docs:check` | 与 SDK 发布基线核对公开声明，再同步或校验参考文档、类型与覆盖索引 |
| `pnpm assets:sync` / `pnpm assets:check` | 同步 / 校验本地 Draco / Basis 解码器、压缩样本与许可证 |
| `pnpm lessons:check` / `pnpm lessons:accept` | 校验正文源码 region 与 SDK 运行源码指纹 / 人工复核后接受新基线 |
| `pnpm generate:model` | 重新生成无外链教学装配件与双片段动画 glTF 模型 |

### 子路径静态部署

默认部署在域名根路径；部署到 `/tutorial/` 等子路径时通过环境变量 `DOCS_BASE` 构建：

```powershell
$env:DOCS_BASE = '/tutorial/'
pnpm build
pnpm preview
Remove-Item Env:DOCS_BASE
```

> 交互查看器采用客户端按需动态加载 SDK（未压缩分块约 4.2 MB），普通文档阅读不会初始化图形引擎；生产部署建议启用 gzip / brotli 压缩与静态缓存。

## 项目结构

```text
├── docs/
│   ├── .vitepress/            # VitePress 配置、中文分词搜索、主题与自定义首页
│   ├── guide/                 # 入门、基础、编辑、显示、业务工具与接入教程
│   ├── api/                   # 核心 API 速查 + 自动同步的 31 份门面逐项手册
│   ├── reference/             # 自动同步的 445 项包根公开导出与完整类型声明
│   ├── examples/              # 在线查看器、Vue 组件源码与按任务验收指南
│   ├── advanced/              # 架构设计、能力边界与五大高阶 Provider 教程
│   ├── engineering/           # 生命周期、框架/SSR、部署验收与源码维护
│   ├── resources/             # 封版说明、学习路径、覆盖清单、实战验证与 FAQ
│   └── public/                # 站点图标、教学模型及本地 Draco / Basis 解码资源
├── examples/                  # 参与严格类型检查的 Vue / React / TS / 原生 GPU / XR 示例源码
├── scripts/                   # API 同步器、源码指纹校验、资产同步与模型生成脚本
├── VERIFICATION.md            # 本地构建、跨能力实测与 1.0.0 封版复验记录
└── LICENSE                    # MIT 开源许可证
```

## 版本与封版状态

- 本指南随 Cerebro3D SDK `1.0.0` 同步封版，暂不做增量更新。业务接入可直接使用 [SDK 正式发布包](https://github.com/CerrorJ/Cerebro3D-SDK/releases/tag/v1.0.0)。
- 封版提交、公开契约和对应 CI 记录汇总在[封版说明](./docs/resources/status.md)。本站验证记录见 [VERIFICATION.md](./VERIFICATION.md)。

## 许可证

本项目基于 [MIT](./LICENSE) 许可证开源；`docs/public/` 中附带的 Three.js 解码器与教学样本遵循其附带的 `THREE-LICENSE.txt` 许可条款。
