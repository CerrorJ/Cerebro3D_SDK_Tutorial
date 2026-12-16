# 时间、动画与序列编排

时间门面负责推进倍率与暂停；动画门面负责模型中的 clips、过渡与播放序列。没有动画片段的模型不会因为调用 play 就自动产生动画。

## 在线验证

<ClientOnly><ModelViewer animated /></ClientOnly>

教程自带 `animated-part.gltf`，模型根名称为 `AnimatedAssembly`，包含 `Lift` 与 `Turn` 两个 2 秒片段。点击播放升降、切换旋转，再暂停/恢复；展开运行快照查看资源与运行状态。动画资源由 `pnpm generate:model` 与静态模型一起生成。

## 先列举片段

<<< ../../examples/full-course.ts#animation

先检查 `listClipsByName()` 返回值，再选择播放、序列或过渡。对本章自带动画模型，把示例函数的 `objectName` 传为 `AnimatedAssembly`。入门查看器使用的静态 `part.gltf` 没有这些动画片段。

## 播放选项

循环支持 `repeat`、`once`、`pingpong`。可以设置速度、开始时间、淡入、结束后是否保持，以及过渡时间。切到目标 clip 的过渡 API 要求明确的 `transitionSeconds`。

所有动画对象操作都有按名与部分当前选择形式。当前选择可能是某个子网格，动画片段却挂在模型根节点；先确认目标名称与片段归属。

## 序列与随机切换

序列使用名称数组，模式为播放一轮或重复整个序列，可限制迭代次数。随机过渡支持避开当前、允许当前或只从空闲 clip 中选择。完整选项与快照见 [animation API](/api/facades/animation)。

## 暂停的层次

`animation.pauseByName()` / `pauseSelection()` / `pauseAll()` 控制动画；对应 resume 和 stop API 用于恢复与停止。`time.pause()` 暂停统一时间推进，`time.resume()` 恢复，`time.reset()` 重置时间状态，`setTimeScale()` 设置倍率。

不要在业务中另起一个循环同时更新 SDK 的动画 mixer。帧推进由引擎负责；读取 `time.state` 和 `animation.state` 观察运行结果。

## 事件验收

监听 started、paused、resumed、stopped、finished，以及 transition 和 sequence 事件。自然结束与手动 stop 的语义不同，业务完成状态应绑定正确事件。退出模块时停止相应播放并取消监听。
