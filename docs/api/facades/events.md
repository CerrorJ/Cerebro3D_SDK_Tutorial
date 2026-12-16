---
outline: [2, 2]
---

# engine.events

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[事件与业务联动操作教程](/guide/events)，再查阅下列签名。完整接口：[`EventFacade`](/reference/core-facades#eventfacade)。

## on {#on}

订阅引擎事件。
返回一个取消订阅函数。

```ts
on<TEventKey extends EventKey<EngineEventMap>>(event: TEventKey, handler: EventHandler<EngineEventMap, TEventKey>): () => void;
```

输入/输出类型：[`EventKey`](/reference/events-event-types#eventkey)、[`EngineEventMap`](/reference/events-event-map#engineeventmap)、[`EventHandler`](/reference/events-event-types#eventhandler)。

## off {#off}

取消订阅引擎事件。

```ts
off<TEventKey extends EventKey<EngineEventMap>>(event: TEventKey, handler: EventHandler<EngineEventMap, TEventKey>): void;
```

输入/输出类型：[`EventKey`](/reference/events-event-types#eventkey)、[`EngineEventMap`](/reference/events-event-map#engineeventmap)、[`EventHandler`](/reference/events-event-types#eventhandler)。

