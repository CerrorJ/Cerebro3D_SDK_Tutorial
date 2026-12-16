---
outline: [2, 2]
---

# engine.webgpuPostfx

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[WebGPU PostFX操作教程](/advanced/postfx)，再查阅下列签名。完整接口：[`WebGPUPostFXFacade`](/reference/core-facades#webgpupostfxfacade)。

## state {#state}

当前 WebGPU post-FX 状态快照。

```ts
readonly state: Readonly<WebGPUPostFXState>;
```

输入/输出类型：[`WebGPUPostFXState`](/reference/postfx-types#webgpupostfxstate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## registerPipeline {#registerpipeline}

```ts
registerPipeline(definition: WebGPUPostFXPipelineDefinition): boolean;
```

输入/输出类型：[`WebGPUPostFXPipelineDefinition`](/reference/postfx-types#webgpupostfxpipelinedefinition)。

## registerEffect {#registereffect}

注册一个最小 WebGPU post-FX effect 定义。

```ts
registerEffect(definition: WebGPUPostFXEffectDefinition): boolean;
```

输入/输出类型：[`WebGPUPostFXEffectDefinition`](/reference/postfx-types#webgpupostfxeffectdefinition)。

## unregisterPipeline {#unregisterpipeline}

```ts
unregisterPipeline(pipelineId: string): boolean;
```

## unregisterEffect {#unregistereffect}

注销一个已注册的 WebGPU post-FX effect。

```ts
unregisterEffect(effectId: string): boolean;
```

## enableEffect {#enableeffect}

启用指定 WebGPU post-FX effect。

```ts
enableEffect(effectId: string): Promise<void>;
```

## disableEffect {#disableeffect}

停用指定 WebGPU post-FX effect。

```ts
disableEffect(effectId: string): Promise<boolean>;
```

