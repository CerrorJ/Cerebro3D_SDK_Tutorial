# 导出、快照与业务持久化

当前公开导出种类为 `scene-json`。它是检查快照，不是完整 CAD/glTF 文件，也没有对应的场景导入与无损重建 API。

## 下载一个 JSON 快照

<<< ../../examples/full-course.ts#exporting

导出产物包括文件名、MIME、文本、字节数组和创建时间。`exportSceneJson(options?)` 支持配置 `pretty`、`fileName` 与 `includePlatformState`（不含平台状态时 `platformState` 为 `null`）。创建 Blob URL 后及时释放；不要每次下载都保留新的 URL。

## 两个版本号

`SDK_VERSION`（1.0.0 封版值为 `'1.0.0'`）表示包版本；`SCENE_SERIALIZATION_SCHEMA_VERSION`（`1`）表示快照格式版本。读取历史数据时先检查 `schemaVersion`，不能仅根据 SDK 包版本推断兼容。

当前 revision 1 的顶层字段为 `schemaVersion`、`sdkVersion`、`generatedAt`、`summary`、`platformState` 与 `objects`。时间字段在 SDK 提供处均为毫秒级时间戳；`objects` 数组按场景树顺序输出，几何属性名按字母排序，对象递归保存变换、几何元数据、材质摘要和 JSON 安全 `userData`。运行时对象 ID 不保证跨模型重新加载稳定。

## 什么不会被保存

快照是完全脱离运行状态的深拷贝值：修改快照内嵌套的测量点、标注/覆盖层锚点、检查器 ID 数组、变换或 `userData` 不会回写引擎，后续引擎变动也不会修改已返回的旧快照。

快照不保存网格完整顶点缓冲、贴图像素、动画片段、GPU 资源或 provider 的可执行回调。`userData` 中的函数、symbol、bigint、undefined、非有限数值与循环边（含数组环）会被剔除；非循环的重复引用会独立序列化；`__proto__`、`constructor`、`prototype` 等键名作为普通自有数据属性保留，不会修改对象原型。

如果业务要重新打开一项工作，应保存源资产 URL/版本、业务对象映射、用户设置和应用自己的标注/编辑输入，然后按业务流程重新创建场景。

## 升级与迁移

不要修改已存在 revision 必填字段的含义来实现静默升级。读入业务保存的数据时做 schema 校验与迁移处理，并保留原数据用于回溯。完整 wire types 见[场景序列化参考](/reference/scene-serialization)。

逐项方法见 [exporters API](/api/facades/exporters)。
