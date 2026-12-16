---
outline: [2, 2]
---

# Compute · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/compute/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## ComputeProvider {#computeprovider}

```ts
export interface ComputeProvider {
    createResource?(context: ComputeProviderResourceContext): void | Promise<void>;
    destroyResource?(context: ComputeProviderResourceContext): void | Promise<void>;
    createRuntimeView?(context: ComputeProviderRuntimeViewContext): void | Promise<void>;
    disposeRuntimeView?(context: ComputeProviderRuntimeViewContext): void | Promise<void>;
    dispatchTask?(context: ComputeProviderDispatchContext): void | ComputeProviderDispatchResult | Promise<void | ComputeProviderDispatchResult>;
}
```

关联类型：[`ComputeProviderDispatchContext`](/reference/compute-types#computeproviderdispatchcontext)、[`ComputeProviderDispatchResult`](/reference/compute-types#computeproviderdispatchresult)、[`ComputeProviderResourceContext`](/reference/compute-types#computeproviderresourcecontext)、[`ComputeProviderRuntimeViewContext`](/reference/compute-types#computeproviderruntimeviewcontext)。

## ComputeProviderDispatchContext {#computeproviderdispatchcontext}

```ts
export interface ComputeProviderDispatchContext {
    backend: ComputeTaskBackend;
    taskId: string;
    attempt: number;
    dispatch: ComputeTaskDispatchSnapshot | null;
    dispatches: ComputeTaskDispatchSnapshot[];
    resourceBindings: ComputeTaskResourceBindingSnapshot[];
    runtimeBindings: ComputeTaskRuntimeBindingSnapshot[];
}
```

关联类型：[`ComputeTaskBackend`](/reference/compute-types#computetaskbackend)、[`ComputeTaskDispatchSnapshot`](/reference/compute-types#computetaskdispatchsnapshot)、[`ComputeTaskResourceBindingSnapshot`](/reference/compute-types#computetaskresourcebindingsnapshot)、[`ComputeTaskRuntimeBindingSnapshot`](/reference/compute-types#computetaskruntimebindingsnapshot)。

## ComputeProviderDispatchMetrics {#computeproviderdispatchmetrics}

```ts
export interface ComputeProviderDispatchMetrics {
    resourceCount?: number | null;
    runtimeBindingCount?: number | null;
    dispatchCount?: number | null;
    bindGroupCount?: number | null;
    createdPipelineCount?: number | null;
    reusedPipelineCount?: number | null;
    createdBindGroupLayoutCount?: number | null;
    reusedBindGroupLayoutCount?: number | null;
    createdBindGroupCount?: number | null;
    reusedBindGroupCount?: number | null;
    gpuErrorCount?: number | null;
    workgroupCount?: ComputeWorkgroupCount | null;
    submittedCommandBufferCount?: number | null;
    durationMs?: number | null;
}
```

关联类型：[`ComputeWorkgroupCount`](/reference/compute-types#computeworkgroupcount)。

## ComputeProviderDispatchMetricsSnapshot {#computeproviderdispatchmetricssnapshot}

```ts
export interface ComputeProviderDispatchMetricsSnapshot {
    resourceCount: number | null;
    runtimeBindingCount: number | null;
    dispatchCount: number | null;
    bindGroupCount: number | null;
    createdPipelineCount: number | null;
    reusedPipelineCount: number | null;
    createdBindGroupLayoutCount: number | null;
    reusedBindGroupLayoutCount: number | null;
    createdBindGroupCount: number | null;
    reusedBindGroupCount: number | null;
    gpuErrorCount: number | null;
    workgroupCount: ComputeWorkgroupCount | null;
    submittedCommandBufferCount: number | null;
    durationMs: number | null;
}
```

关联类型：[`ComputeWorkgroupCount`](/reference/compute-types#computeworkgroupcount)。

## ComputeProviderDispatchResult {#computeproviderdispatchresult}

```ts
export interface ComputeProviderDispatchResult {
    status?: 'completed' | 'deferred' | 'skipped' | null;
    label?: string | null;
    metrics?: ComputeProviderDispatchMetrics | null;
    messages?: string[] | null;
}
```

关联类型：[`ComputeProviderDispatchMetrics`](/reference/compute-types#computeproviderdispatchmetrics)。

## ComputeProviderDispatchResultSnapshot {#computeproviderdispatchresultsnapshot}

```ts
export interface ComputeProviderDispatchResultSnapshot {
    status: 'completed' | 'deferred' | 'skipped';
    label: string | null;
    metrics: ComputeProviderDispatchMetricsSnapshot;
    messages: string[];
    attempt: number;
    backend: ComputeTaskBackend;
}
```

关联类型：[`ComputeProviderDispatchMetricsSnapshot`](/reference/compute-types#computeproviderdispatchmetricssnapshot)、[`ComputeTaskBackend`](/reference/compute-types#computetaskbackend)。

## ComputeProviderResourceContext {#computeproviderresourcecontext}

```ts
export interface ComputeProviderResourceContext {
    backend: ComputeTaskBackend;
    taskId: string;
    attempt: number;
    resource: ComputeTaskResourceBindingSnapshot;
}
```

关联类型：[`ComputeTaskBackend`](/reference/compute-types#computetaskbackend)、[`ComputeTaskResourceBindingSnapshot`](/reference/compute-types#computetaskresourcebindingsnapshot)。

## ComputeProviderRuntimeViewContext {#computeproviderruntimeviewcontext}

```ts
export interface ComputeProviderRuntimeViewContext {
    backend: ComputeTaskBackend;
    taskId: string;
    attempt: number;
    resourceBindings: ComputeTaskResourceBindingSnapshot[];
    runtimeBindings: ComputeTaskRuntimeBindingSnapshot[];
    runtimeBinding: ComputeTaskRuntimeBindingSnapshot;
}
```

关联类型：[`ComputeTaskBackend`](/reference/compute-types#computetaskbackend)、[`ComputeTaskResourceBindingSnapshot`](/reference/compute-types#computetaskresourcebindingsnapshot)、[`ComputeTaskRuntimeBindingSnapshot`](/reference/compute-types#computetaskruntimebindingsnapshot)。

## ComputeResourceAccess {#computeresourceaccess}

```ts
export type ComputeResourceAccess = 'read' | 'write' | 'read-write';
```

## ComputeResourceBindingLifecycleContext {#computeresourcebindinglifecyclecontext}

```ts
export interface ComputeResourceBindingLifecycleContext {
    backend: ComputeTaskBackend;
    taskId: string;
    attempt: number;
    resourceId: string;
    access: ComputeResourceAccess;
    alias: string | null;
}
```

关联类型：[`ComputeResourceAccess`](/reference/compute-types#computeresourceaccess)、[`ComputeTaskBackend`](/reference/compute-types#computetaskbackend)。

## ComputeResourceDefinition {#computeresourcedefinition}

```ts
export interface ComputeResourceDefinition {
    id: string;
    label?: string | null;
    kind: ComputeResourceKind;
    size?: number | null;
    format?: string | null;
    bufferAlignment?: number | null;
    textureExtent?: ComputeTextureExtent | null;
    acquire?(context: ComputeResourceBindingLifecycleContext): void | Promise<void>;
    release?(context: ComputeResourceBindingLifecycleContext): void | Promise<void>;
}
```

关联类型：[`ComputeResourceBindingLifecycleContext`](/reference/compute-types#computeresourcebindinglifecyclecontext)、[`ComputeResourceKind`](/reference/compute-types#computeresourcekind)、[`ComputeTextureExtent`](/reference/compute-types#computetextureextent)。

## ComputeResourceKind {#computeresourcekind}

```ts
export type ComputeResourceKind = 'storage-buffer' | 'storage-texture';
```

## ComputeResourceSnapshot {#computeresourcesnapshot}

```ts
export interface ComputeResourceSnapshot {
    id: string;
    label: string | null;
    kind: ComputeResourceKind;
    size: number | null;
    format: string | null;
    bufferAlignment: number | null;
    textureExtent: ComputeTextureExtent | null;
    activeBindingCount: number;
    ownerTaskIds: string[];
    lastAcquiredAt: number | null;
    lastReleasedAt: number | null;
    lastErrorMessage: string | null;
}
```

关联类型：[`ComputeResourceKind`](/reference/compute-types#computeresourcekind)、[`ComputeTextureExtent`](/reference/compute-types#computetextureextent)。

## ComputeState {#computestate}

```ts
export interface ComputeState {
    activeBackend: RenderBackendState;
    computeSupported: boolean;
    registeredResourceCount: number;
    registeredTaskCount: number;
    runningTaskCount: number;
    activeBindingCount: number;
    activeRuntimeBindingCount: number;
    resources: ComputeResourceSnapshot[];
    tasks: ComputeTaskSnapshot[];
}
```

关联类型：[`ComputeResourceSnapshot`](/reference/compute-types#computeresourcesnapshot)、[`ComputeTaskSnapshot`](/reference/compute-types#computetasksnapshot)、[`RenderBackendState`](/reference/render-types#renderbackendstate)。

## ComputeTaskBackend {#computetaskbackend}

```ts
export type ComputeTaskBackend = 'webgpu';
```

## ComputeTaskDefinition {#computetaskdefinition}

```ts
export interface ComputeTaskDefinition {
    id: string;
    label?: string | null;
    backend?: ComputeTaskBackend;
    provider?: ComputeProvider | null;
    dispatch?: ComputeTaskDispatchDefinition | null;
    dispatches?: ComputeTaskDispatchDefinition[] | null;
    resourceBindings?: ComputeTaskResourceBindingDefinition[];
    runtimeBindings?: ComputeTaskRuntimeBindingDefinition[];
    coordinate?(context: ComputeTaskRuntimeBindingContext): void | Promise<void>;
    run(context: ComputeTaskRunContext): void | Promise<void>;
    decoordinate?(context: ComputeTaskRuntimeBindingContext): void | Promise<void>;
}
```

关联类型：[`ComputeProvider`](/reference/compute-types#computeprovider)、[`ComputeTaskBackend`](/reference/compute-types#computetaskbackend)、[`ComputeTaskDispatchDefinition`](/reference/compute-types#computetaskdispatchdefinition)、[`ComputeTaskResourceBindingDefinition`](/reference/compute-types#computetaskresourcebindingdefinition)、[`ComputeTaskRunContext`](/reference/compute-types#computetaskruncontext)、[`ComputeTaskRuntimeBindingContext`](/reference/compute-types#computetaskruntimebindingcontext)、[`ComputeTaskRuntimeBindingDefinition`](/reference/compute-types#computetaskruntimebindingdefinition)。

## ComputeTaskDispatchBindingDefinition {#computetaskdispatchbindingdefinition}

```ts
export interface ComputeTaskDispatchBindingDefinition {
    runtimeBindingId: string;
    group?: number | null;
    binding: number;
    visibility?: number | null;
}
```

## ComputeTaskDispatchBindingSnapshot {#computetaskdispatchbindingsnapshot}

```ts
export interface ComputeTaskDispatchBindingSnapshot {
    runtimeBindingId: string;
    group: number;
    binding: number;
    visibility: number | null;
}
```

## ComputeTaskDispatchDefinition {#computetaskdispatchdefinition}

```ts
export interface ComputeTaskDispatchDefinition {
    label?: string | null;
    shaderCode: string;
    entryPoint?: string | null;
    workgroups?: ComputeWorkgroupCount | null;
    bindings?: ComputeTaskDispatchBindingDefinition[] | null;
}
```

关联类型：[`ComputeTaskDispatchBindingDefinition`](/reference/compute-types#computetaskdispatchbindingdefinition)、[`ComputeWorkgroupCount`](/reference/compute-types#computeworkgroupcount)。

## ComputeTaskDispatchSnapshot {#computetaskdispatchsnapshot}

```ts
export interface ComputeTaskDispatchSnapshot {
    label: string | null;
    shaderCode: string;
    entryPoint: string;
    workgroups: ComputeWorkgroupCount;
    bindings: ComputeTaskDispatchBindingSnapshot[];
}
```

关联类型：[`ComputeTaskDispatchBindingSnapshot`](/reference/compute-types#computetaskdispatchbindingsnapshot)、[`ComputeWorkgroupCount`](/reference/compute-types#computeworkgroupcount)。

## ComputeTaskResourceBindingDefinition {#computetaskresourcebindingdefinition}

```ts
export interface ComputeTaskResourceBindingDefinition {
    resourceId: string;
    access?: ComputeResourceAccess;
    alias?: string | null;
}
```

关联类型：[`ComputeResourceAccess`](/reference/compute-types#computeresourceaccess)。

## ComputeTaskResourceBindingSnapshot {#computetaskresourcebindingsnapshot}

```ts
export interface ComputeTaskResourceBindingSnapshot {
    resourceId: string;
    resourceLabel: string | null;
    resourceKind: ComputeResourceKind | null;
    access: ComputeResourceAccess;
    alias: string | null;
    size: number | null;
    format: string | null;
    bufferAlignment: number | null;
    textureExtent: ComputeTextureExtent | null;
}
```

关联类型：[`ComputeResourceAccess`](/reference/compute-types#computeresourceaccess)、[`ComputeResourceKind`](/reference/compute-types#computeresourcekind)、[`ComputeTextureExtent`](/reference/compute-types#computetextureextent)。

## ComputeTaskRunContext {#computetaskruncontext}

```ts
export interface ComputeTaskRunContext {
    backend: ComputeTaskBackend;
    attempt: number;
    dispatch: ComputeTaskDispatchSnapshot | null;
    dispatches: ComputeTaskDispatchSnapshot[];
    resourceBindings: ComputeTaskResourceBindingSnapshot[];
    runtimeBindings: ComputeTaskRuntimeBindingSnapshot[];
}
```

关联类型：[`ComputeTaskBackend`](/reference/compute-types#computetaskbackend)、[`ComputeTaskDispatchSnapshot`](/reference/compute-types#computetaskdispatchsnapshot)、[`ComputeTaskResourceBindingSnapshot`](/reference/compute-types#computetaskresourcebindingsnapshot)、[`ComputeTaskRuntimeBindingSnapshot`](/reference/compute-types#computetaskruntimebindingsnapshot)。

## ComputeTaskRuntimeBindingContext {#computetaskruntimebindingcontext}

```ts
export interface ComputeTaskRuntimeBindingContext {
    backend: ComputeTaskBackend;
    attempt: number;
    runtimeBindings: ComputeTaskRuntimeBindingSnapshot[];
}
```

关联类型：[`ComputeTaskBackend`](/reference/compute-types#computetaskbackend)、[`ComputeTaskRuntimeBindingSnapshot`](/reference/compute-types#computetaskruntimebindingsnapshot)。

## ComputeTaskRuntimeBindingDefinition {#computetaskruntimebindingdefinition}

```ts
export interface ComputeTaskRuntimeBindingDefinition {
    id: string;
    kind: ComputeTaskRuntimeBindingKind;
    resourceId?: string;
    resourceAlias?: string | null;
    alias?: string | null;
    byteOffset?: number;
    byteLength?: number | null;
    origin?: [
        number,
        number,
        number
    ];
    size?: [
        number,
        number,
        number
    ];
}
```

关联类型：[`ComputeTaskRuntimeBindingKind`](/reference/compute-types#computetaskruntimebindingkind)。

## ComputeTaskRuntimeBindingKind {#computetaskruntimebindingkind}

```ts
export type ComputeTaskRuntimeBindingKind = 'buffer-range' | 'texture-region';
```

## ComputeTaskRuntimeBindingSnapshot {#computetaskruntimebindingsnapshot}

```ts
export interface ComputeTaskRuntimeBindingSnapshot {
    id: string;
    kind: ComputeTaskRuntimeBindingKind;
    resourceId: string;
    resourceLabel: string | null;
    resourceKind: ComputeResourceKind | null;
    access: ComputeResourceAccess;
    resourceAlias: string | null;
    alias: string | null;
    byteOffset: number | null;
    byteLength: number | null;
    origin: [
        number,
        number,
        number
    ] | null;
    size: [
        number,
        number,
        number
    ] | null;
    format: string | null;
    bufferAlignment: number | null;
    textureExtent: ComputeTextureExtent | null;
}
```

关联类型：[`ComputeResourceAccess`](/reference/compute-types#computeresourceaccess)、[`ComputeResourceKind`](/reference/compute-types#computeresourcekind)、[`ComputeTaskRuntimeBindingKind`](/reference/compute-types#computetaskruntimebindingkind)、[`ComputeTextureExtent`](/reference/compute-types#computetextureextent)。

## ComputeTaskSnapshot {#computetasksnapshot}

```ts
export interface ComputeTaskSnapshot {
    id: string;
    label: string | null;
    backend: ComputeTaskBackend;
    providerAttached: boolean;
    status: ComputeTaskStatus;
    runCount: number;
    lastStartedAt: number | null;
    lastCompletedAt: number | null;
    lastDurationMs: number | null;
    lastErrorMessage: string | null;
    dispatch: ComputeTaskDispatchSnapshot | null;
    dispatches: ComputeTaskDispatchSnapshot[];
    boundResourceCount: number;
    boundResources: ComputeTaskResourceBindingSnapshot[];
    boundRuntimeBindingCount: number;
    boundRuntimeBindings: ComputeTaskRuntimeBindingSnapshot[];
    lastDispatchResult: ComputeProviderDispatchResultSnapshot | null;
}
```

关联类型：[`ComputeProviderDispatchResultSnapshot`](/reference/compute-types#computeproviderdispatchresultsnapshot)、[`ComputeTaskBackend`](/reference/compute-types#computetaskbackend)、[`ComputeTaskDispatchSnapshot`](/reference/compute-types#computetaskdispatchsnapshot)、[`ComputeTaskResourceBindingSnapshot`](/reference/compute-types#computetaskresourcebindingsnapshot)、[`ComputeTaskRuntimeBindingSnapshot`](/reference/compute-types#computetaskruntimebindingsnapshot)、[`ComputeTaskStatus`](/reference/compute-types#computetaskstatus)。

## ComputeTaskStatus {#computetaskstatus}

```ts
export type ComputeTaskStatus = 'idle' | 'running' | 'completed' | 'failed';
```

## ComputeTextureExtent {#computetextureextent}

```ts
export type ComputeTextureExtent = [
    number,
    number,
    number
];
```

## ComputeWorkgroupCount {#computeworkgroupcount}

```ts
export type ComputeWorkgroupCount = [
    number,
    number,
    number
];
```

