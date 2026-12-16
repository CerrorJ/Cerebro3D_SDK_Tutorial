# 安装与项目结构

业务应用可以从 GitHub Release 安装 SDK 1.0.0，也可以从 `v1.0.0` 源码重新打包。本指南的本地演练站使用同级源码构建出的核心包。两种接入方式都要求支持 ESM 的构建工具，例如 Vite。

## 安装正式发布包

从 [SDK v1.0.0 正式发布页](https://github.com/CerrorJ/Cerebro3D-SDK/releases/tag/v1.0.0) 下载 `cerebro3d-core-1.0.0.tgz`，放在应用根目录后安装。

```sh
pnpm add ./cerebro3d-core-1.0.0.tgz
```

正式资产的 SHA-256 为 `f4a0181df13b30c1dafbaa54bb66076bddbccfd195369b82dfbeaaa65528ea18`。

## 从封版源码重新打包

在 SDK `v1.0.0` 检出的根目录安装依赖并打包。`prepack` 会生成 ESM 产物与 TypeScript 声明，归档还包含包说明与 MIT 许可证。克隆命令和基准提交见[快速上手](/guide/quick-start)。

```sh
pnpm install --frozen-lockfile
pnpm -C packages/core pack
```

将生成的 `packages/core/cerebro3d-core-1.0.0.tgz` 复制到应用根目录，再执行上面的安装命令。SDK 仓库的 `pnpm check:package --browser` 会在隔离的原生 TypeScript 与 Vue 应用中安装该归档，检查类型、生产构建与指定浏览器中的运行行为。[发布验收命令](/engineering/deployment#sdk-包交付)

## 同级源码联调

先在已检出 `v1.0.0` 的 SDK 仓库执行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm build:core
```

假设你的应用目录与 `Cerebro3D-SDK` 同级，在应用目录运行：

```sh
pnpm add @cerebro3d/core@link:../Cerebro3D-SDK/packages/core
```

这会将包名连接到本地核心包。SDK 运行时依赖由 SDK 自身安装和解析；不要复制 `src` 目录到业务应用中。

## 创建一个 Vue 应用

如果还没有应用，可以先创建 Vue + TypeScript 项目：

```sh
pnpm create vite model-viewer --template vue-ts
cd model-viewer
pnpm install
pnpm add @cerebro3d/core@link:../Cerebro3D-SDK/packages/core
```

上面的相对路径要求 `model-viewer/` 与 SDK 同级。换了目录结构，需要相应调整路径。

如果应用直接使用 `three/webgpu` 或 `three/tsl`（例如接入真实 Three TSL 节点材质），还需要把与 SDK 对齐的版本范围直接声明为应用依赖：

```sh
pnpm add three@^0.183.2
```

## 建议的业务目录

```text
model-viewer/
├─ public/
│  └─ models/part.gltf
├─ src/
│  ├─ components/ModelViewer.vue
│  └─ App.vue
└─ package.json
```

从 `@cerebro3d/core` 包根入口导入公开符号：

```ts
import { CerebroEngine, type EngineOptions } from '@cerebro3d/core'
```

包以 **MIT 许可证**发布，通过 `exports` 仅暴露根入口的 ESM 产物（`dist/index.js`）与 TypeScript 声明（`dist/index.d.ts`）。不要导入 `@cerebro3d/core/src/...`、`@cerebro3d/core/dist/core/EngineKernel` 等内部子路径，也不要使用 CommonJS `require()`。创建实例需要浏览器 DOM 和可用的图形上下文；SSR 应用应在客户端挂载后动态加载 SDK。
