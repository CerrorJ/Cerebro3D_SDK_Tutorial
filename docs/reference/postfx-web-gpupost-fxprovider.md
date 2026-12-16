---
outline: [2, 2]
---

# WebGPU PostFX · WebGPUPostFXProvider.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/postfx/WebGPUPostFXProvider.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## createWebGPUPostFXProvider {#createwebgpupostfxprovider}

```ts
export declare function createWebGPUPostFXProvider(options: WebGPUPostFXProviderOptions): WebGPUPostFXProviderContract;
```

关联类型：[`WebGPUPostFXProviderOptions`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxprovideroptions)。

## WebGPUPostFXBlendComponent {#webgpupostfxblendcomponent}

```ts
export interface WebGPUPostFXBlendComponent {
    operation: 'add';
    srcFactor: 'one' | 'src-alpha';
    dstFactor: 'zero' | 'one' | 'one-minus-src-alpha';
}
```

## WebGPUPostFXBlendState {#webgpupostfxblendstate}

```ts
export interface WebGPUPostFXBlendState {
    color: WebGPUPostFXBlendComponent;
    alpha: WebGPUPostFXBlendComponent;
}
```

关联类型：[`WebGPUPostFXBlendComponent`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxblendcomponent)。

## WebGPUPostFXColorTargetState {#webgpupostfxcolortargetstate}

```ts
export interface WebGPUPostFXColorTargetState {
    format: string;
    blend?: WebGPUPostFXBlendState;
}
```

关联类型：[`WebGPUPostFXBlendState`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxblendstate)。

## WebGPUPostFXCommandBuffer {#webgpupostfxcommandbuffer}

```ts
export interface WebGPUPostFXCommandBuffer {
}
```

## WebGPUPostFXCommandEncoder {#webgpupostfxcommandencoder}

```ts
export interface WebGPUPostFXCommandEncoder {
    beginComputePass?(descriptor?: WebGPUPostFXComputePassDescriptor): WebGPUPostFXComputePassEncoder;
    beginRenderPass(descriptor: WebGPUPostFXRenderPassDescriptor): WebGPUPostFXRenderPassEncoder;
    finish(): WebGPUPostFXCommandBuffer;
}
```

关联类型：[`WebGPUPostFXCommandBuffer`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxcommandbuffer)、[`WebGPUPostFXComputePassDescriptor`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxcomputepassdescriptor)、[`WebGPUPostFXComputePassEncoder`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxcomputepassencoder)、[`WebGPUPostFXRenderPassDescriptor`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxrenderpassdescriptor)、[`WebGPUPostFXRenderPassEncoder`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxrenderpassencoder)。

## WebGPUPostFXCommandEncoderDescriptor {#webgpupostfxcommandencoderdescriptor}

```ts
export interface WebGPUPostFXCommandEncoderDescriptor {
    label?: string;
}
```

## WebGPUPostFXComputePassDescriptor {#webgpupostfxcomputepassdescriptor}

```ts
export interface WebGPUPostFXComputePassDescriptor {
    label?: string;
}
```

## WebGPUPostFXComputePassEncoder {#webgpupostfxcomputepassencoder}

```ts
export interface WebGPUPostFXComputePassEncoder {
    setPipeline(pipeline: WebGPUPostFXComputePipeline): void;
    dispatchWorkgroups(x: number, y?: number, z?: number): void;
    end(): void;
}
```

关联类型：[`WebGPUPostFXComputePipeline`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxcomputepipeline)。

## WebGPUPostFXComputePipeline {#webgpupostfxcomputepipeline}

```ts
export interface WebGPUPostFXComputePipeline {
}
```

## WebGPUPostFXComputePipelineDescriptor {#webgpupostfxcomputepipelinedescriptor}

```ts
export interface WebGPUPostFXComputePipelineDescriptor {
    label?: string;
    layout?: 'auto';
    compute: {
        module: WebGPUPostFXShaderModule;
        entryPoint: string;
    };
}
```

关联类型：[`WebGPUPostFXShaderModule`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxshadermodule)。

## WebGPUPostFXDepthStencilState {#webgpupostfxdepthstencilstate}

```ts
export interface WebGPUPostFXDepthStencilState {
    format: string;
    depthWriteEnabled: boolean;
    depthCompare: 'always';
}
```

## WebGPUPostFXErrorScopeFilter {#webgpupostfxerrorscopefilter}

```ts
export type WebGPUPostFXErrorScopeFilter = 'validation' | 'out-of-memory' | 'internal';
```

## WebGPUPostFXGPUError {#webgpupostfxgpuerror}

```ts
export interface WebGPUPostFXGPUError {
    message?: string;
}
```

## WebGPUPostFXProviderDevice {#webgpupostfxproviderdevice}

```ts
export interface WebGPUPostFXProviderDevice {
    createShaderModule?(descriptor: WebGPUPostFXShaderModuleDescriptor): WebGPUPostFXShaderModule;
    createComputePipeline?(descriptor: WebGPUPostFXComputePipelineDescriptor): WebGPUPostFXComputePipeline;
    createRenderPipeline?(descriptor: WebGPUPostFXRenderPipelineDescriptor): WebGPUPostFXRenderPipeline;
    createCommandEncoder?(descriptor?: WebGPUPostFXCommandEncoderDescriptor): WebGPUPostFXCommandEncoder;
    pushErrorScope?(filter: WebGPUPostFXErrorScopeFilter): void;
    popErrorScope?(): Promise<WebGPUPostFXGPUError | null>;
    queue?: WebGPUPostFXQueue;
}
```

关联类型：[`WebGPUPostFXCommandEncoder`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxcommandencoder)、[`WebGPUPostFXCommandEncoderDescriptor`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxcommandencoderdescriptor)、[`WebGPUPostFXComputePipeline`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxcomputepipeline)、[`WebGPUPostFXComputePipelineDescriptor`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxcomputepipelinedescriptor)、[`WebGPUPostFXErrorScopeFilter`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxerrorscopefilter)、[`WebGPUPostFXGPUError`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxgpuerror)、[`WebGPUPostFXQueue`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxqueue)、[`WebGPUPostFXRenderPipeline`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxrenderpipeline)、[`WebGPUPostFXRenderPipelineDescriptor`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxrenderpipelinedescriptor)、[`WebGPUPostFXShaderModule`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxshadermodule)、[`WebGPUPostFXShaderModuleDescriptor`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxshadermoduledescriptor)。

## WebGPUPostFXProviderEffectRuntime {#webgpupostfxprovidereffectruntime}

```ts
export interface WebGPUPostFXProviderEffectRuntime {
    pipelines: WebGPUPostFXProviderPipelineRuntime[];
}
```

关联类型：[`WebGPUPostFXProviderPipelineRuntime`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxproviderpipelineruntime)。

## WebGPUPostFXProviderOptions {#webgpupostfxprovideroptions}

```ts
export interface WebGPUPostFXProviderOptions {
    device: WebGPUPostFXProviderDevice | NativeWebGPUDevice | (() => WebGPUPostFXProviderDevice | NativeWebGPUDevice | null);
    defaultColorFormat?: string;
    autoDispatch?: boolean;
    autoRender?: boolean;
    reusePipelines?: boolean;
    awaitSubmittedWorkDone?: boolean;
    errorScope?: WebGPUPostFXErrorScopeFilter | null;
    awaitErrorScope?: boolean;
    renderVertexCount?: number;
    renderInstanceCount?: number;
    vertexShaderCode?: string;
    vertexEntryPoint?: string;
    renderPassDescriptor?(context: WebGPUPostFXProviderPipelineContext, runtime: WebGPUPostFXProviderPipelineRuntime): WebGPUPostFXRenderPassDescriptor;
    createPipeline?(context: WebGPUPostFXProviderPipelineContext, runtime: WebGPUPostFXProviderPipelineRuntime): void | Promise<void>;
    acquirePipeline?(context: WebGPUPostFXProviderPipelineContext, runtime: WebGPUPostFXProviderPipelineRuntime): void | Promise<void>;
    applyEffect?(context: WebGPUPostFXProviderEffectContext, runtime: WebGPUPostFXProviderEffectRuntime): void | WebGPUPostFXProviderApplyResult | Promise<void | WebGPUPostFXProviderApplyResult>;
    releasePipeline?(context: WebGPUPostFXProviderPipelineContext, runtime: WebGPUPostFXProviderPipelineRuntime): void | Promise<void>;
    disposePipeline?(context: WebGPUPostFXProviderPipelineContext, runtime: WebGPUPostFXProviderPipelineRuntime): void | Promise<void>;
}
```

关联类型：[`NativeWebGPUDevice`](/reference/render-native-types#nativewebgpudevice)、[`WebGPUPostFXErrorScopeFilter`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxerrorscopefilter)、[`WebGPUPostFXProviderApplyResult`](/reference/postfx-types#webgpupostfxproviderapplyresult)、[`WebGPUPostFXProviderDevice`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxproviderdevice)、[`WebGPUPostFXProviderEffectContext`](/reference/postfx-types#webgpupostfxprovidereffectcontext)、[`WebGPUPostFXProviderEffectRuntime`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxprovidereffectruntime)、[`WebGPUPostFXProviderPipelineContext`](/reference/postfx-types#webgpupostfxproviderpipelinecontext)、[`WebGPUPostFXProviderPipelineRuntime`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxproviderpipelineruntime)、[`WebGPUPostFXRenderPassDescriptor`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxrenderpassdescriptor)。

## WebGPUPostFXProviderPipelineRuntime {#webgpupostfxproviderpipelineruntime}

```ts
export interface WebGPUPostFXProviderPipelineRuntime {
    pipeline: WebGPUPostFXEffectPipelineBindingSnapshot;
    shaderModule: WebGPUPostFXShaderModule | null;
    computePipeline: WebGPUPostFXComputePipeline | null;
    renderPipeline: WebGPUPostFXRenderPipeline | null;
    createdPipeline: boolean;
    reusedPipeline: boolean;
    commandEncoder: WebGPUPostFXCommandEncoder | null;
    computePass: WebGPUPostFXComputePassEncoder | null;
    renderPass: WebGPUPostFXRenderPassEncoder | null;
    commandBuffer: WebGPUPostFXCommandBuffer | null;
    submittedWorkDone: Promise<void> | null;
    gpuErrorScope: Promise<WebGPUPostFXGPUError | null> | null;
    gpuError: WebGPUPostFXGPUError | null;
    acquired: boolean;
}
```

关联类型：[`WebGPUPostFXCommandBuffer`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxcommandbuffer)、[`WebGPUPostFXCommandEncoder`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxcommandencoder)、[`WebGPUPostFXComputePassEncoder`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxcomputepassencoder)、[`WebGPUPostFXComputePipeline`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxcomputepipeline)、[`WebGPUPostFXEffectPipelineBindingSnapshot`](/reference/postfx-types#webgpupostfxeffectpipelinebindingsnapshot)、[`WebGPUPostFXGPUError`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxgpuerror)、[`WebGPUPostFXRenderPassEncoder`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxrenderpassencoder)、[`WebGPUPostFXRenderPipeline`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxrenderpipeline)、[`WebGPUPostFXShaderModule`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxshadermodule)。

## WebGPUPostFXQueue {#webgpupostfxqueue}

```ts
export interface WebGPUPostFXQueue {
    submit(commandBuffers: WebGPUPostFXCommandBuffer[]): void;
    onSubmittedWorkDone?(): Promise<void>;
}
```

关联类型：[`WebGPUPostFXCommandBuffer`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxcommandbuffer)。

## WebGPUPostFXRenderPassColorAttachment {#webgpupostfxrenderpasscolorattachment}

```ts
export interface WebGPUPostFXRenderPassColorAttachment {
    view: WebGPUPostFXTextureView;
    loadOp: 'load' | 'clear';
    storeOp: 'store' | 'discard';
    clearValue?: unknown;
}
```

关联类型：[`WebGPUPostFXTextureView`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxtextureview)。

## WebGPUPostFXRenderPassDepthStencilAttachment {#webgpupostfxrenderpassdepthstencilattachment}

```ts
export interface WebGPUPostFXRenderPassDepthStencilAttachment {
    view: WebGPUPostFXTextureView;
    depthLoadOp?: 'load' | 'clear';
    depthStoreOp?: 'store' | 'discard';
    depthClearValue?: number;
}
```

关联类型：[`WebGPUPostFXTextureView`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxtextureview)。

## WebGPUPostFXRenderPassDescriptor {#webgpupostfxrenderpassdescriptor}

```ts
export interface WebGPUPostFXRenderPassDescriptor {
    label?: string;
    colorAttachments?: WebGPUPostFXRenderPassColorAttachment[];
    depthStencilAttachment?: WebGPUPostFXRenderPassDepthStencilAttachment;
}
```

关联类型：[`WebGPUPostFXRenderPassColorAttachment`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxrenderpasscolorattachment)、[`WebGPUPostFXRenderPassDepthStencilAttachment`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxrenderpassdepthstencilattachment)。

## WebGPUPostFXRenderPassEncoder {#webgpupostfxrenderpassencoder}

```ts
export interface WebGPUPostFXRenderPassEncoder {
    setPipeline(pipeline: WebGPUPostFXRenderPipeline): void;
    draw(vertexCount: number, instanceCount?: number, firstVertex?: number, firstInstance?: number): void;
    end(): void;
}
```

关联类型：[`WebGPUPostFXRenderPipeline`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxrenderpipeline)。

## WebGPUPostFXRenderPipeline {#webgpupostfxrenderpipeline}

```ts
export interface WebGPUPostFXRenderPipeline {
}
```

## WebGPUPostFXRenderPipelineDescriptor {#webgpupostfxrenderpipelinedescriptor}

```ts
export interface WebGPUPostFXRenderPipelineDescriptor {
    label?: string;
    layout?: 'auto';
    vertex: {
        module: WebGPUPostFXShaderModule;
        entryPoint: string;
    };
    fragment?: {
        module: WebGPUPostFXShaderModule;
        entryPoint: string;
        targets: WebGPUPostFXColorTargetState[];
    };
    depthStencil?: WebGPUPostFXDepthStencilState;
}
```

关联类型：[`WebGPUPostFXColorTargetState`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxcolortargetstate)、[`WebGPUPostFXDepthStencilState`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxdepthstencilstate)、[`WebGPUPostFXShaderModule`](/reference/postfx-web-gpupost-fxprovider#webgpupostfxshadermodule)。

## WebGPUPostFXShaderModule {#webgpupostfxshadermodule}

```ts
export interface WebGPUPostFXShaderModule {
}
```

## WebGPUPostFXShaderModuleDescriptor {#webgpupostfxshadermoduledescriptor}

```ts
export interface WebGPUPostFXShaderModuleDescriptor {
    label?: string;
    code: string;
}
```

## WebGPUPostFXTextureView {#webgpupostfxtextureview}

```ts
export interface WebGPUPostFXTextureView {
}
```

