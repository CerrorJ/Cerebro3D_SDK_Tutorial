---
outline: [2, 2]
---

# 覆盖层 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/overlay/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## OverlayAnchorKind {#overlayanchorkind}

```ts
export type OverlayAnchorKind = 'world' | 'object' | 'screen';
```

## OverlayAnchorSnapshot {#overlayanchorsnapshot}

```ts
export interface OverlayAnchorSnapshot {
    kind: OverlayAnchorKind;
    objectId: string | null;
    objectName: string | null;
    position: OverlayPoint3DInput | OverlayScreenPointInput;
}
```

关联类型：[`OverlayAnchorKind`](/reference/overlay-types#overlayanchorkind)、[`OverlayPoint3DInput`](/reference/overlay-types#overlaypoint3dinput)、[`OverlayScreenPointInput`](/reference/overlay-types#overlayscreenpointinput)。

## OverlayCreateOptions {#overlaycreateoptions}

```ts
export interface OverlayCreateOptions {
    id?: string;
    label?: string | null;
    className?: string | null;
    visible?: boolean;
    createdAt?: number;
}
```

## OverlayLayerKind {#overlaylayerkind}

```ts
export type OverlayLayerKind = 'css3d' | 'hud';
```

## OverlayPoint3DInput {#overlaypoint3dinput}

```ts
export type OverlayPoint3DInput = [
    number,
    number,
    number
];
```

## OverlayScreenPointInput {#overlayscreenpointinput}

```ts
export type OverlayScreenPointInput = [
    number,
    number
];
```

## OverlaySnapshot {#overlaysnapshot}

```ts
export interface OverlaySnapshot {
    id: string;
    layer: OverlayLayerKind;
    content: string;
    label: string | null;
    className: string | null;
    visible: boolean;
    anchor: OverlayAnchorSnapshot;
    createdAt: number;
    updatedAt: number;
}
```

关联类型：[`OverlayAnchorSnapshot`](/reference/overlay-types#overlayanchorsnapshot)、[`OverlayLayerKind`](/reference/overlay-types#overlaylayerkind)。

## OverlayState {#overlaystate}

```ts
export interface OverlayState {
    count: number;
    visibleCount: number;
    css3dCount: number;
    hudCount: number;
    overlays: OverlaySnapshot[];
}
```

关联类型：[`OverlaySnapshot`](/reference/overlay-types#overlaysnapshot)。

## OverlayUpdateOptions {#overlayupdateoptions}

```ts
export interface OverlayUpdateOptions {
    content?: string;
    label?: string | null;
    className?: string | null;
    visible?: boolean;
    position?: OverlayPoint3DInput | OverlayScreenPointInput;
    updatedAt?: number;
}
```

关联类型：[`OverlayPoint3DInput`](/reference/overlay-types#overlaypoint3dinput)、[`OverlayScreenPointInput`](/reference/overlay-types#overlayscreenpointinput)。

