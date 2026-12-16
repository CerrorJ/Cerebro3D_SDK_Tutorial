---
outline: [2, 2]
---

# 纹理 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/textures/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## DataTextureRegistrationOptions {#datatextureregistrationoptions}

```ts
export interface DataTextureRegistrationOptions {
    id?: string;
    label?: string | null;
    width: number;
    height: number;
    format?: number;
    colorSpace?: string | null;
    createdAt?: number;
}
```

## MediaTextureRegistrationOptions {#mediatextureregistrationoptions}

```ts
export interface MediaTextureRegistrationOptions {
    id?: string;
    label?: string | null;
    width?: number | null;
    height?: number | null;
    colorSpace?: string | null;
    sourceUrl?: string | null;
    createdAt?: number;
}
```

## RegisteredTextureKind {#registeredtexturekind}

```ts
export type RegisteredTextureKind = 'data' | 'canvas' | 'video';
```

## RegisteredTextureSnapshot {#registeredtexturesnapshot}

```ts
export interface RegisteredTextureSnapshot {
    id: string;
    kind: RegisteredTextureKind;
    label: string | null;
    width: number | null;
    height: number | null;
    format: number | null;
    colorSpace: string | null;
    sourceUrl: string | null;
    createdAt: number;
}
```

关联类型：[`RegisteredTextureKind`](/reference/textures-types#registeredtexturekind)。

## TextureChannel {#texturechannel}

稳定纹理通道语义。

```ts
export type TextureChannel = 'color-map' | 'normal-map' | 'roughness-map' | 'metalness-map';
```

## TextureOverrideSnapshot {#textureoverridesnapshot}

单个纹理覆盖快照。

```ts
export interface TextureOverrideSnapshot {
    objectId: string;
    name: string | null;
    colorMapUrl: string | null;
    normalMapUrl: string | null;
    roughnessMapUrl: string | null;
    metalnessMapUrl: string | null;
}
```

## TextureState {#texturestate}

当前纹理层状态快照。

```ts
export interface TextureState {
    activeOverrideCount: number;
    cachedTextureCount: number;
    registeredTextureCount: number;
    overrides: TextureOverrideSnapshot[];
    registeredTextures: RegisteredTextureSnapshot[];
}
```

关联类型：[`RegisteredTextureSnapshot`](/reference/textures-types#registeredtexturesnapshot)、[`TextureOverrideSnapshot`](/reference/textures-types#textureoverridesnapshot)。

