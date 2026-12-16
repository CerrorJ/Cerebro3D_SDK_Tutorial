---
outline: [2, 2]
---

# engine.selection

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[交互与选择操作教程](/guide/selection)，再查阅下列签名。完整接口：[`SelectionFacade`](/reference/core-facades#selectionfacade)。

## current {#current}

当前选中对象快照。

```ts
readonly current: Readonly<SelectionSnapshot> | null;
```

输入/输出类型：[`SelectionSnapshot`](/reference/interaction-types#selectionsnapshot)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## selectByName {#selectbyname}

按名称选择场景对象。

```ts
selectByName(name: string): boolean;
```

## clear {#clear}

清空当前选择。

```ts
clear(): void;
```

