---
outline: [2, 2]
---

# WebGPU PostFX · BasicWebGPUPostFXProvider.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/postfx/BasicWebGPUPostFXProvider.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## BasicWebGPUPostFXProvider {#basicwebgpupostfxprovider}

```ts
export interface BasicWebGPUPostFXProvider extends WebGPUPostFXProvider {
    getSnapshot(): BasicWebGPUPostFXProviderSnapshot;
}
```

关联类型：[`BasicWebGPUPostFXProviderSnapshot`](/reference/postfx-basic-web-gpupost-fxprovider#basicwebgpupostfxprovidersnapshot)、[`WebGPUPostFXProvider`](/reference/postfx-types#webgpupostfxprovider)。

## BasicWebGPUPostFXProviderEffectSnapshot {#basicwebgpupostfxprovidereffectsnapshot}

```ts
export interface BasicWebGPUPostFXProviderEffectSnapshot {
    effectId: string;
    effectLabel: string | null;
    enableCount: number;
    pipelineCount: number;
    acquiredPipelineIds: string[];
    applied: boolean;
    pipelineBindings: WebGPUPostFXEffectPipelineBindingSnapshot[];
    postProcessingBindings: WebGPUPostFXEffectPostProcessingBindingSnapshot[];
}
```

关联类型：[`WebGPUPostFXEffectPipelineBindingSnapshot`](/reference/postfx-types#webgpupostfxeffectpipelinebindingsnapshot)、[`WebGPUPostFXEffectPostProcessingBindingSnapshot`](/reference/postfx-types#webgpupostfxeffectpostprocessingbindingsnapshot)。

## BasicWebGPUPostFXProviderOptions {#basicwebgpupostfxprovideroptions}

```ts
export interface BasicWebGPUPostFXProviderOptions {
    createPipeline?(context: WebGPUPostFXProviderPipelineContext): void | Promise<void>;
    acquirePipeline?(context: WebGPUPostFXProviderPipelineContext): void | Promise<void>;
    applyEffect?(context: WebGPUPostFXProviderEffectContext): void | WebGPUPostFXProviderApplyResult | Promise<void | WebGPUPostFXProviderApplyResult>;
    releasePipeline?(context: WebGPUPostFXProviderPipelineContext): void | Promise<void>;
    disposePipeline?(context: WebGPUPostFXProviderPipelineContext): void | Promise<void>;
}
```

关联类型：[`WebGPUPostFXProviderApplyResult`](/reference/postfx-types#webgpupostfxproviderapplyresult)、[`WebGPUPostFXProviderEffectContext`](/reference/postfx-types#webgpupostfxprovidereffectcontext)、[`WebGPUPostFXProviderPipelineContext`](/reference/postfx-types#webgpupostfxproviderpipelinecontext)。

## BasicWebGPUPostFXProviderSnapshot {#basicwebgpupostfxprovidersnapshot}

```ts
export interface BasicWebGPUPostFXProviderSnapshot {
    activeEffectCount: number;
    effects: BasicWebGPUPostFXProviderEffectSnapshot[];
}
```

关联类型：[`BasicWebGPUPostFXProviderEffectSnapshot`](/reference/postfx-basic-web-gpupost-fxprovider#basicwebgpupostfxprovidereffectsnapshot)。

## createBasicWebGPUPostFXProvider {#createbasicwebgpupostfxprovider}

```ts
export declare function createBasicWebGPUPostFXProvider(options?: BasicWebGPUPostFXProviderOptions): BasicWebGPUPostFXProvider;
```

关联类型：[`BasicWebGPUPostFXProvider`](/reference/postfx-basic-web-gpupost-fxprovider#basicwebgpupostfxprovider)、[`BasicWebGPUPostFXProviderOptions`](/reference/postfx-basic-web-gpupost-fxprovider#basicwebgpupostfxprovideroptions)。

