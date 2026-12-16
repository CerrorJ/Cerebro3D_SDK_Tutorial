# 事件与业务联动

事件负责把运行变化传给业务。快照负责回答读取时的状态；二者配合，不要仅靠高频轮询推断用户操作。

## 集中管理订阅

<<< ../../examples/full-course.ts#events

`on()` 返回取消订阅函数。面板关闭、组件卸载和实例替换都应调用这些函数。`off()` 需要同一个回调引用，不能通过重新创建一个同名箭头函数来取消旧监听。

## 区分参数形式

`resize` 有两个位置参数 `(width, height)`，大部分交互与诊断事件只有一个载荷，`beforeRender` 等没有参数。完整事件列表由 [EngineEventMap](/reference/events-event-map#engineeventmap) 生成，包含所有动画、过渡与序列事件。

## 终止事件

`renderContextLost` 与 `renderLoopFailed` 对当前实例都是终止性故障：引擎开始释放，业务需要等待释放后创建新实例，不应继续提交操作或声称 GPU 自动恢复。

## 高频事件

`frameTick`、before/after render 可以用于受控观察，但回调里不要执行耗时请求、大量同步处理或整页响应式更新。必要时节流统计采样。

## 加载事件与并发

资源管理进度不是精确字节进度。业务切换模型时另行维护请求序号；清理后晚到的旧请求可能正常结算而不进入场景，不能仅凭 Promise 完成就显示成当前模型已加载。

实践见[并发加载与生命周期](/engineering/lifecycle)。API 签名见 [events 门面](/api/facades/events)。
