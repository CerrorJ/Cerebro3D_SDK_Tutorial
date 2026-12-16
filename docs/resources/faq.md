# 常见问题

## 页面空白，应该先检查什么？

确认容器有实际宽高，`CerebroEngine.create()` 没有抛出异常，模型 URL 返回正确资源。不要只检查 Vue 组件是否挂载，先从浏览器网络面板和诊断信息定位。

## 为什么提示找不到 SDK 包入口？

教程连接同级 SDK 的 `packages/core`，它的入口指向 `dist`。先在 SDK 目录运行 `pnpm install --frozen-lockfile` 和 `pnpm build:core`，再在教程目录安装依赖。

## 修改 SDK 源码，教程为什么没有变化？

本地链接依然使用包导出的构建产物。重新运行 `pnpm build:core`，必要时重启教程开发服务。

## 模型能下载，却加载失败？

检查服务器返回的是否是模型，而不是 HTML 登录页。再检查格式是否匹配，以及模型依赖的 `.bin`、贴图和解码资源是否存在。没有扩展名的 URL 可以给 `loadModelFromURL()` 传第二个参数指定格式。

## 本地 glTF 为什么丢贴图？

单个 `File` 不包含相邻文件。优先使用自包含 `.glb` 或内嵌数据的 `.gltf`，带外部依赖时通过 HTTP 保留完整目录结构。

## auto 会优先使用 WebGPU 吗？

当前自动策略优先使用 WebGL。实际后端从 `engine.capabilities.state.backend` 读取，不能仅凭配置推断。

## 可以直接设置 camera.position 吗？

当前公开相机门面只提供状态读取。创建时通过 `EngineOptions.camera` 设置初始相机，不要将 Three.js 的实例 API 当成 SDK 的方法。

## 切换路由后为什么占用仍然很高？

检查是否调用 `dispose()`、取消组件自己创建的事件和尺寸观察器，以及是否处理了异步初始化完成前卸载的情况。完整实现见 [Vue 与生命周期](/guide/vue)。

## 在线模型查看器会把文件上传到服务器吗？

示例没有上传接口，选中文件后交给 SDK 本地解析。模型如果引用外部资源，解析器仍可能请求相应的 URL。

## 可以直接发布到静态托管吗？

运行 `pnpm build` 后，部署 `docs/.vitepress/dist/`。部署到 `/tutorial/` 等子路径时，先设置 `.vitepress/config.ts` 中的 `base`，然后重新构建。交互示例仍需要访问构建中打包的客户端脚本与模型资源。
