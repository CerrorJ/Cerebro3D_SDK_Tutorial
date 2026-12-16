# 对象检查、缓存与调试

Inspector 面向对象、材质和纹理关系；Debug 面向一次完整的运行诊断。二者提供数据，业务自己决定是否绘制调试面板。

## 读取对象与运行信息

<<< ../../examples/full-course.ts#inspection

对象快照通过 `parentId`、`materialIds` 连接场景层级与材质关系。检查器不是可以直接改值的 Three.js 实例集合；写入操作应回到 transform、materials、textures 等门面。

## 缓存与资源管线

`engine.debug.state.assetCache` 给出资源缓存快照，`assetPipeline` 记录资源管线信息，`counters` 汇总计数。它们可以帮助观察重复加载、释放和格式支持，但当前没有公开的任意缓存 manager 操作入口。

区分清理模型、移除纹理覆盖、清理注册资源与引擎销毁。不能仅通过一个计数下降就推断浏览器已经回收全部 GPU 内存。

## 调试界面的更新频率

快照读取可能包含较多对象。不要在每帧把整个 Debug 快照写入 Vue 深响应式状态。按钮手动刷新、低频轮询或业务事件触发，更适合长时间运行的界面。

## 排查提交材料

记录 SDK 版本、实际后端、复现模型、操作步骤与错误快照。向其他系统提交前按业务规则处理模型 URL、对象名称与用户数据。内部定位顺序见[诊断与错误处理](/guide/diagnostics)。

完整字段：[inspector](/api/facades/inspector)、[debug](/api/facades/debug)、[资源缓存类型](/reference/assets-asset-cache-manager)。
