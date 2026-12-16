# 教程覆盖清单

覆盖基准为 SDK **1.0.0** 的包根公开 API，所有生成签名均与 [SDK 发布基线](/resources/status#权威参考来源)逐项比对。

- 包根导出：**445** 个，全部具有原始类型/函数签名参考。
- 引擎公开门面：**31** 个，全部关联操作教程。
- 门面方法与属性：**211** 项，全部有逐项 API 签名。
- 事件：**26** 个，全部包含在事件类型参考。

设备验证范围见[实战覆盖与验证](/resources/validation)。

## 按功能阅读

| 功能入口 | 操作教程 | 逐项 API | 方法/属性数量 |
| --- | --- | --- | --- |
| `engine.assets` | [模型加载与资源](/guide/models) | [完整参考](/api/facades/assets) | 3 |
| `engine.helpers` | [网格与坐标轴](/guide/helpers) | [完整参考](/api/facades/helpers) | 2 |
| `engine.capabilities` | [能力检查](/guide/rendering) | [完整参考](/api/facades/capabilities) | 2 |
| `engine.scene` | [场景查询与快照](/guide/scene) | [完整参考](/api/facades/scene) | 4 |
| `engine.exporters` | [导出与持久化](/guide/exporting) | [完整参考](/api/facades/exporters) | 3 |
| `engine.camera` | [相机与视口](/guide/camera) | [完整参考](/api/facades/camera) | 1 |
| `engine.environment` | [背景与环境](/guide/materials) | [完整参考](/api/facades/environment) | 10 |
| `engine.selection` | [交互与选择](/guide/selection) | [完整参考](/api/facades/selection) | 3 |
| `engine.gizmo` | [Gizmo 编辑器](/guide/transforms) | [完整参考](/api/facades/gizmo) | 7 |
| `engine.materials` | [材质覆盖](/guide/materials) | [完整参考](/api/facades/materials) | 8 |
| `engine.measurements` | [测量](/guide/measurements) | [完整参考](/api/facades/measurements) | 7 |
| `engine.annotations` | [标注](/guide/annotations) | [完整参考](/api/facades/annotations) | 7 |
| `engine.inspector` | [对象检查](/guide/inspection) | [完整参考](/api/facades/inspector) | 1 |
| `engine.performance` | [性能分析](/guide/performance) | [完整参考](/api/facades/performance) | 1 |
| `engine.debug` | [运行调试](/guide/inspection) | [完整参考](/api/facades/debug) | 1 |
| `engine.overlays` | [CSS3D 与 HUD](/guide/overlays) | [完整参考](/api/facades/overlays) | 8 |
| `engine.highlight` | [高亮](/guide/highlighting) | [完整参考](/api/facades/highlight) | 6 |
| `engine.textures` | [纹理与媒体](/guide/textures) | [完整参考](/api/facades/textures) | 19 |
| `engine.transform` | [对象变换](/guide/transforms) | [完整参考](/api/facades/transform) | 12 |
| `engine.shadow` | [阴影](/guide/shadows) | [完整参考](/api/facades/shadow) | 14 |
| `engine.postprocessing` | [后处理](/guide/postprocessing) | [完整参考](/api/facades/postprocessing) | 24 |
| `engine.time` | [时间控制](/guide/animation) | [完整参考](/api/facades/time) | 5 |
| `engine.animation` | [动画播放与编排](/guide/animation) | [完整参考](/api/facades/animation) | 22 |
| `engine.compute` | [Compute](/advanced/compute) | [完整参考](/api/facades/compute) | 6 |
| `engine.tsl` | [TSL 材质](/advanced/tsl) | [完整参考](/api/facades/tsl) | 5 |
| `engine.webgpuPostfx` | [WebGPU PostFX](/advanced/postfx) | [完整参考](/api/facades/webgpuPostfx) | 7 |
| `engine.xr` | [XR 会话](/advanced/xr) | [完整参考](/api/facades/xr) | 7 |
| `engine.physics` | [物理模拟](/advanced/physics) | [完整参考](/api/facades/physics) | 10 |
| `engine.render` | [渲染与视口](/guide/camera) | [完整参考](/api/facades/render) | 3 |
| `engine.events` | [事件与业务联动](/guide/events) | [完整参考](/api/facades/events) | 2 |
| `engine.diagnostics` | [诊断与恢复](/guide/diagnostics) | [完整参考](/api/facades/diagnostics) | 1 |

## 完整类型与事件

查看[全部公开导出](/reference/index)、[完整事件契约](/reference/events-event-map#engineeventmap)与[配置契约](/reference/config-types)。

## 更新与检查

```sh
pnpm docs:sync
pnpm docs:check
pnpm build
```

同步器从 SDK 源码在内存中重新生成声明，处理推导返回类型，不依赖旧 dist 或手写 API 清单。它会检查每个门面都存在对应的人工教程、逐项参考与索引；公开契约或参考文件发生变化时，检查失败，要求重新同步并审阅。

覆盖基准指纹：`5f1089939773e2cb47cdc8384e4f02cf11349ecbbc976a5aed82c65056ad71a7`。

## 实战与行为变化

API 声明完整不代表每项能力都有设备证据。查看[实战覆盖与验证](/resources/validation)获取真实 GPU 读回、压缩模型、动态媒体、React 与 XR 的操作入口和验证边界。

`pnpm lessons:check` 另外校验源码 region 与 SDK 运行源码指纹；实现变更但声明不变时也要求人工复核。更新说明和相关例程后，才使用 `pnpm lessons:accept` 接受运行源码基线。该提醒不自动证明语义兼容或设备正确性。
