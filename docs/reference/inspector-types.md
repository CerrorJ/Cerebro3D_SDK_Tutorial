---
outline: [2, 2]
---

# 对象检查 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/inspector/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## InspectorMaterialSnapshot {#inspectormaterialsnapshot}

```ts
export interface InspectorMaterialSnapshot {
    id: string;
    name: string | null;
    type: string;
    transparent: boolean | null;
    opacity: number | null;
    textureIds: string[];
}
```

## InspectorObjectSnapshot {#inspectorobjectsnapshot}

```ts
export interface InspectorObjectSnapshot {
    id: string;
    parentId: string | null;
    name: string | null;
    type: string;
    visible: boolean;
    childCount: number;
    geometryType: string | null;
    materialIds: string[];
}
```

## InspectorState {#inspectorstate}

```ts
export interface InspectorState {
    objectCount: number;
    materialCount: number;
    textureCount: number;
    objects: InspectorObjectSnapshot[];
    materials: InspectorMaterialSnapshot[];
    textures: InspectorTextureSnapshot[];
}
```

关联类型：[`InspectorMaterialSnapshot`](/reference/inspector-types#inspectormaterialsnapshot)、[`InspectorObjectSnapshot`](/reference/inspector-types#inspectorobjectsnapshot)、[`InspectorTextureSnapshot`](/reference/inspector-types#inspectortexturesnapshot)。

## InspectorTextureSnapshot {#inspectortexturesnapshot}

```ts
export interface InspectorTextureSnapshot {
    id: string;
    name: string | null;
    type: number;
}
```

