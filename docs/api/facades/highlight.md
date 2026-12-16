---
outline: [2, 2]
---

# engine.highlight

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[高亮操作教程](/guide/highlighting)，再查阅下列签名。完整接口：[`HighlightFacade`](/reference/core-facades#highlightfacade)。

## state {#state}

当前高亮状态快照。

```ts
readonly state: Readonly<HighlightState>;
```

输入/输出类型：[`HighlightState`](/reference/highlight-types#highlightstate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## setHoverEnabled {#sethoverenabled}

切换 hover 高亮。

```ts
setHoverEnabled(enabled: boolean): void;
```

## setSelectionEnabled {#setselectionenabled}

切换 selection 高亮。

```ts
setSelectionEnabled(enabled: boolean): void;
```

## setHoverColor {#sethovercolor}

设置 hover 高亮颜色。

```ts
setHoverColor(color: string | number): void;
```

## setSelectionColor {#setselectioncolor}

设置 selection 高亮颜色。

```ts
setSelectionColor(color: string | number): void;
```

## clear {#clear}

清理当前全部高亮状态。

```ts
clear(): void;
```

