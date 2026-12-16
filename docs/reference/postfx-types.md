---
outline: [2, 2]
---

# WebGPU PostFX · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/postfx/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## WebGPUPostFXBackend {#webgpupostfxbackend}

```ts
export type WebGPUPostFXBackend = 'webgpu';
```

## WebGPUPostFXEffectDefinition {#webgpupostfxeffectdefinition}

```ts
export interface WebGPUPostFXEffectDefinition {
    id: string;
    label?: string | null;
    backend?: WebGPUPostFXBackend;
    pipelineBindings?: WebGPUPostFXEffectPipelineBindingDefinition[];
    postProcessingBindings?: WebGPUPostFXEffectPostProcessingBindingDefinition[];
    provider?: WebGPUPostFXProvider | null;
    enable(context: WebGPUPostFXEffectEnableContext): void | Promise<void>;
    disable?(context: WebGPUPostFXEffectDisableContext): void | Promise<void>;
}
```

关联类型：[`WebGPUPostFXBackend`](/reference/postfx-types#webgpupostfxbackend)、[`WebGPUPostFXEffectDisableContext`](/reference/postfx-types#webgpupostfxeffectdisablecontext)、[`WebGPUPostFXEffectEnableContext`](/reference/postfx-types#webgpupostfxeffectenablecontext)、[`WebGPUPostFXEffectPipelineBindingDefinition`](/reference/postfx-types#webgpupostfxeffectpipelinebindingdefinition)、[`WebGPUPostFXEffectPostProcessingBindingDefinition`](/reference/postfx-types#webgpupostfxeffectpostprocessingbindingdefinition)、[`WebGPUPostFXProvider`](/reference/postfx-types#webgpupostfxprovider)。

## WebGPUPostFXEffectDisableContext {#webgpupostfxeffectdisablecontext}

```ts
export interface WebGPUPostFXEffectDisableContext {
    backend: WebGPUPostFXBackend;
    enableCount: number;
    pipelineBindings: WebGPUPostFXEffectPipelineBindingSnapshot[];
    postProcessingBindings: WebGPUPostFXEffectPostProcessingBindingSnapshot[];
}
```

关联类型：[`WebGPUPostFXBackend`](/reference/postfx-types#webgpupostfxbackend)、[`WebGPUPostFXEffectPipelineBindingSnapshot`](/reference/postfx-types#webgpupostfxeffectpipelinebindingsnapshot)、[`WebGPUPostFXEffectPostProcessingBindingSnapshot`](/reference/postfx-types#webgpupostfxeffectpostprocessingbindingsnapshot)。

## WebGPUPostFXEffectEnableContext {#webgpupostfxeffectenablecontext}

```ts
export interface WebGPUPostFXEffectEnableContext {
    backend: WebGPUPostFXBackend;
    enableCount: number;
    pipelineBindings: WebGPUPostFXEffectPipelineBindingSnapshot[];
    postProcessingBindings: WebGPUPostFXEffectPostProcessingBindingSnapshot[];
}
```

关联类型：[`WebGPUPostFXBackend`](/reference/postfx-types#webgpupostfxbackend)、[`WebGPUPostFXEffectPipelineBindingSnapshot`](/reference/postfx-types#webgpupostfxeffectpipelinebindingsnapshot)、[`WebGPUPostFXEffectPostProcessingBindingSnapshot`](/reference/postfx-types#webgpupostfxeffectpostprocessingbindingsnapshot)。

## WebGPUPostFXEffectPipelineBindingDefinition {#webgpupostfxeffectpipelinebindingdefinition}

```ts
export interface WebGPUPostFXEffectPipelineBindingDefinition {
    pipelineId: string;
    stage?: WebGPUPostFXPipelineStage;
    alias?: string | null;
}
```

关联类型：[`WebGPUPostFXPipelineStage`](/reference/postfx-types#webgpupostfxpipelinestage)。

## WebGPUPostFXEffectPipelineBindingSnapshot {#webgpupostfxeffectpipelinebindingsnapshot}

```ts
export interface WebGPUPostFXEffectPipelineBindingSnapshot {
    pipelineId: string;
    pipelineLabel: string | null;
    pipelineKind: WebGPUPostFXPipelineKind | null;
    stage: WebGPUPostFXPipelineStage;
    alias: string | null;
    providerDescriptor: WebGPUPostFXPipelineProviderDescriptorSnapshot | null;
}
```

关联类型：[`WebGPUPostFXPipelineKind`](/reference/postfx-types#webgpupostfxpipelinekind)、[`WebGPUPostFXPipelineProviderDescriptorSnapshot`](/reference/postfx-types#webgpupostfxpipelineproviderdescriptorsnapshot)、[`WebGPUPostFXPipelineStage`](/reference/postfx-types#webgpupostfxpipelinestage)。

## WebGPUPostFXEffectPostProcessingBindingDefinition {#webgpupostfxeffectpostprocessingbindingdefinition}

```ts
export interface WebGPUPostFXEffectPostProcessingBindingDefinition {
    id: string;
    kind: WebGPUPostFXPostProcessingBindingKind;
    alias?: string | null;
    value: WebGPUPostFXPostProcessingBindingValue;
}
```

关联类型：[`WebGPUPostFXPostProcessingBindingKind`](/reference/postfx-types#webgpupostfxpostprocessingbindingkind)、[`WebGPUPostFXPostProcessingBindingValue`](/reference/postfx-types#webgpupostfxpostprocessingbindingvalue)。

## WebGPUPostFXEffectPostProcessingBindingSnapshot {#webgpupostfxeffectpostprocessingbindingsnapshot}

```ts
export interface WebGPUPostFXEffectPostProcessingBindingSnapshot {
    id: string;
    kind: WebGPUPostFXPostProcessingBindingKind;
    alias: string | null;
    value: WebGPUPostFXPostProcessingBindingValue;
    previousValue: WebGPUPostFXPostProcessingBindingValue;
}
```

关联类型：[`WebGPUPostFXPostProcessingBindingKind`](/reference/postfx-types#webgpupostfxpostprocessingbindingkind)、[`WebGPUPostFXPostProcessingBindingValue`](/reference/postfx-types#webgpupostfxpostprocessingbindingvalue)。

## WebGPUPostFXEffectSnapshot {#webgpupostfxeffectsnapshot}

```ts
export interface WebGPUPostFXEffectSnapshot {
    id: string;
    label: string | null;
    backend: WebGPUPostFXBackend;
    status: WebGPUPostFXEffectStatus;
    enableCount: number;
    lastEnabledAt: number | null;
    lastDisabledAt: number | null;
    lastDurationMs: number | null;
    lastErrorMessage: string | null;
    providerAttached: boolean;
    boundPipelineCount: number;
    boundPipelines: WebGPUPostFXEffectPipelineBindingSnapshot[];
    boundPostProcessingCount: number;
    boundPostProcessingBindings: WebGPUPostFXEffectPostProcessingBindingSnapshot[];
    lastApplyResult: WebGPUPostFXProviderApplyResultSnapshot | null;
}
```

关联类型：[`WebGPUPostFXBackend`](/reference/postfx-types#webgpupostfxbackend)、[`WebGPUPostFXEffectPipelineBindingSnapshot`](/reference/postfx-types#webgpupostfxeffectpipelinebindingsnapshot)、[`WebGPUPostFXEffectPostProcessingBindingSnapshot`](/reference/postfx-types#webgpupostfxeffectpostprocessingbindingsnapshot)、[`WebGPUPostFXEffectStatus`](/reference/postfx-types#webgpupostfxeffectstatus)、[`WebGPUPostFXProviderApplyResultSnapshot`](/reference/postfx-types#webgpupostfxproviderapplyresultsnapshot)。

## WebGPUPostFXEffectStatus {#webgpupostfxeffectstatus}

```ts
export type WebGPUPostFXEffectStatus = 'idle' | 'enabling' | 'enabled' | 'failed';
```

## WebGPUPostFXPipelineBlendMode {#webgpupostfxpipelineblendmode}

```ts
export type WebGPUPostFXPipelineBlendMode = 'replace' | 'alpha' | 'additive';
```

## WebGPUPostFXPipelineDefinition {#webgpupostfxpipelinedefinition}

```ts
export interface WebGPUPostFXPipelineDefinition {
    id: string;
    label?: string | null;
    kind: WebGPUPostFXPipelineKind;
    stage?: WebGPUPostFXPipelineStage;
    providerDescriptor?: WebGPUPostFXPipelineProviderDescriptorDefinition | null;
    acquire?(context: WebGPUPostFXPipelineLifecycleContext): void | Promise<void>;
    release?(context: WebGPUPostFXPipelineLifecycleContext): void | Promise<void>;
}
```

关联类型：[`WebGPUPostFXPipelineKind`](/reference/postfx-types#webgpupostfxpipelinekind)、[`WebGPUPostFXPipelineLifecycleContext`](/reference/postfx-types#webgpupostfxpipelinelifecyclecontext)、[`WebGPUPostFXPipelineProviderDescriptorDefinition`](/reference/postfx-types#webgpupostfxpipelineproviderdescriptordefinition)、[`WebGPUPostFXPipelineStage`](/reference/postfx-types#webgpupostfxpipelinestage)。

## WebGPUPostFXPipelineKind {#webgpupostfxpipelinekind}

```ts
export type WebGPUPostFXPipelineKind = 'compute' | 'render';
```

## WebGPUPostFXPipelineLifecycleContext {#webgpupostfxpipelinelifecyclecontext}

```ts
export interface WebGPUPostFXPipelineLifecycleContext {
    backend: WebGPUPostFXBackend;
    effectId: string;
    enableCount: number;
    pipelineId: string;
    stage: WebGPUPostFXPipelineStage;
    alias: string | null;
}
```

关联类型：[`WebGPUPostFXBackend`](/reference/postfx-types#webgpupostfxbackend)、[`WebGPUPostFXPipelineStage`](/reference/postfx-types#webgpupostfxpipelinestage)。

## WebGPUPostFXPipelineProviderDescriptorDefinition {#webgpupostfxpipelineproviderdescriptordefinition}

```ts
export interface WebGPUPostFXPipelineProviderDescriptorDefinition {
    label?: string | null;
    shaderCode?: string | null;
    entryPoint?: string | null;
    workgroups?: readonly [
        number,
        number,
        number
    ] | null;
    colorFormat?: string | null;
    depthFormat?: string | null;
    blendMode?: WebGPUPostFXPipelineBlendMode | null;
}
```

关联类型：[`WebGPUPostFXPipelineBlendMode`](/reference/postfx-types#webgpupostfxpipelineblendmode)。

## WebGPUPostFXPipelineProviderDescriptorSnapshot {#webgpupostfxpipelineproviderdescriptorsnapshot}

```ts
export interface WebGPUPostFXPipelineProviderDescriptorSnapshot {
    label: string | null;
    shaderCode: string | null;
    entryPoint: string | null;
    workgroups: [
        number,
        number,
        number
    ] | null;
    colorFormat: string | null;
    depthFormat: string | null;
    blendMode: WebGPUPostFXPipelineBlendMode | null;
}
```

关联类型：[`WebGPUPostFXPipelineBlendMode`](/reference/postfx-types#webgpupostfxpipelineblendmode)。

## WebGPUPostFXPipelineSnapshot {#webgpupostfxpipelinesnapshot}

```ts
export interface WebGPUPostFXPipelineSnapshot {
    id: string;
    label: string | null;
    kind: WebGPUPostFXPipelineKind;
    stage: WebGPUPostFXPipelineStage;
    providerDescriptor: WebGPUPostFXPipelineProviderDescriptorSnapshot | null;
    activeBindingCount: number;
    ownerEffectIds: string[];
    lastAcquiredAt: number | null;
    lastReleasedAt: number | null;
    lastErrorMessage: string | null;
}
```

关联类型：[`WebGPUPostFXPipelineKind`](/reference/postfx-types#webgpupostfxpipelinekind)、[`WebGPUPostFXPipelineProviderDescriptorSnapshot`](/reference/postfx-types#webgpupostfxpipelineproviderdescriptorsnapshot)、[`WebGPUPostFXPipelineStage`](/reference/postfx-types#webgpupostfxpipelinestage)。

## WebGPUPostFXPipelineStage {#webgpupostfxpipelinestage}

```ts
export type WebGPUPostFXPipelineStage = 'setup' | 'main' | 'composite';
```

## WebGPUPostFXPostProcessingBindingKind {#webgpupostfxpostprocessingbindingkind}

```ts
export type WebGPUPostFXPostProcessingBindingKind = 'enabled' | 'quality-profile' | 'resolution-strategy' | 'resolution-scale' | 'output-style' | 'tone-mapping' | 'tone-mapping-exposure' | 'output-color-space';
```

## WebGPUPostFXPostProcessingBindingValue {#webgpupostfxpostprocessingbindingvalue}

```ts
export type WebGPUPostFXPostProcessingBindingValue = boolean | number | null | PostProcessingQualityProfile | PostProcessingResolutionStrategy | PostProcessingOutputStyle | PostProcessingToneMapping | PostProcessingOutputColorSpace;
```

关联类型：[`PostProcessingOutputColorSpace`](/reference/postprocessing-types#postprocessingoutputcolorspace)、[`PostProcessingOutputStyle`](/reference/postprocessing-types#postprocessingoutputstyle)、[`PostProcessingQualityProfile`](/reference/postprocessing-types#postprocessingqualityprofile)、[`PostProcessingResolutionStrategy`](/reference/postprocessing-types#postprocessingresolutionstrategy)、[`PostProcessingToneMapping`](/reference/postprocessing-types#postprocessingtonemapping)。

## WebGPUPostFXProvider {#webgpupostfxprovider}

```ts
export interface WebGPUPostFXProvider {
    createPipeline?(context: WebGPUPostFXProviderPipelineContext): void | Promise<void>;
    acquirePipeline?(context: WebGPUPostFXProviderPipelineContext): void | Promise<void>;
    applyEffect?(context: WebGPUPostFXProviderEffectContext): void | WebGPUPostFXProviderApplyResult | Promise<void | WebGPUPostFXProviderApplyResult>;
    releasePipeline?(context: WebGPUPostFXProviderPipelineContext): void | Promise<void>;
    disposePipeline?(context: WebGPUPostFXProviderPipelineContext): void | Promise<void>;
}
```

关联类型：[`WebGPUPostFXProviderApplyResult`](/reference/postfx-types#webgpupostfxproviderapplyresult)、[`WebGPUPostFXProviderEffectContext`](/reference/postfx-types#webgpupostfxprovidereffectcontext)、[`WebGPUPostFXProviderPipelineContext`](/reference/postfx-types#webgpupostfxproviderpipelinecontext)。

## WebGPUPostFXProviderApplyMetrics {#webgpupostfxproviderapplymetrics}

```ts
export interface WebGPUPostFXProviderApplyMetrics {
    pipelineCount?: number | null;
    postProcessingBindingCount?: number | null;
    computePipelineCount?: number | null;
    renderPipelineCount?: number | null;
    createdPipelineCount?: number | null;
    reusedPipelineCount?: number | null;
    submittedCommandBufferCount?: number | null;
    gpuErrorCount?: number | null;
    durationMs?: number | null;
}
```

## WebGPUPostFXProviderApplyMetricsSnapshot {#webgpupostfxproviderapplymetricssnapshot}

```ts
export interface WebGPUPostFXProviderApplyMetricsSnapshot {
    pipelineCount: number | null;
    postProcessingBindingCount: number | null;
    computePipelineCount: number | null;
    renderPipelineCount: number | null;
    createdPipelineCount: number | null;
    reusedPipelineCount: number | null;
    submittedCommandBufferCount: number | null;
    gpuErrorCount: number | null;
    durationMs: number | null;
}
```

## WebGPUPostFXProviderApplyResult {#webgpupostfxproviderapplyresult}

```ts
export interface WebGPUPostFXProviderApplyResult {
    status?: 'applied' | 'deferred' | 'skipped' | null;
    label?: string | null;
    metrics?: WebGPUPostFXProviderApplyMetrics | null;
    messages?: string[] | null;
}
```

关联类型：[`WebGPUPostFXProviderApplyMetrics`](/reference/postfx-types#webgpupostfxproviderapplymetrics)。

## WebGPUPostFXProviderApplyResultSnapshot {#webgpupostfxproviderapplyresultsnapshot}

```ts
export interface WebGPUPostFXProviderApplyResultSnapshot {
    status: 'applied' | 'deferred' | 'skipped';
    label: string | null;
    metrics: WebGPUPostFXProviderApplyMetricsSnapshot;
    messages: string[];
    enableCount: number;
    backend: WebGPUPostFXBackend;
}
```

关联类型：[`WebGPUPostFXBackend`](/reference/postfx-types#webgpupostfxbackend)、[`WebGPUPostFXProviderApplyMetricsSnapshot`](/reference/postfx-types#webgpupostfxproviderapplymetricssnapshot)。

## WebGPUPostFXProviderEffectContext {#webgpupostfxprovidereffectcontext}

```ts
export interface WebGPUPostFXProviderEffectContext {
    backend: WebGPUPostFXBackend;
    effectId: string;
    effectLabel: string | null;
    enableCount: number;
    pipelineBindings: WebGPUPostFXEffectPipelineBindingSnapshot[];
    postProcessingBindings: WebGPUPostFXEffectPostProcessingBindingSnapshot[];
}
```

关联类型：[`WebGPUPostFXBackend`](/reference/postfx-types#webgpupostfxbackend)、[`WebGPUPostFXEffectPipelineBindingSnapshot`](/reference/postfx-types#webgpupostfxeffectpipelinebindingsnapshot)、[`WebGPUPostFXEffectPostProcessingBindingSnapshot`](/reference/postfx-types#webgpupostfxeffectpostprocessingbindingsnapshot)。

## WebGPUPostFXProviderPipelineContext {#webgpupostfxproviderpipelinecontext}

```ts
export interface WebGPUPostFXProviderPipelineContext {
    backend: WebGPUPostFXBackend;
    effectId: string;
    effectLabel: string | null;
    enableCount: number;
    pipeline: WebGPUPostFXEffectPipelineBindingSnapshot;
    pipelineBindings: WebGPUPostFXEffectPipelineBindingSnapshot[];
    postProcessingBindings: WebGPUPostFXEffectPostProcessingBindingSnapshot[];
}
```

关联类型：[`WebGPUPostFXBackend`](/reference/postfx-types#webgpupostfxbackend)、[`WebGPUPostFXEffectPipelineBindingSnapshot`](/reference/postfx-types#webgpupostfxeffectpipelinebindingsnapshot)、[`WebGPUPostFXEffectPostProcessingBindingSnapshot`](/reference/postfx-types#webgpupostfxeffectpostprocessingbindingsnapshot)。

## WebGPUPostFXState {#webgpupostfxstate}

```ts
export interface WebGPUPostFXState {
    activeBackend: RenderBackendState;
    support: RenderFeatureSupportState;
    webgpuPostFXSupported: boolean;
    registeredPipelineCount: number;
    registeredEffectCount: number;
    enabledEffectCount: number;
    activeBindingCount: number;
    activePostProcessingBindingCount: number;
    pipelines: WebGPUPostFXPipelineSnapshot[];
    effects: WebGPUPostFXEffectSnapshot[];
}
```

关联类型：[`RenderBackendState`](/reference/render-types#renderbackendstate)、[`RenderFeatureSupportState`](/reference/render-types#renderfeaturesupportstate)、[`WebGPUPostFXEffectSnapshot`](/reference/postfx-types#webgpupostfxeffectsnapshot)、[`WebGPUPostFXPipelineSnapshot`](/reference/postfx-types#webgpupostfxpipelinesnapshot)。

