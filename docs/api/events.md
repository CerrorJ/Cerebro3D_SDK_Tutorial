# 事件

事件参数由 `EngineEventMap` 约束。SDK 会按照事件名称推导回调参数类型。

## 订阅与取消

```ts
const off = engine.events.on('selectionChanged', selected => {
  console.log(selected?.name)
})

off()
```

也可以保留原始回调，使用 `engine.events.off(event, handler)` 取消。取消时需要传入同一个函数引用。

## 加载事件

| 事件 | 回调参数 |
| --- | --- |
| `modelLoadStart` | 包含 `url`、`itemsLoaded`、`itemsTotal` 的载荷 |
| `modelLoadProgress` | 加载载荷及 `progress` |
| `modelLoadError` | 包含 `url`、可选 `error` 的载荷 |
| `modelBoundsCalculated` | 包含包围信息的载荷 |

最终加载完成以 `loadModelFromURL()` 或 `loadLocalModel()` 返回的 Promise 为准。

## 交互事件

| 事件 | 回调参数 |
| --- | --- |
| `objectHovered` | `InteractionHitSnapshot \| null` |
| `objectClicked` | `InteractionHitSnapshot \| null` |
| `objectDoubleClicked` | `InteractionHitSnapshot \| null` |
| `selectionChanged` | `SelectionSnapshot \| null` |

命中快照包含 `objectId`、`name`、`type`、`point`、`distance`、`clientX`、`clientY`。

## 渲染与场景事件

| 事件 | 回调参数 |
| --- | --- |
| `resize` | 两个位置参数：`width`、`height` |
| `frameTick` | 帧时间载荷 |
| `beforeRender` / `afterRender` | 无参数 |
| `sceneGraphChanged` | 无参数 |
| `renderContextLost` | `{ backend: 'webgl' \| 'webgpu', message: string }` |
| `renderLoopFailed` | `{ message: string }`，当前实例终止并开始释放 |

```ts
const off = engine.events.on('resize', (width, height) => {
  console.log(width, height)
})
```

避免在每帧事件中触发大范围 Vue 响应式更新。界面统计可以降低采样频率。

## 诊断与动画

`diagnostic` 提供等级、模块、消息、可选错误码与上下文。SDK 还公开 `animationStarted`、`animationPaused`、`animationFinished` 等动画事件，以及过渡和序列事件。完整事件名及载荷请以包导出的 `EngineEventMap` 为准。

查看[完整事件类型参考](/reference/events-event-map#engineeventmap)，可以逐项查阅所有事件载荷，不限于本页的分类摘要。
