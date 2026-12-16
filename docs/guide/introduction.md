# 简介

Cerebro3D SDK 是一套基于 Three.js 的 3D 开发工具包。它通过 `CerebroEngine` 统一组织模型加载、场景交互、材质、渲染和诊断，帮助前端开发者把 3D 查看能力接入实际业务。

这份教程对应同级 `Cerebro3D-SDK` 仓库的 **1.0.0 正式封版**（Tag `v1.0.0`，MIT 许可证）。文中的方法、配置、事件与错误码均以 1.0.0 冻结源码和公开类型为依据。

::: info 1.0.0 封版说明
SDK `1.0.0` 已冻结包根公开 API（445 项导出、31 个公开门面、26 个事件）与场景 JSON 快照契约（revision 1），本指南同步封版并暂不再做增量更新。WebGPU、Compute、TSL、Physics 与 WebXR 等高级能力依赖浏览器与硬件运行时支持，接入前请核对[能力边界](/advanced/capabilities)与[版本状态](/resources/status)。
:::

## 你会学到什么

从一个有明确尺寸的 HTML 容器出发，你将创建引擎、加载模型、处理用户选择，并把它封装成一个能正确释放资源的 Vue 组件。

核心调用关系很简单：

```ts
import { CerebroEngine } from '@cerebro3d/core'

const engine = await CerebroEngine.create(container, {
  renderer: { backend: 'webgl' },
})

await engine.assets.loadModelFromURL('/models/part.gltf')
```

其中 `container` 是页面中已经挂载的 `HTMLElement`。实例创建成功时，SDK 已完成初始化并启动渲染循环。

## 先认识三个概念

| 概念 | 作用 | 业务中怎样使用 |
| --- | --- | --- |
| 引擎实例 | 管理一个查看器的运行与资源 | 一个查看器容器对应一个实例 |
| 公开门面 | 用任务划分 API，例如 `assets`、`selection` | 通过 `engine.assets` 加载模型 |
| 状态快照 | 描述当前场景、选择与诊断状态 | 读取快照，更新业务 UI |

业务代码从包根入口导入 SDK。内部 manager 和 Three.js 对象属于实现细节，教程不要求直接操作它们。

## 预备知识

你需要了解 HTML、JavaScript 的异步函数和基本 TypeScript 类型。Vue 接入部分使用 Vue 3 组合式 API 与 `<script setup>`。

不需要先写一个完整的 Three.js 应用。理解坐标、相机和材质会帮助你更快定位问题，我们会在实际接入时逐步介绍。

## 选择你的学习路径

- **第一次使用 SDK**：从[快速上手](/guide/quick-start)开始，运行一个自带模型的场景。
- **要集成到现有 Vue 项目**：阅读[安装](/guide/installation)和[Vue 与生命周期](/guide/vue)。
- **已经熟悉基础**：查阅 [API 参考](/api/engine)，或直接打开[在线示例](/examples/viewer)。
- **需要评估技术方案**：阅读[架构设计](/advanced/architecture)与[版本状态](/resources/status)。

完整课程还包括编辑与动画、纹理与显示、测量标注、导出与持久化、运行观察、所有高级 provider 和工程接入。查看[完整学习路径](/resources/learning-paths)选择顺序，[覆盖清单](/resources/coverage)核对每个公开门面的章节和完整类型。
