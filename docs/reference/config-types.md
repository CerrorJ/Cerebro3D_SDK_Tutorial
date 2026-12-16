---
outline: [2, 2]
---

# 引擎配置 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/config/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## CameraConfig {#cameraconfig}

默认透视相机配置。

```ts
export interface CameraConfig {
    fov: number;
    near: number;
    far: number;
    position: [
        number,
        number,
        number
    ];
}
```

## ControlsConfig {#controlsconfig}

默认交互控制器配置。

```ts
export interface ControlsConfig {
    enabled: boolean;
    enableDamping: boolean;
    dampingFactor: number;
    screenSpacePanning: boolean;
}
```

## DiagnosticsConfig {#diagnosticsconfig}

诊断系统配置。

```ts
export interface DiagnosticsConfig {
    enabled: boolean;
    logLevel: LogLevel;
    maxStoredEvents: number;
    maxStoredErrors: number;
}
```

关联类型：[`LogLevel`](/reference/diagnostics-types#loglevel)。

## EngineConfig {#engineconfig}

引擎完整配置。
通常由 SDK 默认值与 `EngineOptions` 合并后得到。

```ts
export interface EngineConfig {
    dracoPath: string;
    ktx2TranscoderPath: string | null;
    meshoptDecoder: unknown | null;
    renderer: RendererConfig;
    camera: CameraConfig;
    controls: ControlsConfig;
    diagnostics: DiagnosticsConfig;
    features: FeatureConfig;
}
```

关联类型：[`CameraConfig`](/reference/config-types#cameraconfig)、[`ControlsConfig`](/reference/config-types#controlsconfig)、[`DiagnosticsConfig`](/reference/config-types#diagnosticsconfig)、[`FeatureConfig`](/reference/config-feature-types#featureconfig)、[`RendererConfig`](/reference/config-types#rendererconfig)。

## EngineOptions {#engineoptions}

创建引擎时允许业务侧覆盖的配置项。
每个分区都支持局部传入，由 SDK 与默认配置合并。

```ts
export interface EngineOptions {
    dracoPath?: string;
    ktx2TranscoderPath?: string | null;
    meshoptDecoder?: unknown | null;
    renderer?: Partial<RendererConfig>;
    camera?: Partial<CameraConfig>;
    controls?: Partial<ControlsConfig>;
    diagnostics?: Partial<DiagnosticsConfig>;
    features?: Partial<FeatureConfig>;
}
```

关联类型：[`CameraConfig`](/reference/config-types#cameraconfig)、[`ControlsConfig`](/reference/config-types#controlsconfig)、[`DiagnosticsConfig`](/reference/config-types#diagnosticsconfig)、[`FeatureConfig`](/reference/config-feature-types#featureconfig)、[`RendererConfig`](/reference/config-types#rendererconfig)。

## RendererConfig {#rendererconfig}

渲染器相关配置。

```ts
export interface RendererConfig {
    backend: RenderBackendStrategy;
    antialias: boolean;
    pixelRatio: number | 'auto';
    clearColor: number;
}
```

关联类型：[`RenderBackendStrategy`](/reference/render-types#renderbackendstrategy)。

