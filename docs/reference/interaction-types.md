---
outline: [2, 2]
---

# 交互选择 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/interaction/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## InteractionHitSnapshot {#interactionhitsnapshot}

交互命中结果快照。
用稳定的序列化结构承接拾取结果，避免直接向业务侧暴露 Three.js 对象实例。

```ts
export interface InteractionHitSnapshot {
    objectId: string;
    name: string | null;
    type: string;
    point: [
        number,
        number,
        number
    ];
    distance: number;
    clientX: number;
    clientY: number;
}
```

## SelectionSnapshot {#selectionsnapshot}

当前选择状态快照。
第一阶段直接复用点击命中的稳定结构，后续可再扩展选择来源与状态元数据。

```ts
export type SelectionSnapshot = InteractionHitSnapshot;
```

关联类型：[`InteractionHitSnapshot`](/reference/interaction-types#interactionhitsnapshot)。

