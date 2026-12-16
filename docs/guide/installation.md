# 安装与项目结构

当前教程使用本地 SDK 包连接，不假设 `@cerebro3d/core` 已经发布到 npm。业务应用需要一个支持 ESM 的构建工具，例如 Vite。

## 在现有项目中安装

先在 SDK 仓库执行：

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

## 通过安装包验证接入

发布或交付前，建议验证真实 tarball。在 SDK 仓库根目录运行打包命令（`prepack` 会自动构建产物、声明文件、包说明与 MIT 许可证）：

```sh
pnpm -C packages/core pack
```

然后将生成的 `packages/core/cerebro3d-core-1.0.0.tgz` 复制并安装到业务应用：

```sh
pnpm add ./cerebro3d-core-1.0.0.tgz
```

这种方式与安装正式发布包完全一致，不依赖本地源码链接。SDK 仓库提供了 `pnpm check:package --browser`（原生 TS 与 Vue 消费者跨浏览器验收）用于验证外部安装包。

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
