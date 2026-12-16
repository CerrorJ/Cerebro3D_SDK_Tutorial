# 1.0.0 封版说明与学习路径

本指南对应同级 Cerebro3D SDK **1.0.0 正式封版**（Git Tag `v1.0.0`，MIT 许可证），同步封版日期为 **2026-12-16**。

## 当前定位与封版说明

- **SDK 1.0.0 冻结契约**：正式冻结包根 `@cerebro3d/core` 导出的 445 项公开 API 声明（含 31 个 `CerebroEngine` 门面、211 项门面方法与属性、26 个类型化事件）以及场景 JSON 快照契约（revision 1，由 `SCENE_SERIALIZATION_SCHEMA_VERSION` 独立标识）。
- **指南同步封版**：本指南已完成与 SDK 1.0.0 的全量声明同步、源码指纹复核、压缩解码资产同步与缺失契约补齐，随 SDK 1.0.0 同步封版，暂不再做增量更新。
- **硬件与运行时边界**：1.0.0 封版已在 Windows（Node 22/24）与 Chrome、Edge、Firefox、WebKit 消费者套件上通过发布验收；但原生 WebGPU 仅在 Windows / Intel UHD 770 单卡验证，WebXR 场景渲染仅支持 WebGL 且未做物理头显实测，WebKit 自动化不替代 Apple 真机 Safari 认证。详细边界见[高级能力边界](/advanced/capabilities)与[实战覆盖与验证](/resources/validation)。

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

内容直接依据同级 SDK 1.0.0 仓库的 `README.md`、`RELEASE_NOTES.md`、`LICENSE`、`packages/core/README.md`、`docs/api/compatibility-contract.md`、`docs/api/runtime-providers.md`、`docs/zh/stable-migration-guide.md`，以及 `packages/core/src/` 的冻结源码与类型声明。

站点由 [VitePress](https://vitepress.dev/) 构建，文档内容与可交互示例一同维护。
