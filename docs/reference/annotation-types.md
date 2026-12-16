---
outline: [2, 2]
---

# 标注 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/annotation/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## AnnotationAnchorKind {#annotationanchorkind}

```ts
export type AnnotationAnchorKind = 'world' | 'object';
```

## AnnotationAnchorSnapshot {#annotationanchorsnapshot}

```ts
export interface AnnotationAnchorSnapshot {
    kind: AnnotationAnchorKind;
    objectId: string | null;
    objectName: string | null;
    position: AnnotationPointInput;
}
```

关联类型：[`AnnotationAnchorKind`](/reference/annotation-types#annotationanchorkind)、[`AnnotationPointInput`](/reference/annotation-types#annotationpointinput)。

## AnnotationCreateOptions {#annotationcreateoptions}

```ts
export interface AnnotationCreateOptions {
    id?: string;
    label?: string | null;
    className?: string | null;
    visible?: boolean;
    createdAt?: number;
}
```

## AnnotationLayerKind {#annotationlayerkind}

```ts
export type AnnotationLayerKind = 'css2d';
```

## AnnotationPointInput {#annotationpointinput}

```ts
export type AnnotationPointInput = [
    number,
    number,
    number
];
```

## AnnotationSnapshot {#annotationsnapshot}

```ts
export interface AnnotationSnapshot {
    id: string;
    layer: AnnotationLayerKind;
    text: string;
    label: string | null;
    className: string | null;
    visible: boolean;
    anchor: AnnotationAnchorSnapshot;
    createdAt: number;
    updatedAt: number;
}
```

关联类型：[`AnnotationAnchorSnapshot`](/reference/annotation-types#annotationanchorsnapshot)、[`AnnotationLayerKind`](/reference/annotation-types#annotationlayerkind)。

## AnnotationState {#annotationstate}

```ts
export interface AnnotationState {
    count: number;
    visibleCount: number;
    annotations: AnnotationSnapshot[];
}
```

关联类型：[`AnnotationSnapshot`](/reference/annotation-types#annotationsnapshot)。

## AnnotationUpdateOptions {#annotationupdateoptions}

```ts
export interface AnnotationUpdateOptions {
    text?: string;
    label?: string | null;
    className?: string | null;
    visible?: boolean;
    position?: AnnotationPointInput;
    updatedAt?: number;
}
```

关联类型：[`AnnotationPointInput`](/reference/annotation-types#annotationpointinput)。

