---
outline: [2, 2]
---

# 高亮 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/highlight/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## HighlightState {#highlightstate}

当前高亮状态快照。

```ts
export interface HighlightState {
    hoverEnabled: boolean;
    selectionEnabled: boolean;
    hoverColor: string;
    selectionColor: string;
    hoveredObjectId: string | null;
    selectedObjectId: string | null;
}
```

