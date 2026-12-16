# 悬停与选择高亮

高亮表达交互状态，材质改色表达业务覆盖。把两者分开，能避免用户移开鼠标后业务告警颜色丢失。

## 配置交互高亮

<<< ../../examples/full-course.ts#highlighting

在模型上移动鼠标观察 hover；点击模型观察 selection。可以分别禁用或设置两类颜色，而不必重建模型。

## 高亮、手工颜色与 TSL

高亮与手工材质覆盖由 SDK 的材质作用域协调。业务侧使用相应的清理 API 退出状态，不要尝试从快照中写回 Three.js 材质。TSL 的自定义输出表达式可能绕过常规颜色输入，相关边界见 [TSL 材质](/advanced/tsl)。

## 检查与清理

读取 `engine.highlight.state` 检查开关和当前状态。`highlight.clear()` 清理高亮，`selection.clear()` 清除选择，`materials.clearAll()` 清理手工材质覆盖；这三种清理承担不同任务。

完整方法见 [highlight API](/api/facades/highlight)。练习：使用不同颜色表示 hover 与选中，并确认取消选择后没有残留覆盖。
