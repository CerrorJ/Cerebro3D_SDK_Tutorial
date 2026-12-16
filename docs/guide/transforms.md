# 对象变换与 Gizmo

变换适合通过业务表单精确设置位置、旋转和缩放；Gizmo 适合让用户直接在场景中拖动部件。

## 设置目标并进入编辑

先加载教程模型。下面选择 `Housing`，设置变换，再连接平移 Gizmo：

<<< ../../examples/full-course.ts#transforms

旋转三元组使用弧度，`Math.PI / 4` 为 45°。位置和缩放受模型层级及已有变换影响，不应把局部位移直接解释成世界测量结果。缩放会改变对象尺寸，模型原有 scale 也可能不是 `[1, 1, 1]`。

## 两种目标方式

`transform` 同时提供 `...ByName()` 和 `...OnSelection()`，可以独立设置位置、旋转、缩放，也可以通过 `setByName()` / `setOnSelection()` 一次传入 `TransformInput`。`lookAtByName()` 与 `lookAtSelection()` 接受世界目标坐标。

每次写入都检查布尔返回值：目标不在场景中、选择已被清除或没有可操作对象时，界面应显示未执行，而不是保存成功。

## Gizmo 模式与空间

`setMode()` 支持 `translate`、`rotate`、`scale`。`setSpace()` 使用 `local` 或 `world`；通过 `attachByName()` / `attachSelection()` 连接，`detach()` 断开。只显示控件开关而不连接目标，不会自动进入编辑。

## 退出与重置

退出编辑先断开 Gizmo；`resetByName()` / `resetSelection()` 使用 SDK 的重置语义。若要恢复应用自定义的某一次编辑前状态，业务应自己保存那次输入值。Gizmo 不是撤销/重做系统。

完整参考：[transform](/api/facades/transform)、[gizmo](/api/facades/gizmo)。练习：添加“位置表单—拖动编辑—退出编辑”的三段流程，并处理目标被清空的情况。
