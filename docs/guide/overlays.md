# CSS3D 与 HUD 覆盖层

CSS3D 覆盖层表达空间中或部件上的业务信息，HUD 表达屏幕位置上的界面信息。需要先区分三维锚点和屏幕锚点。

当前 SDK 的 OverlayManager 管理记录与锚点快照，并不自动挂载 CSS3DRenderer 或创建 HUD DOM。以下示例创建的是业务展示数据；实际 Vue/DOM 渲染和空间投影需要应用接入。

## 创建业务信息

<<< ../../examples/full-course.ts#overlays

`addCss3DWorld(content, [x,y,z])` 使用世界坐标；`addCss3DObject(name, content)` 绑定对象；`addHudItem(content, [x,y])` 使用屏幕点输入。

## 内容和更新

覆盖层支持内容、标签、类名和可见性等更新。文字内容与展示样式由应用显示层定义；使用 Vue 文本插值可以按文本展示内容，不应将任意业务数据直接拼成可信 HTML。不要假设记录中的 content 是已经渲染的富文本。

## 关闭与清理

隐藏使用 `setVisible()`，移除使用 `clear()` / `clearAll()`。业务关闭面板或替换模型时，同步清理绑定信息。`overlays.state` 可区分 CSS3D、HUD 和可见数量。

覆盖层状态快照不是 DOM 节点引用。若需要复杂可交互 Vue 表单，可以由业务在查看器之外组织表单，再通过 SDK 快照和事件关联当前对象。

练习：创建两类记录，检查各自 anchor.kind 和 position，再为 HUD 记录实现一个 Vue 展示层。只有额外接入空间显示层后，才验收世界锚点随视图变化的视觉行为。完整接口见 [overlays API](/api/facades/overlays)。
