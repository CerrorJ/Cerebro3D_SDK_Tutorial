# 世界标注与部件标注

世界标注放在固定空间位置；部件标注依附于模型节点。先决定标签表达的是固定位置，还是某个会移动的对象。

当前公开门面负责标注记录、锚点和状态管理，不自动创建一套可见的标签 DOM 或完整选点工具。调用成功后先在 `annotations.state` 检查记录；需要可见标签时，由应用实现显示与空间投影层。

## 创建与更新

<<< ../../examples/full-course.ts#annotations

世界坐标使用三元组。按对象名称创建时，节点不存在会返回 `null`。模型切换后，旧的对象绑定可能不再有意义；业务应清理对应标签并重新绑定。

## 选项与样式

创建选项可以提供 `id`、业务标签、`className`、可见性和时间。更新选项可修改文本、标签、样式类、位置及更新时间。完整字段由 [AnnotationCreateOptions](/reference/annotation-types#annotationcreateoptions) 与更新类型约束。

自定义 `className` 需要由应用显示层应用到真实元素，并提供对应 CSS；类名本身不会生成 DOM 或样式。当前相机门面也没有通用的世界坐标投影 API，应先设计显示层接入，不要用 DOM 位置反向充当业务中的三维坐标。

## 隐藏与删除

`setVisible()` 适合暂时隐藏；`clear()` 删除单项，`clearAll()` 删除全部标注。显示一个隐藏对象不等于该对象的锚定资源仍存在，应同时核对当前模型。

读取 `annotations.state` 对照标签数量与可见数量。练习：加载、创建两种标签、更新文本、隐藏、清理，检查每一步状态。

逐项接口见 [annotations API](/api/facades/annotations)。
