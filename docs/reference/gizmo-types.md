---
outline: [2, 2]
---

# Gizmo · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/gizmo/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## GizmoMode {#gizmomode}

```ts
export type GizmoMode = 'translate' | 'rotate' | 'scale';
```

## GizmoSpace {#gizmospace}

```ts
export type GizmoSpace = 'world' | 'local';
```

## GizmoState {#gizmostate}

```ts
export interface GizmoState {
    enabled: boolean;
    mode: GizmoMode;
    space: GizmoSpace;
    attachedObjectId: string | null;
    attachedObjectName: string | null;
    dragging: boolean;
}
```

关联类型：[`GizmoMode`](/reference/gizmo-types#gizmomode)、[`GizmoSpace`](/reference/gizmo-types#gizmospace)。

