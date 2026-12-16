---
outline: [2, 2]
---

# 时间 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/time/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## FrameTickPayload {#frametickpayload}

单帧时间推进快照。

```ts
export interface FrameTickPayload {
    frame: number;
    rawDeltaSeconds: number;
    deltaSeconds: number;
    elapsedSeconds: number;
    timeScale: number;
    paused: boolean;
}
```

## TimeState {#timestate}

对外暴露的时间状态。

```ts
export type TimeState = FrameTickPayload;
```

关联类型：[`FrameTickPayload`](/reference/time-types#frametickpayload)。

