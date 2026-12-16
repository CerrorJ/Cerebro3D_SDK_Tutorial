# 框架、SSR 与业务接入边界

SDK 是浏览器运行时。教程用 Vue 演示，但公开引擎和门面也可以用于 React 或原生页面；框架适配的核心仍是容器与生命周期。

## Vue

使用[完整 Vue 组件](/examples/vue-component)作为起点。引擎保存在普通变量或 shallow 容器，UI 只保存加载状态、选择名称和错误信息。KeepAlive 的失活需要单独的资源策略。

## React

下面是实际运行的 React 组件。示例项目使用 React 18 的 `createRoot` 和 StrictMode；组件也保留标准 hooks 接口。独立 React 应用安装 `@cerebro3d/core`、`react`、`react-dom`，TypeScript 项目同时安装 `@types/react`、`@types/react-dom`，并启用 `jsx: "react-jsx"`。

<<< ../../examples/ReactViewer.tsx#react-viewer

每次 effect 使用独立的宿主 DOM。cleanup 立即标记取消并移除自己的宿主；旧初始化/加载结束后才释放其引擎，新实例使用新的宿主。这样可以处理 StrictMode 的额外 setup/cleanup、快速路由切换、模型 URL 改变以及初始化尚未完成时卸载。cleanup 发起的 Promise 有明确的拒绝处理，不把 Promise 直接返回给 React。

<ClientOnly><ReactDemo /></ClientOnly>

反复点击重新挂载和卸载，再挂载。可见容器中应最多有一个引擎画布，卸载后为零，最终重新加载成功。生产构建中 StrictMode 不额外重跑 effect；还要在开发模式执行同一组操作，验证双重挂载路径。瞬时创建/释放期间可能同时存在新旧引擎，旧宿主已脱离页面；画布数量不等同于 GPU 内存验收，长期资源稳定性应另行测量。

## SSR 与静态生成

服务端只输出容器与占位内容；在客户端挂载后动态导入 SDK。业务模块不要在顶层读取 `window`、`document` 或创建引擎。静态构建通过不代表目标浏览器拥有 WebGL/WebGPU。

## 布局与资源地址

给容器明确宽高，容器重新显示或仅自身尺寸变化时同步视口。静态模型、解码器与贴图 URL 必须带正确基础路径。鉴权和跨域问题在资源服务器层处理，不能靠修改模型文件扩展名绕过。

## 应用状态边界

把模型资产版本、业务对象映射、用户输入与引擎运行状态分开保存。场景快照用于检查；业务状态负责可恢复的工作记录。不要用内部 Object3D 引用充当服务端持久化数据。
