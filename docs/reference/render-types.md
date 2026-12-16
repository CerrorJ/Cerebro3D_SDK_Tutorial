---
outline: [2, 2]
---

# 渲染后端 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/render/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## RenderBackendKind {#renderbackendkind}

```ts
export type RenderBackendKind = 'webgl' | 'webgpu';
```

## RenderBackendSelectionMode {#renderbackendselectionmode}

渲染后端解析模式。
用于区分显式请求、自动稳定默认值和自动降级回退。

```ts
export type RenderBackendSelectionMode = 'explicit' | 'auto-default' | 'auto-fallback';
```

## RenderBackendSelectionReason {#renderbackendselectionreason}

渲染后端解析原因。
用于以稳定语义表达当前选择背后的决策口径。

```ts
export type RenderBackendSelectionReason = 'explicit-webgl' | 'explicit-webgpu' | 'auto-prefer-webgl-stable-default' | 'auto-fallback-webgpu-when-webgl-unavailable' | 'auto-fallback-webgpu-when-webgl-init-failed' | 'auto-fallback-webgl-when-webgpu-init-failed';
```

## RenderBackendState {#renderbackendstate}

```ts
export type RenderBackendState = RenderBackendKind | 'unknown';
```

关联类型：[`RenderBackendKind`](/reference/render-types#renderbackendkind)。

## RenderBackendStrategy {#renderbackendstrategy}

```ts
export type RenderBackendStrategy = 'auto' | RenderBackendKind;
```

关联类型：[`RenderBackendKind`](/reference/render-types#renderbackendkind)。

## RenderFeatureSupportMode {#renderfeaturesupportmode}

渲染相关能力在当前后端下的支持模式。

```ts
export type RenderFeatureSupportMode = 'native' | 'degraded' | 'unsupported';
```

## RenderFeatureSupportState {#renderfeaturesupportstate}

对外暴露的后端能力支持状态。

```ts
export interface RenderFeatureSupportState {
    activeBackend: RenderBackendState;
    mode: RenderFeatureSupportMode;
    reason: string | null;
}
```

关联类型：[`RenderBackendState`](/reference/render-types#renderbackendstate)、[`RenderFeatureSupportMode`](/reference/render-types#renderfeaturesupportmode)。

## ViewportState {#viewportstate}

当前视口状态。

```ts
export interface ViewportState {
    width: number;
    height: number;
    pixelRatio: number;
}
```

