# 快速上手

先运行教程中的模型查看器，再把最小组件放进自己的项目。本节使用本地 SDK，不依赖 npm 上是否已经发布同名包。

## 准备环境

- Node.js **22.12 或更高版本**。
- pnpm **10.23.0**。
- 支持 WebGL 的现代浏览器，并启用硬件加速。

教程项目和 SDK 按下面的目录关系放置：

```text
工作目录/
├─ Cerebro3D-SDK/
└─ Cerebro3D-Tutorial/
```

## 启动教程

在两个仓库的上级目录获取 SDK 封版源码，再安装依赖并生成包产物。已有 SDK 仓库时，可用 `git rev-parse HEAD` 核对提交是否为 `0809092717749b8931404555ac8809d8aa926d64`。

```sh
git clone --branch v1.0.0 --single-branch https://github.com/CerrorJ/Cerebro3D-SDK.git
cd Cerebro3D-SDK
pnpm install --frozen-lockfile
pnpm build:core
```

然后启动独立教程项目：

```sh
cd ../Cerebro3D-Tutorial
pnpm install --frozen-lockfile
pnpm dev
```

打开终端中显示的地址，默认是 `http://127.0.0.1:5174`，进入[模型查看器](/examples/viewer)。你应该能看到一个绿色装配件；拖动鼠标旋转，滚轮缩放，点击部件选择。

教程连接的是 SDK 包的 `dist` 入口。首次复建时请执行 `pnpm build:core`，确保 `dist` 来自封版源码。业务项目也可以直接[安装正式发布包](/guide/installation#安装正式发布包)。

## 把场景接入 Vue

在已安装 SDK 的 Vue 3 应用中创建 `ModelViewer.vue`。给容器明确的高度，并在挂载后异步创建引擎。

<<< ../../examples/QuickStart.vue

把教程的 `docs/public/models/part.gltf` 复制到业务项目的 `public/models/part.gltf`。这个模型内嵌了几何数据，不需要下载贴图和解码器。

在页面中使用组件：

```vue
<script setup lang="ts">
import ModelViewer from './components/ModelViewer.vue'
</script>

<template>
  <ModelViewer />
</template>
```

## 确认结果

成功时，页面中会出现模型并响应鼠标操作。看不到模型时，先检查容器高度、模型请求的 HTTP 状态，以及控制台错误。

如果应用部署在子路径下，需要让模型 URL 带上应用基础路径，具体见[加载模型](/guide/models#部署路径)。

接下来阅读[创建引擎](/guide/engine)，理解实例的配置和释放时机。
