---
outline: [2, 2]
---

# engine.postprocessing

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[后处理操作教程](/guide/postprocessing)，再查阅下列签名。完整接口：[`PostProcessingFacade`](/reference/core-facades#postprocessingfacade)。

## state {#state}

当前后处理状态快照。

```ts
readonly state: Readonly<PostProcessingState>;
```

输入/输出类型：[`PostProcessingState`](/reference/postprocessing-types#postprocessingstate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## setEnabled {#setenabled}

切换后处理主开关。

```ts
setEnabled(enabled: boolean): void;
```

## applyPreset {#applypreset}

应用一组稳定的后处理组合预设。

```ts
applyPreset(preset: PostProcessingPreset): void;
```

输入/输出类型：[`PostProcessingPreset`](/reference/postprocessing-types#postprocessingpreset)。

## applyQualityProfile {#applyqualityprofile}

应用稳定的后处理性能质量档位。

```ts
applyQualityProfile(profile: PostProcessingQualityProfile): void;
```

输入/输出类型：[`PostProcessingQualityProfile`](/reference/postprocessing-types#postprocessingqualityprofile)。

## applyViewMode {#applyviewmode}

应用面向业务状态切换的稳定视图模式。

```ts
applyViewMode(mode: PostProcessingViewMode): void;
```

输入/输出类型：[`PostProcessingViewMode`](/reference/postprocessing-types#postprocessingviewmode)。

## setPassOrder {#setpassorder}

设置稳定的后处理 pass 排序语义。

```ts
setPassOrder(passOrder: PostProcessingPassOrder): void;
```

输入/输出类型：[`PostProcessingPassOrder`](/reference/postprocessing-types#postprocessingpassorder)。

## applyBloomStyle {#applybloomstyle}

应用稳定的 Bloom 风格语义。

```ts
applyBloomStyle(style: PostProcessingBloomStyle): void;
```

输入/输出类型：[`PostProcessingBloomStyle`](/reference/postprocessing-types#postprocessingbloomstyle)。

## applyOutlineStyle {#applyoutlinestyle}

应用稳定的 Outline 风格语义。

```ts
applyOutlineStyle(style: PostProcessingOutlineStyle): void;
```

输入/输出类型：[`PostProcessingOutlineStyle`](/reference/postprocessing-types#postprocessingoutlinestyle)。

## setOutlineScope {#setoutlinescope}

设置稳定的 Outline 作用域语义。

```ts
setOutlineScope(scope: PostProcessingOutlineScope): void;
```

输入/输出类型：[`PostProcessingOutlineScope`](/reference/postprocessing-types#postprocessingoutlinescope)。

## restoreBaseSemantic {#restorebasesemantic}

恢复当前基础后处理语义并清空叠加覆盖。

```ts
restoreBaseSemantic(): void;
```

## applyVisualStyle {#applyvisualstyle}

应用稳定的视觉组合风格语义。

```ts
applyVisualStyle(style: PostProcessingVisualStyle): void;
```

输入/输出类型：[`PostProcessingVisualStyle`](/reference/postprocessing-types#postprocessingvisualstyle)。

## applyAntiAliasingStyle {#applyantialiasingstyle}

应用稳定的抗锯齿风格语义。

```ts
applyAntiAliasingStyle(style: PostProcessingAntiAliasingStyle): void;
```

输入/输出类型：[`PostProcessingAntiAliasingStyle`](/reference/postprocessing-types#postprocessingantialiasingstyle)。

## applyOutputStyle {#applyoutputstyle}

应用稳定的输出风格语义。

```ts
applyOutputStyle(style: PostProcessingOutputStyle): void;
```

输入/输出类型：[`PostProcessingOutputStyle`](/reference/postprocessing-types#postprocessingoutputstyle)。

## setResolutionScale {#setresolutionscale}

设置后处理内部渲染缩放。

```ts
setResolutionScale(scale: number): void;
```

## setResolutionStrategy {#setresolutionstrategy}

设置稳定的后处理分辨率策略。

```ts
setResolutionStrategy(strategy: PostProcessingResolutionStrategy): void;
```

输入/输出类型：[`PostProcessingResolutionStrategy`](/reference/postprocessing-types#postprocessingresolutionstrategy)。

## setToneMapping {#settonemapping}

设置 Tone Mapping 语义。

```ts
setToneMapping(toneMapping: PostProcessingToneMapping): void;
```

输入/输出类型：[`PostProcessingToneMapping`](/reference/postprocessing-types#postprocessingtonemapping)。

## setToneMappingExposure {#settonemappingexposure}

设置 Tone Mapping 曝光值。

```ts
setToneMappingExposure(exposure: number): void;
```

## setOutputColorSpace {#setoutputcolorspace}

设置输出色彩空间。

```ts
setOutputColorSpace(outputColorSpace: PostProcessingOutputColorSpace): void;
```

输入/输出类型：[`PostProcessingOutputColorSpace`](/reference/postprocessing-types#postprocessingoutputcolorspace)。

## setOutlineEnabled {#setoutlineenabled}

```ts
setOutlineEnabled(enabled: boolean): void;
```

## setBloomEnabled {#setbloomenabled}

切换 Bloom。

```ts
setBloomEnabled(enabled: boolean): void;
```

## setFxaaEnabled {#setfxaaenabled}

切换 FXAA。

```ts
setFxaaEnabled(enabled: boolean): void;
```

## setBloomStrength {#setbloomstrength}

设置 Bloom 强度。

```ts
setBloomStrength(strength: number): void;
```

## setBloomRadius {#setbloomradius}

设置 Bloom 半径。

```ts
setBloomRadius(radius: number): void;
```

## setBloomThreshold {#setbloomthreshold}

设置 Bloom 阈值。

```ts
setBloomThreshold(threshold: number): void;
```

