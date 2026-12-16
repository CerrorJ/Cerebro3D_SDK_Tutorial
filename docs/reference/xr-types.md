---
outline: [2, 2]
---

# XR · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/xr/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## XRCapabilityDefinition {#xrcapabilitydefinition}

```ts
export interface XRCapabilityDefinition {
    id: string;
    label?: string | null;
    kind: XRCapabilityKind;
    acquire?(context: XRCapabilityLifecycleContext): void | Promise<void>;
    release?(context: XRCapabilityLifecycleContext): void | Promise<void>;
    coordinate?(context: XRCapabilityRuntimeBindingContext): void | Promise<void>;
    decoordinate?(context: XRCapabilityRuntimeBindingContext): void | Promise<void>;
}
```

关联类型：[`XRCapabilityKind`](/reference/xr-types#xrcapabilitykind)、[`XRCapabilityLifecycleContext`](/reference/xr-types#xrcapabilitylifecyclecontext)、[`XRCapabilityRuntimeBindingContext`](/reference/xr-types#xrcapabilityruntimebindingcontext)。

## XRCapabilityKind {#xrcapabilitykind}

```ts
export type XRCapabilityKind = 'reference-space' | 'input-source' | 'hit-test' | 'anchor' | 'layer';
```

## XRCapabilityLifecycleContext {#xrcapabilitylifecyclecontext}

```ts
export interface XRCapabilityLifecycleContext {
    activeBackend: RenderBackendState;
    sessionId: string;
    sessionMode: XRSessionMode;
    startCount: number;
    capabilityId: string;
    alias: string | null;
    required: boolean;
}
```

关联类型：[`RenderBackendState`](/reference/render-types#renderbackendstate)、[`XRSessionMode`](/reference/xr-types#xrsessionmode)。

## XRCapabilityRuntimeBindingContext {#xrcapabilityruntimebindingcontext}

```ts
export interface XRCapabilityRuntimeBindingContext {
    activeBackend: RenderBackendState;
    sessionId: string;
    sessionMode: XRSessionMode;
    startCount: number;
    capabilityId: string;
    capabilityAlias: string | null;
    bindingId: string;
    bindingKind: XRCapabilityKind;
    bindingAlias: string | null;
    required: boolean;
    referenceSpaceType: XRReferenceSpaceType | null;
    handedness: XRInputSourceHandedness | null;
    targetRayMode: XRInputSourceTargetRayMode | null;
    profile: string | null;
    entityTypes: XRHitTestEntityType[];
    referenceSpaceBindingId: string | null;
}
```

关联类型：[`RenderBackendState`](/reference/render-types#renderbackendstate)、[`XRCapabilityKind`](/reference/xr-types#xrcapabilitykind)、[`XRHitTestEntityType`](/reference/xr-types#xrhittestentitytype)、[`XRInputSourceHandedness`](/reference/xr-types#xrinputsourcehandedness)、[`XRInputSourceTargetRayMode`](/reference/xr-types#xrinputsourcetargetraymode)、[`XRReferenceSpaceType`](/reference/xr-types#xrreferencespacetype)、[`XRSessionMode`](/reference/xr-types#xrsessionmode)。

## XRCapabilitySnapshot {#xrcapabilitysnapshot}

```ts
export interface XRCapabilitySnapshot {
    id: string;
    label: string | null;
    kind: XRCapabilityKind;
    activeBindingCount: number;
    ownerSessionIds: string[];
    lastAcquiredAt: number | null;
    lastReleasedAt: number | null;
    lastErrorMessage: string | null;
}
```

关联类型：[`XRCapabilityKind`](/reference/xr-types#xrcapabilitykind)。

## XRHitTestEntityType {#xrhittestentitytype}

```ts
export type XRHitTestEntityType = 'point' | 'plane' | 'mesh';
```

## XRInputSourceHandedness {#xrinputsourcehandedness}

```ts
export type XRInputSourceHandedness = 'left' | 'right' | 'none' | 'any';
```

## XRInputSourceTargetRayMode {#xrinputsourcetargetraymode}

```ts
export type XRInputSourceTargetRayMode = 'tracked-pointer' | 'gaze' | 'screen' | 'transient-pointer' | 'any';
```

## XRProviderRuntimeBindingContext {#xrproviderruntimebindingcontext}

```ts
export interface XRProviderRuntimeBindingContext extends XRProviderSessionContext {
    runtimeBinding: XRSessionRuntimeBindingSnapshot;
}
```

关联类型：[`XRProviderSessionContext`](/reference/xr-types#xrprovidersessioncontext)、[`XRSessionRuntimeBindingSnapshot`](/reference/xr-types#xrsessionruntimebindingsnapshot)。

## XRProviderSessionContext {#xrprovidersessioncontext}

```ts
export interface XRProviderSessionContext {
    activeBackend: RenderBackendState;
    sessionId: string;
    sessionLabel: string | null;
    mode: XRSessionMode;
    startCount: number;
    capabilityBindings: XRSessionCapabilityBindingSnapshot[];
    runtimeBindings: XRSessionRuntimeBindingSnapshot[];
}
```

关联类型：[`RenderBackendState`](/reference/render-types#renderbackendstate)、[`XRSessionCapabilityBindingSnapshot`](/reference/xr-types#xrsessioncapabilitybindingsnapshot)、[`XRSessionMode`](/reference/xr-types#xrsessionmode)、[`XRSessionRuntimeBindingSnapshot`](/reference/xr-types#xrsessionruntimebindingsnapshot)。

## XRProviderStartMetrics {#xrproviderstartmetrics}

```ts
export interface XRProviderStartMetrics {
    capabilityBindingCount?: number | null;
    runtimeBindingCount?: number | null;
    resolvedRuntimeBindingCount?: number | null;
    requiredCapabilityCount?: number | null;
    optionalCapabilityCount?: number | null;
    durationMs?: number | null;
    renderLoopProbeCount?: number | null;
    renderFrameCount?: number | null;
    renderedViewCount?: number | null;
    renderLoopDurationMs?: number | null;
}
```

## XRProviderStartMetricsSnapshot {#xrproviderstartmetricssnapshot}

```ts
export interface XRProviderStartMetricsSnapshot {
    capabilityBindingCount: number | null;
    runtimeBindingCount: number | null;
    resolvedRuntimeBindingCount: number | null;
    requiredCapabilityCount: number | null;
    optionalCapabilityCount: number | null;
    durationMs: number | null;
    renderLoopProbeCount: number | null;
    renderFrameCount: number | null;
    renderedViewCount: number | null;
    renderLoopDurationMs: number | null;
}
```

## XRProviderStartResult {#xrproviderstartresult}

```ts
export interface XRProviderStartResult {
    status?: 'started' | 'deferred' | 'skipped' | null;
    label?: string | null;
    metrics?: XRProviderStartMetrics | null;
    messages?: string[] | null;
}
```

关联类型：[`XRProviderStartMetrics`](/reference/xr-types#xrproviderstartmetrics)。

## XRProviderStartResultSnapshot {#xrproviderstartresultsnapshot}

```ts
export interface XRProviderStartResultSnapshot {
    status: 'started' | 'deferred' | 'skipped';
    label: string | null;
    metrics: XRProviderStartMetricsSnapshot;
    messages: string[];
    startCount: number;
    activeBackend: RenderBackendState;
}
```

关联类型：[`RenderBackendState`](/reference/render-types#renderbackendstate)、[`XRProviderStartMetricsSnapshot`](/reference/xr-types#xrproviderstartmetricssnapshot)。

## XRReferenceSpaceType {#xrreferencespacetype}

```ts
export type XRReferenceSpaceType = 'viewer' | 'local' | 'local-floor' | 'bounded-floor' | 'unbounded';
```

## XRRuntimeProvider {#xrruntimeprovider}

```ts
export interface XRRuntimeProvider {
    getNativeSession?(context: XRProviderSessionContext): NativeWebXRSession | null;
    requestSession?(context: XRProviderSessionContext): void | XRProviderStartResult | Promise<void | XRProviderStartResult>;
    resolveReferenceSpace?(context: XRProviderRuntimeBindingContext): void | Promise<void>;
    resolveInputSource?(context: XRProviderRuntimeBindingContext): void | Promise<void>;
    createHitTestSource?(context: XRProviderRuntimeBindingContext): void | Promise<void>;
    disposeRuntimeBinding?(context: XRProviderRuntimeBindingContext): void | Promise<void>;
    endSession?(context: XRProviderSessionContext): void | Promise<void>;
}
```

关联类型：[`NativeWebXRSession`](/reference/xr-web-xrruntime-provider#nativewebxrsession)、[`XRProviderRuntimeBindingContext`](/reference/xr-types#xrproviderruntimebindingcontext)、[`XRProviderSessionContext`](/reference/xr-types#xrprovidersessioncontext)、[`XRProviderStartResult`](/reference/xr-types#xrproviderstartresult)。

## XRSessionCapabilityBindingDefinition {#xrsessioncapabilitybindingdefinition}

```ts
export interface XRSessionCapabilityBindingDefinition {
    capabilityId: string;
    alias?: string | null;
    required?: boolean;
}
```

## XRSessionCapabilityBindingSnapshot {#xrsessioncapabilitybindingsnapshot}

```ts
export interface XRSessionCapabilityBindingSnapshot {
    capabilityId: string;
    capabilityLabel: string | null;
    capabilityKind: XRCapabilityKind | null;
    alias: string | null;
    required: boolean;
}
```

关联类型：[`XRCapabilityKind`](/reference/xr-types#xrcapabilitykind)。

## XRSessionDefinition {#xrsessiondefinition}

```ts
export interface XRSessionDefinition {
    id: string;
    label?: string | null;
    mode: XRSessionMode;
    capabilityBindings?: XRSessionCapabilityBindingDefinition[];
    runtimeBindings?: XRSessionRuntimeBindingDefinition[];
    provider?: XRRuntimeProvider | null;
    start(context: XRSessionStartContext): void | Promise<void>;
    stop?(context: XRSessionStopContext): void | Promise<void>;
}
```

关联类型：[`XRRuntimeProvider`](/reference/xr-types#xrruntimeprovider)、[`XRSessionCapabilityBindingDefinition`](/reference/xr-types#xrsessioncapabilitybindingdefinition)、[`XRSessionMode`](/reference/xr-types#xrsessionmode)、[`XRSessionRuntimeBindingDefinition`](/reference/xr-types#xrsessionruntimebindingdefinition)、[`XRSessionStartContext`](/reference/xr-types#xrsessionstartcontext)、[`XRSessionStopContext`](/reference/xr-types#xrsessionstopcontext)。

## XRSessionMode {#xrsessionmode}

```ts
export type XRSessionMode = 'inline' | 'immersive-vr' | 'immersive-ar';
```

## XRSessionRuntimeBindingDefinition {#xrsessionruntimebindingdefinition}

```ts
export interface XRSessionRuntimeBindingDefinition {
    id: string;
    kind: XRCapabilityKind;
    capabilityId?: string;
    capabilityAlias?: string | null;
    alias?: string | null;
    required?: boolean;
    referenceSpaceType?: XRReferenceSpaceType | null;
    handedness?: XRInputSourceHandedness | null;
    targetRayMode?: XRInputSourceTargetRayMode | null;
    profile?: string | null;
    entityTypes?: XRHitTestEntityType[];
    referenceSpaceBindingId?: string | null;
}
```

关联类型：[`XRCapabilityKind`](/reference/xr-types#xrcapabilitykind)、[`XRHitTestEntityType`](/reference/xr-types#xrhittestentitytype)、[`XRInputSourceHandedness`](/reference/xr-types#xrinputsourcehandedness)、[`XRInputSourceTargetRayMode`](/reference/xr-types#xrinputsourcetargetraymode)、[`XRReferenceSpaceType`](/reference/xr-types#xrreferencespacetype)。

## XRSessionRuntimeBindingSnapshot {#xrsessionruntimebindingsnapshot}

```ts
export interface XRSessionRuntimeBindingSnapshot {
    id: string;
    kind: XRCapabilityKind;
    capabilityId: string;
    capabilityLabel: string | null;
    capabilityKind: XRCapabilityKind | null;
    capabilityAlias: string | null;
    alias: string | null;
    required: boolean;
    referenceSpaceType: XRReferenceSpaceType | null;
    handedness: XRInputSourceHandedness | null;
    targetRayMode: XRInputSourceTargetRayMode | null;
    profile: string | null;
    entityTypes: XRHitTestEntityType[];
    referenceSpaceBindingId: string | null;
}
```

关联类型：[`XRCapabilityKind`](/reference/xr-types#xrcapabilitykind)、[`XRHitTestEntityType`](/reference/xr-types#xrhittestentitytype)、[`XRInputSourceHandedness`](/reference/xr-types#xrinputsourcehandedness)、[`XRInputSourceTargetRayMode`](/reference/xr-types#xrinputsourcetargetraymode)、[`XRReferenceSpaceType`](/reference/xr-types#xrreferencespacetype)。

## XRSessionSnapshot {#xrsessionsnapshot}

```ts
export interface XRSessionSnapshot {
    id: string;
    label: string | null;
    mode: XRSessionMode;
    status: XRSessionStatus;
    startCount: number;
    lastStartedAt: number | null;
    lastStoppedAt: number | null;
    lastDurationMs: number | null;
    lastErrorMessage: string | null;
    providerAttached: boolean;
    boundCapabilityCount: number;
    boundCapabilities: XRSessionCapabilityBindingSnapshot[];
    boundRuntimeBindingCount: number;
    boundRuntimeBindings: XRSessionRuntimeBindingSnapshot[];
    lastStartResult: XRProviderStartResultSnapshot | null;
}
```

关联类型：[`XRProviderStartResultSnapshot`](/reference/xr-types#xrproviderstartresultsnapshot)、[`XRSessionCapabilityBindingSnapshot`](/reference/xr-types#xrsessioncapabilitybindingsnapshot)、[`XRSessionMode`](/reference/xr-types#xrsessionmode)、[`XRSessionRuntimeBindingSnapshot`](/reference/xr-types#xrsessionruntimebindingsnapshot)、[`XRSessionStatus`](/reference/xr-types#xrsessionstatus)。

## XRSessionStartContext {#xrsessionstartcontext}

```ts
export interface XRSessionStartContext {
    activeBackend: RenderBackendState;
    mode: XRSessionMode;
    startCount: number;
    capabilityBindings: XRSessionCapabilityBindingSnapshot[];
    runtimeBindings: XRSessionRuntimeBindingSnapshot[];
}
```

关联类型：[`RenderBackendState`](/reference/render-types#renderbackendstate)、[`XRSessionCapabilityBindingSnapshot`](/reference/xr-types#xrsessioncapabilitybindingsnapshot)、[`XRSessionMode`](/reference/xr-types#xrsessionmode)、[`XRSessionRuntimeBindingSnapshot`](/reference/xr-types#xrsessionruntimebindingsnapshot)。

## XRSessionStatus {#xrsessionstatus}

```ts
export type XRSessionStatus = 'idle' | 'starting' | 'active' | 'failed';
```

## XRSessionStopContext {#xrsessionstopcontext}

```ts
export interface XRSessionStopContext {
    activeBackend: RenderBackendState;
    mode: XRSessionMode;
    startCount: number;
    capabilityBindings: XRSessionCapabilityBindingSnapshot[];
    runtimeBindings: XRSessionRuntimeBindingSnapshot[];
}
```

关联类型：[`RenderBackendState`](/reference/render-types#renderbackendstate)、[`XRSessionCapabilityBindingSnapshot`](/reference/xr-types#xrsessioncapabilitybindingsnapshot)、[`XRSessionMode`](/reference/xr-types#xrsessionmode)、[`XRSessionRuntimeBindingSnapshot`](/reference/xr-types#xrsessionruntimebindingsnapshot)。

## XRState {#xrstate}

```ts
export interface XRState {
    activeBackend: RenderBackendState;
    support: RenderFeatureSupportState;
    xrApiAvailable: boolean;
    xrSupported: boolean;
    registeredCapabilityCount: number;
    registeredSessionCount: number;
    activeSessionId: string | null;
    activeSessionMode: XRSessionMode | null;
    activeBindingCount: number;
    activeRuntimeBindingCount: number;
    capabilities: XRCapabilitySnapshot[];
    sessions: XRSessionSnapshot[];
}
```

关联类型：[`RenderBackendState`](/reference/render-types#renderbackendstate)、[`RenderFeatureSupportState`](/reference/render-types#renderfeaturesupportstate)、[`XRCapabilitySnapshot`](/reference/xr-types#xrcapabilitysnapshot)、[`XRSessionMode`](/reference/xr-types#xrsessionmode)、[`XRSessionSnapshot`](/reference/xr-types#xrsessionsnapshot)。

