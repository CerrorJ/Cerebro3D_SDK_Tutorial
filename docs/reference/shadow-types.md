---
outline: [2, 2]
---

# 阴影 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/shadow/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## ShadowObjectSnapshot {#shadowobjectsnapshot}

单个对象的阴影状态快照。

```ts
export interface ShadowObjectSnapshot {
    objectId: string;
    name: string | null;
    castShadow: boolean;
    receiveShadow: boolean;
}
```

## ShadowQualityPreset {#shadowqualitypreset}

阴影质量预设。

```ts
export type ShadowQualityPreset = 'low' | 'medium' | 'high';
```

## ShadowState {#shadowstate}

对外暴露的阴影状态。

```ts
export interface ShadowState {
    enabled: boolean;
    support: RenderFeatureSupportState;
    quality: ShadowQualityPreset;
    bias: number;
    normalBias: number;
    coverage: number;
    maxDistance: number;
    castObjectCount: number;
    receiveObjectCount: number;
    objects: ShadowObjectSnapshot[];
}
```

关联类型：[`RenderFeatureSupportState`](/reference/render-types#renderfeaturesupportstate)、[`ShadowObjectSnapshot`](/reference/shadow-types#shadowobjectsnapshot)、[`ShadowQualityPreset`](/reference/shadow-types#shadowqualitypreset)。

