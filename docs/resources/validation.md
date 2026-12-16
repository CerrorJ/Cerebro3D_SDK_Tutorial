# 实战覆盖与验证边界

API 参考完整性、示例可编译、浏览器运行通过和真实设备认证是四种不同证据。当前公开声明的数量见[覆盖清单](/resources/coverage)；这里说明实战入口和验收要求。

## 实战入口

| 功能 | 可运行入口 | 成功条件 |
| --- | --- | --- |
| 原生 Compute | [平方计算](/advanced/compute#实战-计算平方并读回) | GPU 读回 `[1, 4, 9, 16]`，重复运行、释放后重建 |
| 原生 PostFX | [青色输出](/advanced/postfx#实战-青色输出与像素读回) | 可见青色，中心 RGBA `[0, 255, 255, 255]` |
| 压缩模型 | [三种压缩样本](/guide/models#在线验证) | Draco、Meshopt、KTX2 均解码成功，模型数始终为 1 |
| 动态资源 | [纹理登记](/guide/textures#在线操作与验收) | 创建、同 ID 替换、视频失败恢复、清理后注册数 0 |
| React | [可运行组件](/engineering/integration#react) | 开发 StrictMode、快速重挂载、卸载期间初始化与最终恢复 |
| WebXR | [原生接入](/advanced/xr) | 真实头显首帧、双眼画面、权限拒绝、退出、桌面 RAF 恢复 |

## 当前证据

新增例程纳入 TypeScript/TSX/Vue 类型检查。Draco、KTX2 解码器、Meshopt 代码与配套模型均从本地依赖或 SDK fixtures 获取，并保留许可证；不依赖第三方 CDN。

**2026-12-16 1.0.0 同步封版复验**（对应同级 SDK Tag `v1.0.0`）：

- 全站通过 `pnpm docs:check`（445 导出 / 31 门面 / 211 成员 / 26 事件）、`pnpm lessons:check`（35 片段 / 113 运行源码指纹）、`pnpm assets:check`（11 本地解码与压缩样本）、`vue-tsc --noEmit` 与 VitePress 133 页静态构建及链接检查。
- 在 Windows 本地无头 Chrome 上复验生产预览：首页、封版状态页、错误码速查与能力边界页面渲染无误且无控制台/页面异常；模型查看器画布为 `data-engine="Cerebro3D Engine"`，运行诊断快照报告 `"sdkVersion": "1.0.0"`；Draco、Meshopt、KTX2 三个压缩模型均加载成功且模型数为 1。
- SDK 标签提交 `0809092` 的 Windows Node 22/24 软件检查和 Firefox、WebKit 打包消费者任务通过。Chrome、Edge 等消费者验证的发布口径见 SDK 发布说明。[封版 CI](https://github.com/CerrorJ/Cerebro3D-SDK/actions/runs/49751137065) · [SDK 发布说明](https://github.com/CerrorJ/Cerebro3D-SDK/blob/0809092717749b8931404555ac8809d8aa926d64/RELEASE_NOTES.md)

**2026-10-22 深度设备与子路径验证**（Windows / Headless Chrome 155，WebGPU adapter 为 Intel gen-12lp，报告 `isFallbackAdapter: false`）：

- Compute 实际读回 `[1, 4, 9, 16]`；PostFX 实际读回 `[0, 255, 255, 255]` 并显示青色；重复执行、释放后重建均成功。
- Draco、Meshopt、KTX2 三个配套模型加载成功；根路径和 `/tutorial/` 子路径均验证通过，解码资源和图标带正确基础路径。
- Data/Canvas 同 ID 替换不增加注册数；有效视频注册成功，损坏视频不残留注册资源，重试后恢复；清理后注册数为 0。
- React 开发 StrictMode 快速重挂载 12 次，最终可见画布为 1，卸载为 0，重新挂载恢复；390 像素宽度下 React 与纹理示例没有整页横向溢出。
- 子路径中搜索“平方”能进入正确的 Compute 实战锚点，实际计算成功。

真实头显、其他 GPU、全部模型变体、多 pass 混合/深度、长期 GPU 内存稳定性仍需目标环境验收。单个示例读回通过不代表所有相关设备和业务场景均通过。

详细的本机操作、失败与限制记录在项目根目录 `VERIFICATION.md`，发布时应随项目保留。

## 防止教程再次失步

- `pnpm docs:check`：逐项比较重新生成的声明与 SDK 发布基线，并验证生成参考及门面到教程的关联。
- `pnpm lessons:check`：检查正文源码引用及非空 region，比较 SDK 运行源码指纹；实现变化但声明不变时也会提醒复核。
- `pnpm assets:check`：检查本地解码器、样本和许可证是否匹配当前来源。
- `pnpm typecheck`：检查所有 TypeScript、TSX 和 Vue 示例。
- `pnpm build`：执行上述检查并构建静态站点、检查文档链接。

运行源码指纹只是变更提醒，包括注释变更也可能触发。它不会理解语义，更不会自动证明行为正确。SDK 更新后，阅读变化、补教程和例程、执行相关验收，再运行 `pnpm lessons:accept` 接受新基线；仅执行 `docs:sync` 不会接受运行行为变化。
