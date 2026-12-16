---
outline: [2, 2]
---

# engine.time

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[时间控制操作教程](/guide/animation)，再查阅下列签名。完整接口：[`TimeFacade`](/reference/core-facades#timefacade)。

## state {#state}

当前时间状态快照。

```ts
readonly state: Readonly<TimeState>;
```

输入/输出类型：[`TimeState`](/reference/time-types#timestate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## setTimeScale {#settimescale}

设置时间缩放倍率。

```ts
setTimeScale(scale: number): void;
```

## pause {#pause}

暂停时间推进。

```ts
pause(): void;
```

## resume {#resume}

恢复时间推进。

```ts
resume(): void;
```

## reset {#reset}

重置时间状态。

```ts
reset(): void;
```

