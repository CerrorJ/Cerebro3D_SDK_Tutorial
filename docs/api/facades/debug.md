---
outline: [2, 2]
---

# engine.debug

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[运行调试操作教程](/guide/inspection)，再查阅下列签名。完整接口：[`DebugFacade`](/reference/core-facades#debugfacade)。

## state {#state}

```ts
readonly state: Readonly<DebugPanelState>;
```

输入/输出类型：[`DebugPanelState`](/reference/debug-types#debugpanelstate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

