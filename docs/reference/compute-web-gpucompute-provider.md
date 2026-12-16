---
outline: [2, 2]
---

# Compute · WebGPUComputeProvider.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/compute/WebGPUComputeProvider.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## createWebGPUComputeProvider {#createwebgpucomputeprovider}

```ts
export declare function createWebGPUComputeProvider(options: WebGPUComputeProviderOptions): ComputeProvider;
```

关联类型：[`ComputeProvider`](/reference/compute-types#computeprovider)、[`WebGPUComputeProviderOptions`](/reference/compute-web-gpucompute-provider#webgpucomputeprovideroptions)。

## WebGPUComputeBindGroup {#webgpucomputebindgroup}

```ts
export interface WebGPUComputeBindGroup {
}
```

## WebGPUComputeBindGroupDescriptor {#webgpucomputebindgroupdescriptor}

```ts
export interface WebGPUComputeBindGroupDescriptor {
    label?: string;
    layout: WebGPUComputeBindGroupLayout;
    entries: WebGPUComputeBindGroupEntry[];
}
```

关联类型：[`WebGPUComputeBindGroupEntry`](/reference/compute-web-gpucompute-provider#webgpucomputebindgroupentry)、[`WebGPUComputeBindGroupLayout`](/reference/compute-web-gpucompute-provider#webgpucomputebindgrouplayout)。

## WebGPUComputeBindGroupEntry {#webgpucomputebindgroupentry}

```ts
export interface WebGPUComputeBindGroupEntry {
    binding: number;
    resource: WebGPUComputeBindingResource;
}
```

关联类型：[`WebGPUComputeBindingResource`](/reference/compute-web-gpucompute-provider#webgpucomputebindingresource)。

## WebGPUComputeBindGroupLayout {#webgpucomputebindgrouplayout}

```ts
export interface WebGPUComputeBindGroupLayout {
}
```

## WebGPUComputeBindGroupLayoutDescriptor {#webgpucomputebindgrouplayoutdescriptor}

```ts
export interface WebGPUComputeBindGroupLayoutDescriptor {
    label?: string;
    entries: WebGPUComputeBindGroupLayoutEntry[];
}
```

关联类型：[`WebGPUComputeBindGroupLayoutEntry`](/reference/compute-web-gpucompute-provider#webgpucomputebindgrouplayoutentry)。

## WebGPUComputeBindGroupLayoutEntry {#webgpucomputebindgrouplayoutentry}

```ts
export interface WebGPUComputeBindGroupLayoutEntry {
    binding: number;
    visibility: number;
    buffer?: {
        type: 'storage' | 'read-only-storage';
    };
    storageTexture?: {
        access: 'read-only' | 'write-only' | 'read-write';
        format: string;
    };
}
```

## WebGPUComputeBindGroupRuntime {#webgpucomputebindgroupruntime}

```ts
export interface WebGPUComputeBindGroupRuntime {
    group: number;
    layout: WebGPUComputeBindGroupLayout;
    bindGroup: WebGPUComputeBindGroup;
}
```

关联类型：[`WebGPUComputeBindGroup`](/reference/compute-web-gpucompute-provider#webgpucomputebindgroup)、[`WebGPUComputeBindGroupLayout`](/reference/compute-web-gpucompute-provider#webgpucomputebindgrouplayout)。

## WebGPUComputeBindingResource {#webgpucomputebindingresource}

```ts
export type WebGPUComputeBindingResource = WebGPUComputeBufferBinding | WebGPUComputeTexture | WebGPUComputeTextureView;
```

关联类型：[`WebGPUComputeBufferBinding`](/reference/compute-web-gpucompute-provider#webgpucomputebufferbinding)、[`WebGPUComputeTexture`](/reference/compute-web-gpucompute-provider#webgpucomputetexture)、[`WebGPUComputeTextureView`](/reference/compute-web-gpucompute-provider#webgpucomputetextureview)。

## WebGPUComputeBuffer {#webgpucomputebuffer}

```ts
export interface WebGPUComputeBuffer {
    destroy?(): void;
}
```

## WebGPUComputeBufferBinding {#webgpucomputebufferbinding}

```ts
export interface WebGPUComputeBufferBinding {
    buffer: WebGPUComputeBuffer;
    offset?: number;
    size?: number;
}
```

关联类型：[`WebGPUComputeBuffer`](/reference/compute-web-gpucompute-provider#webgpucomputebuffer)。

## WebGPUComputeBufferDescriptor {#webgpucomputebufferdescriptor}

```ts
export interface WebGPUComputeBufferDescriptor {
    label?: string;
    size: number;
    usage: number;
}
```

## WebGPUComputeCommandBuffer {#webgpucomputecommandbuffer}

```ts
export interface WebGPUComputeCommandBuffer {
}
```

## WebGPUComputeCommandEncoder {#webgpucomputecommandencoder}

```ts
export interface WebGPUComputeCommandEncoder {
    beginComputePass(descriptor?: WebGPUComputePassDescriptor): WebGPUComputePassEncoder;
    finish(): WebGPUComputeCommandBuffer;
}
```

关联类型：[`WebGPUComputeCommandBuffer`](/reference/compute-web-gpucompute-provider#webgpucomputecommandbuffer)、[`WebGPUComputePassDescriptor`](/reference/compute-web-gpucompute-provider#webgpucomputepassdescriptor)、[`WebGPUComputePassEncoder`](/reference/compute-web-gpucompute-provider#webgpucomputepassencoder)。

## WebGPUComputeCommandEncoderDescriptor {#webgpucomputecommandencoderdescriptor}

```ts
export interface WebGPUComputeCommandEncoderDescriptor {
    label?: string;
}
```

## WebGPUComputeErrorScopeFilter {#webgpucomputeerrorscopefilter}

```ts
export type WebGPUComputeErrorScopeFilter = 'validation' | 'out-of-memory' | 'internal';
```

## WebGPUComputeGPUError {#webgpucomputegpuerror}

```ts
export interface WebGPUComputeGPUError {
    message?: string;
}
```

## WebGPUComputePassDescriptor {#webgpucomputepassdescriptor}

```ts
export interface WebGPUComputePassDescriptor {
    label?: string;
}
```

## WebGPUComputePassEncoder {#webgpucomputepassencoder}

```ts
export interface WebGPUComputePassEncoder {
    setPipeline(pipeline: WebGPUComputePipeline): void;
    setBindGroup(index: number, bindGroup: WebGPUComputeBindGroup): void;
    dispatchWorkgroups(x: number, y?: number, z?: number): void;
    end(): void;
}
```

关联类型：[`WebGPUComputeBindGroup`](/reference/compute-web-gpucompute-provider#webgpucomputebindgroup)、[`WebGPUComputePipeline`](/reference/compute-web-gpucompute-provider#webgpucomputepipeline)。

## WebGPUComputePipeline {#webgpucomputepipeline}

```ts
export interface WebGPUComputePipeline {
}
```

## WebGPUComputePipelineDescriptor {#webgpucomputepipelinedescriptor}

```ts
export interface WebGPUComputePipelineDescriptor {
    label?: string;
    layout?: WebGPUComputePipelineLayout | 'auto';
    compute: {
        module: WebGPUComputeShaderModule;
        entryPoint: string;
    };
}
```

关联类型：[`WebGPUComputePipelineLayout`](/reference/compute-web-gpucompute-provider#webgpucomputepipelinelayout)、[`WebGPUComputeShaderModule`](/reference/compute-web-gpucompute-provider#webgpucomputeshadermodule)。

## WebGPUComputePipelineLayout {#webgpucomputepipelinelayout}

```ts
export interface WebGPUComputePipelineLayout {
}
```

## WebGPUComputePipelineLayoutDescriptor {#webgpucomputepipelinelayoutdescriptor}

```ts
export interface WebGPUComputePipelineLayoutDescriptor {
    label?: string;
    bindGroupLayouts: WebGPUComputeBindGroupLayout[];
}
```

关联类型：[`WebGPUComputeBindGroupLayout`](/reference/compute-web-gpucompute-provider#webgpucomputebindgrouplayout)。

## WebGPUComputeProviderDevice {#webgpucomputeproviderdevice}

```ts
export interface WebGPUComputeProviderDevice {
    readonly limits?: {
        readonly maxComputeWorkgroupsPerDimension: number;
    };
    createBuffer(descriptor: WebGPUComputeBufferDescriptor): WebGPUComputeBuffer;
    createTexture(descriptor: WebGPUComputeTextureDescriptor): WebGPUComputeTexture;
    createShaderModule?(descriptor: WebGPUComputeShaderModuleDescriptor): WebGPUComputeShaderModule;
    createPipelineLayout?(descriptor: WebGPUComputePipelineLayoutDescriptor): WebGPUComputePipelineLayout;
    createComputePipeline?(descriptor: WebGPUComputePipelineDescriptor): WebGPUComputePipeline;
    createBindGroupLayout?(descriptor: WebGPUComputeBindGroupLayoutDescriptor): WebGPUComputeBindGroupLayout;
    createBindGroup?(descriptor: WebGPUComputeBindGroupDescriptor): WebGPUComputeBindGroup;
    createCommandEncoder?(descriptor?: WebGPUComputeCommandEncoderDescriptor): WebGPUComputeCommandEncoder;
    pushErrorScope?(filter: WebGPUComputeErrorScopeFilter): void;
    popErrorScope?(): Promise<WebGPUComputeGPUError | null>;
    queue?: WebGPUComputeQueue;
}
```

关联类型：[`WebGPUComputeBindGroup`](/reference/compute-web-gpucompute-provider#webgpucomputebindgroup)、[`WebGPUComputeBindGroupDescriptor`](/reference/compute-web-gpucompute-provider#webgpucomputebindgroupdescriptor)、[`WebGPUComputeBindGroupLayout`](/reference/compute-web-gpucompute-provider#webgpucomputebindgrouplayout)、[`WebGPUComputeBindGroupLayoutDescriptor`](/reference/compute-web-gpucompute-provider#webgpucomputebindgrouplayoutdescriptor)、[`WebGPUComputeBuffer`](/reference/compute-web-gpucompute-provider#webgpucomputebuffer)、[`WebGPUComputeBufferDescriptor`](/reference/compute-web-gpucompute-provider#webgpucomputebufferdescriptor)、[`WebGPUComputeCommandEncoder`](/reference/compute-web-gpucompute-provider#webgpucomputecommandencoder)、[`WebGPUComputeCommandEncoderDescriptor`](/reference/compute-web-gpucompute-provider#webgpucomputecommandencoderdescriptor)、[`WebGPUComputeErrorScopeFilter`](/reference/compute-web-gpucompute-provider#webgpucomputeerrorscopefilter)、[`WebGPUComputeGPUError`](/reference/compute-web-gpucompute-provider#webgpucomputegpuerror)、[`WebGPUComputePipeline`](/reference/compute-web-gpucompute-provider#webgpucomputepipeline)、[`WebGPUComputePipelineDescriptor`](/reference/compute-web-gpucompute-provider#webgpucomputepipelinedescriptor)、[`WebGPUComputePipelineLayout`](/reference/compute-web-gpucompute-provider#webgpucomputepipelinelayout)、[`WebGPUComputePipelineLayoutDescriptor`](/reference/compute-web-gpucompute-provider#webgpucomputepipelinelayoutdescriptor)、[`WebGPUComputeQueue`](/reference/compute-web-gpucompute-provider#webgpucomputequeue)、[`WebGPUComputeShaderModule`](/reference/compute-web-gpucompute-provider#webgpucomputeshadermodule)、[`WebGPUComputeShaderModuleDescriptor`](/reference/compute-web-gpucompute-provider#webgpucomputeshadermoduledescriptor)、[`WebGPUComputeTexture`](/reference/compute-web-gpucompute-provider#webgpucomputetexture)、[`WebGPUComputeTextureDescriptor`](/reference/compute-web-gpucompute-provider#webgpucomputetexturedescriptor)。

## WebGPUComputeProviderDispatchPipelineRuntime {#webgpucomputeproviderdispatchpipelineruntime}

```ts
export interface WebGPUComputeProviderDispatchPipelineRuntime {
    shaderModule: WebGPUComputeShaderModule | null;
    pipelineLayout: WebGPUComputePipelineLayout | null;
    pipeline: WebGPUComputePipeline | null;
    bindGroupLayout: WebGPUComputeBindGroupLayout | null;
    bindGroup: WebGPUComputeBindGroup | null;
    bindGroups: WebGPUComputeBindGroupRuntime[];
    pipelineReused: boolean;
    bindGroupLayoutReuseCount: number;
    bindGroupReuseCount: number;
}
```

关联类型：[`WebGPUComputeBindGroup`](/reference/compute-web-gpucompute-provider#webgpucomputebindgroup)、[`WebGPUComputeBindGroupLayout`](/reference/compute-web-gpucompute-provider#webgpucomputebindgrouplayout)、[`WebGPUComputeBindGroupRuntime`](/reference/compute-web-gpucompute-provider#webgpucomputebindgroupruntime)、[`WebGPUComputePipeline`](/reference/compute-web-gpucompute-provider#webgpucomputepipeline)、[`WebGPUComputePipelineLayout`](/reference/compute-web-gpucompute-provider#webgpucomputepipelinelayout)、[`WebGPUComputeShaderModule`](/reference/compute-web-gpucompute-provider#webgpucomputeshadermodule)。

## WebGPUComputeProviderDispatchRuntimeContext {#webgpucomputeproviderdispatchruntimecontext}

```ts
export interface WebGPUComputeProviderDispatchRuntimeContext {
    resources: WebGPUComputeProviderResourceRuntime[];
    runtimeViews: WebGPUComputeProviderRuntimeView[];
    dispatch: ComputeTaskDispatchSnapshot | null;
    dispatches: ComputeTaskDispatchSnapshot[];
    shaderModule: WebGPUComputeShaderModule | null;
    pipelineLayout: WebGPUComputePipelineLayout | null;
    pipeline: WebGPUComputePipeline | null;
    bindGroupLayout: WebGPUComputeBindGroupLayout | null;
    bindGroup: WebGPUComputeBindGroup | null;
    bindGroups: WebGPUComputeBindGroupRuntime[];
    dispatchRuntimes: WebGPUComputeProviderDispatchPipelineRuntime[];
    commandEncoder: WebGPUComputeCommandEncoder | null;
    computePass: WebGPUComputePassEncoder | null;
    commandBuffer: WebGPUComputeCommandBuffer | null;
    commandBuffers: WebGPUComputeCommandBuffer[];
    submittedWorkDone: Promise<void> | null;
    gpuErrorScope: Promise<WebGPUComputeGPUError | null> | null;
    gpuErrors: WebGPUComputeGPUError[];
    metrics: WebGPUComputeProviderRuntimeMetrics;
}
```

关联类型：[`ComputeTaskDispatchSnapshot`](/reference/compute-types#computetaskdispatchsnapshot)、[`WebGPUComputeBindGroup`](/reference/compute-web-gpucompute-provider#webgpucomputebindgroup)、[`WebGPUComputeBindGroupLayout`](/reference/compute-web-gpucompute-provider#webgpucomputebindgrouplayout)、[`WebGPUComputeBindGroupRuntime`](/reference/compute-web-gpucompute-provider#webgpucomputebindgroupruntime)、[`WebGPUComputeCommandBuffer`](/reference/compute-web-gpucompute-provider#webgpucomputecommandbuffer)、[`WebGPUComputeCommandEncoder`](/reference/compute-web-gpucompute-provider#webgpucomputecommandencoder)、[`WebGPUComputeGPUError`](/reference/compute-web-gpucompute-provider#webgpucomputegpuerror)、[`WebGPUComputePassEncoder`](/reference/compute-web-gpucompute-provider#webgpucomputepassencoder)、[`WebGPUComputePipeline`](/reference/compute-web-gpucompute-provider#webgpucomputepipeline)、[`WebGPUComputePipelineLayout`](/reference/compute-web-gpucompute-provider#webgpucomputepipelinelayout)、[`WebGPUComputeProviderDispatchPipelineRuntime`](/reference/compute-web-gpucompute-provider#webgpucomputeproviderdispatchpipelineruntime)、[`WebGPUComputeProviderResourceRuntime`](/reference/compute-web-gpucompute-provider#webgpucomputeproviderresourceruntime)、[`WebGPUComputeProviderRuntimeMetrics`](/reference/compute-web-gpucompute-provider#webgpucomputeproviderruntimemetrics)、[`WebGPUComputeProviderRuntimeView`](/reference/compute-web-gpucompute-provider#webgpucomputeproviderruntimeview)、[`WebGPUComputeShaderModule`](/reference/compute-web-gpucompute-provider#webgpucomputeshadermodule)。

## WebGPUComputeProviderOptions {#webgpucomputeprovideroptions}

```ts
export interface WebGPUComputeProviderOptions {
    device: WebGPUComputeProviderDevice | NativeWebGPUDevice | (() => WebGPUComputeProviderDevice | NativeWebGPUDevice | null);
    autoDispatch?: boolean;
    awaitSubmittedWorkDone?: boolean;
    reusePipelines?: boolean;
    reuseBindGroupLayouts?: boolean;
    reuseBindGroups?: boolean;
    errorScope?: WebGPUComputeErrorScopeFilter | null;
    awaitErrorScope?: boolean;
    storageBufferUsage?: number;
    storageTextureUsage?: number;
    dispatch?(context: ComputeProviderDispatchContext, runtime: WebGPUComputeProviderDispatchRuntimeContext): void | ComputeProviderDispatchResult | Promise<void | ComputeProviderDispatchResult>;
}
```

关联类型：[`ComputeProviderDispatchContext`](/reference/compute-types#computeproviderdispatchcontext)、[`ComputeProviderDispatchResult`](/reference/compute-types#computeproviderdispatchresult)、[`NativeWebGPUDevice`](/reference/render-native-types#nativewebgpudevice)、[`WebGPUComputeErrorScopeFilter`](/reference/compute-web-gpucompute-provider#webgpucomputeerrorscopefilter)、[`WebGPUComputeProviderDevice`](/reference/compute-web-gpucompute-provider#webgpucomputeproviderdevice)、[`WebGPUComputeProviderDispatchRuntimeContext`](/reference/compute-web-gpucompute-provider#webgpucomputeproviderdispatchruntimecontext)。

## WebGPUComputeProviderResourceRuntime {#webgpucomputeproviderresourceruntime}

```ts
export interface WebGPUComputeProviderResourceRuntime {
    resource: ComputeTaskResourceBindingSnapshot;
    handle: WebGPUComputeBuffer | WebGPUComputeTexture;
}
```

关联类型：[`ComputeTaskResourceBindingSnapshot`](/reference/compute-types#computetaskresourcebindingsnapshot)、[`WebGPUComputeBuffer`](/reference/compute-web-gpucompute-provider#webgpucomputebuffer)、[`WebGPUComputeTexture`](/reference/compute-web-gpucompute-provider#webgpucomputetexture)。

## WebGPUComputeProviderRuntimeMetrics {#webgpucomputeproviderruntimemetrics}

```ts
export interface WebGPUComputeProviderRuntimeMetrics {
    createdPipelineCount: number;
    reusedPipelineCount: number;
    createdBindGroupLayoutCount: number;
    reusedBindGroupLayoutCount: number;
    createdBindGroupCount: number;
    reusedBindGroupCount: number;
    gpuErrorCount: number;
}
```

## WebGPUComputeProviderRuntimeView {#webgpucomputeproviderruntimeview}

```ts
export interface WebGPUComputeProviderRuntimeView {
    runtimeBinding: ComputeTaskRuntimeBindingSnapshot;
    resource: WebGPUComputeProviderResourceRuntime;
    textureView: WebGPUComputeTextureView | null;
}
```

关联类型：[`ComputeTaskRuntimeBindingSnapshot`](/reference/compute-types#computetaskruntimebindingsnapshot)、[`WebGPUComputeProviderResourceRuntime`](/reference/compute-web-gpucompute-provider#webgpucomputeproviderresourceruntime)、[`WebGPUComputeTextureView`](/reference/compute-web-gpucompute-provider#webgpucomputetextureview)。

## WebGPUComputeQueue {#webgpucomputequeue}

```ts
export interface WebGPUComputeQueue {
    submit(commandBuffers: WebGPUComputeCommandBuffer[]): void;
    onSubmittedWorkDone?(): Promise<void>;
}
```

关联类型：[`WebGPUComputeCommandBuffer`](/reference/compute-web-gpucompute-provider#webgpucomputecommandbuffer)。

## WebGPUComputeShaderModule {#webgpucomputeshadermodule}

```ts
export interface WebGPUComputeShaderModule {
}
```

## WebGPUComputeShaderModuleDescriptor {#webgpucomputeshadermoduledescriptor}

```ts
export interface WebGPUComputeShaderModuleDescriptor {
    label?: string;
    code: string;
}
```

## WebGPUComputeTexture {#webgpucomputetexture}

```ts
export interface WebGPUComputeTexture {
    createView?(descriptor?: WebGPUComputeTextureViewDescriptor): WebGPUComputeTextureView;
    destroy?(): void;
}
```

关联类型：[`WebGPUComputeTextureView`](/reference/compute-web-gpucompute-provider#webgpucomputetextureview)、[`WebGPUComputeTextureViewDescriptor`](/reference/compute-web-gpucompute-provider#webgpucomputetextureviewdescriptor)。

## WebGPUComputeTextureDescriptor {#webgpucomputetexturedescriptor}

```ts
export interface WebGPUComputeTextureDescriptor {
    label?: string;
    size: ComputeTextureExtent;
    format: string;
    usage: number;
}
```

关联类型：[`ComputeTextureExtent`](/reference/compute-types#computetextureextent)。

## WebGPUComputeTextureView {#webgpucomputetextureview}

```ts
export interface WebGPUComputeTextureView {
}
```

## WebGPUComputeTextureViewDescriptor {#webgpucomputetextureviewdescriptor}

```ts
export interface WebGPUComputeTextureViewDescriptor {
    label?: string;
    format?: string;
    dimension?: '1d' | '2d' | '2d-array' | '3d';
    baseMipLevel?: number;
    mipLevelCount?: number;
    baseArrayLayer?: number;
    arrayLayerCount?: number;
}
```

