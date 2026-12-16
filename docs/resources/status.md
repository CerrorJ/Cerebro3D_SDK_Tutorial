# 1.0.0 封版说明与学习路径

本指南随 Cerebro3D SDK **1.0.0** 于 **2026-12-16** 同步封版，暂不做增量更新。版本基准为 SDK 标签 `v1.0.0` 指向的提交 `0809092717749b8931404555ac8809d8aa926d64`，采用 MIT 许可证。业务接入与本地复建的步骤见[安装指南](/guide/installation)和[快速上手](/guide/quick-start)。

## 当前定位与封版说明

- **SDK 1.0.0 冻结契约**：正式冻结包根 `@cerebro3d/core` 导出的 445 项公开 API 声明（含 31 个 `CerebroEngine` 门面、211 项门面方法与属性、26 个类型化事件）以及场景 JSON 快照契约（revision 1，由 `SCENE_SERIALIZATION_SCHEMA_VERSION` 独立标识）。
- **封版 CI**：标签提交通过 Windows Node 22 和 24 发布软件检查，以及 Firefox 和 WebKit 安装包消费者任务。[该提交的 GitHub Actions 记录](https://github.com/CerrorJ/Cerebro3D-SDK/actions/runs/49751137065)
- **设备范围**：SDK 发布说明记录了 Windows / Intel UHD 770 单卡的原生 WebGPU 实测，以及 WebGL WebXR 的软件验证。物理 XR 头显、第二块物理 GPU 和 Apple 真机 Safari 仍需目标设备验收。详见[高级能力边界](/advanced/capabilities)与[实战覆盖与验证](/resources/validation)。

## 推荐学习顺序

1. [快速上手](/guide/quick-start)：运行自带模型并接入 Vue。
2. [创建引擎](/guide/engine)：理解容器、配置和释放。
3. [加载模型](/guide/models)：处理 URL、本地文件、压缩解码与 3MF 安全守卫。
4. [交互与选择](/guide/selection)：把选择事件连接到业务操作。
5. [Vue 与生命周期](/guide/vue)：处理异步初始化、容器独占与卸载清理。
6. [诊断与错误处理](/guide/diagnostics)：查阅错误码、收集运行证据与恢复场景。

完成入门后继续按[完整学习路径](/resources/learning-paths)学习编辑、显示、动画、业务工具、高级能力与工程实践。所有章节和接口对应关系见[教程覆盖清单](/resources/coverage)。

## 未来升级时检查

如后续开启新版本迭代，升级前应逐项核对：

- SDK 包的公开导出和 TypeScript 声明是否变化（`pnpm docs:check`）。
- 运行源码指纹、配置默认值、错误码、事件名称和载荷是否变化（`pnpm lessons:check`）。
- 场景快照 `schemaVersion` 结构是否变化。
- 解码资源（`pnpm assets:check`）和目标设备能力是否仍满足要求。
- 原有模型、重复挂载、并发切换和错误恢复场景是否通过。

## 权威参考来源

| 来源 | 核对内容 |
| --- | --- |
| [SDK v1.0.0 正式发布](https://github.com/CerrorJ/Cerebro3D-SDK/releases/tag/v1.0.0) | `cerebro3d-core-1.0.0.tgz` |
| [封版发布说明](https://github.com/CerrorJ/Cerebro3D-SDK/blob/0809092717749b8931404555ac8809d8aa926d64/RELEASE_NOTES.md) | 版本范围、发布验收与硬件边界 |
| [核心包接入说明](https://github.com/CerrorJ/Cerebro3D-SDK/blob/0809092717749b8931404555ac8809d8aa926d64/packages/core/README.md) | 运行环境、包入口与基本用法 |
| [公开 API 与快照契约](https://github.com/CerrorJ/Cerebro3D-SDK/blob/0809092717749b8931404555ac8809d8aa926d64/docs/api/compatibility-contract.md) | 兼容性、生命周期和 Scene JSON revision 1 |
| [公开声明基线](https://github.com/CerrorJ/Cerebro3D-SDK/blob/0809092717749b8931404555ac8809d8aa926d64/docs/api/public-api.baseline.json) | 445 项签名及来源，供 `pnpm docs:check` 逐项核对 |
| [中文接入与迁移指南](https://github.com/CerrorJ/Cerebro3D-SDK/blob/0809092717749b8931404555ac8809d8aa926d64/docs/zh/stable-migration-guide.md) | 包入口、框架接入、故障重建与解码资源 |
| [运行时 Provider 示例](https://github.com/CerrorJ/Cerebro3D-SDK/blob/0809092717749b8931404555ac8809d8aa926d64/docs/api/runtime-providers.md) | WebGPU、TSL 与 WebXR 示例及验收方法 |
| [核心包封版源码](https://github.com/CerrorJ/Cerebro3D-SDK/tree/0809092717749b8931404555ac8809d8aa926d64/packages/core/src) | 公开入口、运行行为与错误码的实现依据 |
