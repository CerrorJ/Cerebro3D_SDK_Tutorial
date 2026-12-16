---
outline: [2, 2]
---

# 调试 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/debug/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## DebugAssetPipelineState {#debugassetpipelinestate}

```ts
export interface DebugAssetPipelineState {
    supportedModelExtensions: string[];
    dracoPath: string;
    ktx2TranscoderPath: string | null;
    ktx2Configured: boolean;
    meshoptDecoderConfigured: boolean;
}
```

## DebugCounterState {#debugcounterstate}

```ts
export interface DebugCounterState {
    objects: number;
    materials: number;
    textures: number;
    assetCacheEntries: number;
    pendingAssetCacheEntries: number;
    failedAssetCacheEntries: number;
    recentEvents: number;
    recentErrors: number;
    recentDegradations: number;
}
```

## DebugPanelState {#debugpanelstate}

```ts
export interface DebugPanelState {
    capturedAt: number;
    runtimeState: DiagnosticsSnapshot['runtime'];
    backend: DiagnosticsSnapshot['backend'];
    viewport: ViewportState | null;
    capability: CapabilityState;
    diagnostics: DiagnosticsSnapshot;
    inspector: InspectorState;
    performance: PerformanceProfilerState;
    assetCache: AssetCacheState;
    assetPipeline: DebugAssetPipelineState;
    counters: DebugCounterState;
}
```

关联类型：[`AssetCacheState`](/reference/assets-asset-cache-manager#assetcachestate)、[`CapabilityState`](/reference/core-facades#capabilitystate)、[`DebugAssetPipelineState`](/reference/debug-types#debugassetpipelinestate)、[`DebugCounterState`](/reference/debug-types#debugcounterstate)、[`DiagnosticsSnapshot`](/reference/diagnostics-types#diagnosticssnapshot)、[`InspectorState`](/reference/inspector-types#inspectorstate)、[`PerformanceProfilerState`](/reference/performance-types#performanceprofilerstate)、[`ViewportState`](/reference/render-types#viewportstate)。

