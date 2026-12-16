---
outline: [2, 2]
---

# 后处理 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/postprocessing/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## PostProcessingAntiAliasingStyle {#postprocessingantialiasingstyle}

抗锯齿风格稳定语义。

```ts
export type PostProcessingAntiAliasingStyle = 'disabled' | 'balanced' | 'refined';
```

## PostProcessingBloomStyle {#postprocessingbloomstyle}

Bloom 风格稳定语义。

```ts
export type PostProcessingBloomStyle = 'subtle' | 'balanced' | 'dramatic';
```

## PostProcessingOutlineScope {#postprocessingoutlinescope}

Outline 作用域稳定语义。

```ts
export type PostProcessingOutlineScope = 'all' | 'hover-only' | 'selection-only';
```

## PostProcessingOutlineStyle {#postprocessingoutlinestyle}

Outline 风格稳定语义。

```ts
export type PostProcessingOutlineStyle = 'soft' | 'balanced' | 'bold';
```

## PostProcessingOutputColorSpace {#postprocessingoutputcolorspace}

输出色彩空间稳定语义。

```ts
export type PostProcessingOutputColorSpace = 'srgb' | 'linear-srgb';
```

## PostProcessingOutputStyle {#postprocessingoutputstyle}

输出风格稳定语义。

```ts
export type PostProcessingOutputStyle = 'neutral' | 'vivid' | 'filmic';
```

## PostProcessingOverrideKey {#postprocessingoverridekey}

后处理相对基础语义的覆盖键。

```ts
export type PostProcessingOverrideKey = 'enabled' | 'quality-profile' | 'pass-order' | 'bloom-style' | 'outline-style' | 'outline-scope' | 'output-style' | 'anti-aliasing-style' | 'resolution-strategy' | 'resolution-scale' | 'tone-mapping' | 'tone-mapping-exposure' | 'output-color-space' | 'outline-enabled' | 'bloom-enabled' | 'fxaa-enabled' | 'bloom-strength' | 'bloom-radius' | 'bloom-threshold';
```

## PostProcessingPassOrder {#postprocessingpassorder}

后处理 pass 排序语义。

```ts
export type PostProcessingPassOrder = 'outline-before-bloom' | 'bloom-before-outline';
```

## PostProcessingPreset {#postprocessingpreset}

后处理组合预设。

```ts
export type PostProcessingPreset = 'performance' | 'clarity' | 'cinematic';
```

## PostProcessingQualityProfile {#postprocessingqualityprofile}

后处理性能质量档位。

```ts
export type PostProcessingQualityProfile = 'performance' | 'balanced' | 'quality';
```

## PostProcessingResolutionStrategy {#postprocessingresolutionstrategy}

后处理分辨率策略。

```ts
export type PostProcessingResolutionStrategy = 'manual' | 'auto-performance' | 'auto-balanced' | 'auto-quality';
```

## PostProcessingSemanticBase {#postprocessingsemanticbase}

后处理基础语义来源。

```ts
export type PostProcessingSemanticBase = {
    kind: 'manual';
    label: null;
} | {
    kind: 'preset';
    label: PostProcessingPreset;
} | {
    kind: 'view-mode';
    label: PostProcessingViewMode;
} | {
    kind: 'visual-style';
    label: PostProcessingVisualStyle;
};
```

关联类型：[`PostProcessingPreset`](/reference/postprocessing-types#postprocessingpreset)、[`PostProcessingViewMode`](/reference/postprocessing-types#postprocessingviewmode)、[`PostProcessingVisualStyle`](/reference/postprocessing-types#postprocessingvisualstyle)。

## PostProcessingState {#postprocessingstate}

后处理状态快照。

```ts
export interface PostProcessingState {
    enabled: boolean;
    support: RenderFeatureSupportState;
    preset: PostProcessingPreset | null;
    viewMode: PostProcessingViewMode | null;
    visualStyle: PostProcessingVisualStyle | null;
    qualityProfile: PostProcessingQualityProfile | null;
    passOrder: PostProcessingPassOrder;
    resolutionStrategy: PostProcessingResolutionStrategy;
    resolutionScale: number;
    effectiveResolutionScale: number;
    bloomStyle: PostProcessingBloomStyle | null;
    outlineStyle: PostProcessingOutlineStyle | null;
    outlineScope: PostProcessingOutlineScope;
    outputStyle: PostProcessingOutputStyle | null;
    antiAliasingStyle: PostProcessingAntiAliasingStyle | null;
    toneMapping: PostProcessingToneMapping;
    toneMappingExposure: number;
    outputColorSpace: PostProcessingOutputColorSpace;
    outlineEnabled: boolean;
    bloomEnabled: boolean;
    fxaaEnabled: boolean;
    bloomStrength: number;
    bloomRadius: number;
    bloomThreshold: number;
    semanticBase: PostProcessingSemanticBase;
    overrideKeys: PostProcessingOverrideKey[];
}
```

关联类型：[`PostProcessingAntiAliasingStyle`](/reference/postprocessing-types#postprocessingantialiasingstyle)、[`PostProcessingBloomStyle`](/reference/postprocessing-types#postprocessingbloomstyle)、[`PostProcessingOutlineScope`](/reference/postprocessing-types#postprocessingoutlinescope)、[`PostProcessingOutlineStyle`](/reference/postprocessing-types#postprocessingoutlinestyle)、[`PostProcessingOutputColorSpace`](/reference/postprocessing-types#postprocessingoutputcolorspace)、[`PostProcessingOutputStyle`](/reference/postprocessing-types#postprocessingoutputstyle)、[`PostProcessingOverrideKey`](/reference/postprocessing-types#postprocessingoverridekey)、[`PostProcessingPassOrder`](/reference/postprocessing-types#postprocessingpassorder)、[`PostProcessingPreset`](/reference/postprocessing-types#postprocessingpreset)、[`PostProcessingQualityProfile`](/reference/postprocessing-types#postprocessingqualityprofile)、[`PostProcessingResolutionStrategy`](/reference/postprocessing-types#postprocessingresolutionstrategy)、[`PostProcessingSemanticBase`](/reference/postprocessing-types#postprocessingsemanticbase)、[`PostProcessingToneMapping`](/reference/postprocessing-types#postprocessingtonemapping)、[`PostProcessingViewMode`](/reference/postprocessing-types#postprocessingviewmode)、[`PostProcessingVisualStyle`](/reference/postprocessing-types#postprocessingvisualstyle)、[`RenderFeatureSupportState`](/reference/render-types#renderfeaturesupportstate)。

## PostProcessingToneMapping {#postprocessingtonemapping}

Tone mapping 稳定语义。

```ts
export type PostProcessingToneMapping = 'none' | 'linear' | 'aces';
```

## PostProcessingViewMode {#postprocessingviewmode}

面向业务状态切换的稳定视图模式语义。

```ts
export type PostProcessingViewMode = 'browse' | 'inspect' | 'present';
```

## PostProcessingVisualStyle {#postprocessingvisualstyle}

视觉组合风格稳定语义。

```ts
export type PostProcessingVisualStyle = 'technical' | 'balanced' | 'cinematic';
```

