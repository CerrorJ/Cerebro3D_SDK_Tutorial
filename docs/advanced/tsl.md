# TSL：图元数据与真实 NodeMaterial

SDK 的 TSL 图定义负责目标绑定、激活、停用和诊断。`nodes` 字段是检查元数据，不是可以把任意 JSON 自动编译成 shader 的节点语言。

## 用 Basic provider 理解绑定

<<< ../../examples/full-course.ts#tsl

此路径用于理解图注册、材质覆盖、激活和清理。Basic provider 的 compiled 状态不能证明真实 GPU shader 已编译。

## 使用真实 Three TSL

应用需直接声明与 `@cerebro3d/core` 1.0.0 对齐的 `three@^0.183.2` 依赖，并在客户端模块中导入 `three/webgpu` 与 `three/tsl`。完整可编译源码见下面的工厂：

<<< ../../examples/three-tsl.ts

真实 WebGPU renderer 在渲染时编译表达式。即使 `activateGraph()` 已成功，也要检查最终帧、错误作用域和诊断；工厂对象构造不等于 GPU 编译成功。

调用 `const dispose = await applyNodeMaterial(engine)` 后保留该图，完成视觉检查或离开功能时再 `await dispose()`。不要在激活后立刻停用，否则渲染器可能还没有机会编译和绘制它。若需要从 WebGPU 画布采样像素，应在 `afterRender` 事件中立刻捕获，避免呈现缓冲在帧结束后被清空。

## 材质 ownership

每个绑定和激活都应获得新的 NodeMaterial 模板。模板 ownership 移交给 provider，SDK 创建并管理可渲染副本，在停用、失败或销毁时清理模板并恢复原材质。

不要给多个活动绑定返回同一个模板。纹理、uniform 与其他应用资源仍需业务管理。工厂部分失败时，需要验证已处理绑定的回滚。

## 与其他颜色覆盖的关系

手工颜色和高亮覆盖对常规颜色表达式有优先关系，清理后恢复模板表达式。使用自定义 `fragmentNode` / `outputNode` 时可能绕过常规输入，必须自行验收最终显示。

## 停用与注销

先 `deactivateGraph()`，再 `unregisterGraph()`。读取状态和 provider 快照核对活跃图与绑定数量。完整 API：[tsl](/api/facades/tsl)，完整图、provider、节点与材质绑定类型见 [TSL 类型](/reference/tsl-types)。

已经开始执行的异步 provider hook 不能被引擎强行取消。页面退出后，应用还需处理迟到的分配和回调；清理 hook 应允许部分初始化、资源已经释放以及重复清理。不要因为页面已卸载就忽略尚未结束的 provider Promise，避免外部纹理或 uniform 资源泄漏。
