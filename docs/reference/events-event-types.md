---
outline: [2, 2]
---

# 事件 · event-types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/events/event-types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## EventHandler {#eventhandler}

基于事件映射推导出的监听器函数签名。

```ts
export type EventHandler<TEventMap, TEventKey extends keyof TEventMap> = TEventMap[TEventKey] extends unknown[] ? (...args: TEventMap[TEventKey]) => void : never;
```

## EventKey {#eventkey}

事件映射中可用的事件名键。

```ts
export type EventKey<TEventMap> = Extract<keyof TEventMap, string>;
```

