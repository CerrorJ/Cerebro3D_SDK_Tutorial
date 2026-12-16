# Vue 组件源码

这是[模型查看器](/examples/viewer)实际使用的组件。源码通过 Markdown 文件引用直接展示，避免教程片段与运行实现分开维护。

## 实现要点

- 在 `onMounted` 中动态加载 SDK，兼容 VitePress 静态构建。
- 把引擎保存在普通变量中，仅将 UI 状态放入 `ref`。
- 用卸载标记处理异步初始化，清理事件与 `ResizeObserver`。
- 捕获加载失败，提供恢复默认模型与重新初始化的入口。

## 完整组件

<<< ../../examples/ModelViewer.vue

## 在业务项目中复用

该组件依赖 VitePress 的 `withBase()` 构造静态资源地址。迁移到普通 Vite 应用时，移除这个导入，把调用替换为：

```ts
const modelURL = `${import.meta.env.BASE_URL}models/part.gltf`
```

把教程主题中以 `.viewer-` 开头的 CSS 一并迁移，或根据业务设计重写样式。业务项目的最小起点可直接采用[快速上手](/guide/quick-start)中的 `QuickStart.vue`。
