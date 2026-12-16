---
outline: [2, 2]
---

# 诊断与错误 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/diagnostics/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## CapabilitySummary {#capabilitysummary}

渲染能力摘要。
同时描述业务侧请求的后端策略、实际解析结果与探测到的环境能力。

```ts
export interface CapabilitySummary {
    requestedBackend: RenderBackendStrategy;
    resolvedBackend: RenderBackendState;
    selectionMode: RenderBackendSelectionMode | null;
    selectionReason: RenderBackendSelectionReason | null;
    webgl: boolean | null;
    webgpu: boolean | null;
    webgl2: boolean | null;
    antialias: boolean | null;
    precision: string | null;
    fallbackApplied: boolean;
    fallbackReason: string | null;
}
```

关联类型：[`RenderBackendSelectionMode`](/reference/render-types#renderbackendselectionmode)、[`RenderBackendSelectionReason`](/reference/render-types#renderbackendselectionreason)、[`RenderBackendState`](/reference/render-types#renderbackendstate)、[`RenderBackendStrategy`](/reference/render-types#renderbackendstrategy)。

## CerebroErrorPayload {#cerebroerrorpayload}

标准化错误载荷。
所有对外暴露或写入诊断系统的错误都会被归一到这个结构。

```ts
export interface CerebroErrorPayload {
    code: string;
    level: Exclude<LogLevel, 'debug'>;
    message: string;
    module: string;
    phase?: LifecyclePhase | 'runtime';
    action?: string;
    cause?: unknown;
    context?: DiagnosticContext;
    fallbackApplied?: boolean;
    fallbackTarget?: string;
    recovered?: boolean;
    recoveredBy?: string | null;
    recoveryReason?: string | null;
    suggestion?: string;
    timestamp: number;
}
```

关联类型：[`DiagnosticContext`](/reference/diagnostics-types#diagnosticcontext)、[`LifecyclePhase`](/reference/lifecycle-types#lifecyclephase)、[`LogLevel`](/reference/diagnostics-types#loglevel)。

## DiagnosticContext {#diagnosticcontext}

附加到诊断事件或错误上的上下文数据。

```ts
export type DiagnosticContext = Record<string, unknown>;
```

## DiagnosticDegradationRecord {#diagnosticdegradationrecord}

结构化降级/回退摘要记录。
用于在 diagnostics 中集中观察最近发生的 feature-disabled、unsupported、degraded 与 fallback。

```ts
export interface DiagnosticDegradationRecord {
    timestamp: number;
    module: string;
    target: string;
    kind: 'feature-disabled' | 'unsupported' | 'degraded' | 'fallback';
    backend: RenderBackendState;
    reason: string;
    phase?: LifecyclePhase | 'runtime';
    context?: DiagnosticContext;
}
```

关联类型：[`DiagnosticContext`](/reference/diagnostics-types#diagnosticcontext)、[`LifecyclePhase`](/reference/lifecycle-types#lifecyclephase)、[`RenderBackendState`](/reference/render-types#renderbackendstate)。

## DiagnosticRecord {#diagnosticrecord}

普通诊断事件记录。
与错误分开存储，用于描述重要但非失败类的运行节点。

```ts
export interface DiagnosticRecord {
    timestamp: number;
    level: LogLevel;
    module: string;
    event: string;
    message: string;
    code?: string;
    phase?: LifecyclePhase | 'runtime';
    context?: DiagnosticContext;
}
```

关联类型：[`DiagnosticContext`](/reference/diagnostics-types#diagnosticcontext)、[`LifecyclePhase`](/reference/lifecycle-types#lifecyclephase)、[`LogLevel`](/reference/diagnostics-types#loglevel)。

## DiagnosticsFacade {#diagnosticsfacade}

公开诊断门面。
业务侧可以通过它获取一份只读快照，而不需要感知内部模块结构。

```ts
export interface DiagnosticsFacade {
    getSnapshot(): DiagnosticsSnapshot;
}
```

关联类型：[`DiagnosticsSnapshot`](/reference/diagnostics-types#diagnosticssnapshot)。

## DiagnosticsRuntimeState {#diagnosticsruntimestate}

诊断系统观察到的运行时状态。

```ts
export interface DiagnosticsRuntimeState {
    engineState: EngineRuntimeState;
    rendererInitialized: boolean;
    viewport: ViewportDiagnosticsState | null;
}
```

关联类型：[`EngineRuntimeState`](/reference/core-types#engineruntimestate)、[`ViewportDiagnosticsState`](/reference/diagnostics-types#viewportdiagnosticsstate)。

## DiagnosticsSnapshot {#diagnosticssnapshot}

对外暴露的完整诊断快照。
适合上报、问题排查或在业务侧展示运行状态。

```ts
export interface DiagnosticsSnapshot {
    sdkVersion: string;
    backend: RenderBackendState;
    features: string[];
    capabilities: CapabilitySummary;
    featureConfig: FeatureConfigSummary;
    resources: ResourceLoadSummary;
    environment: EnvironmentSummary;
    scene: SceneDiagnosticsSummary;
    runtime: DiagnosticsRuntimeState;
    recentDegradations: DiagnosticDegradationRecord[];
    recentEvents: DiagnosticRecord[];
    recentErrors: CerebroErrorPayload[];
}
```

关联类型：[`CapabilitySummary`](/reference/diagnostics-types#capabilitysummary)、[`CerebroErrorPayload`](/reference/diagnostics-types#cerebroerrorpayload)、[`DiagnosticDegradationRecord`](/reference/diagnostics-types#diagnosticdegradationrecord)、[`DiagnosticRecord`](/reference/diagnostics-types#diagnosticrecord)、[`DiagnosticsRuntimeState`](/reference/diagnostics-types#diagnosticsruntimestate)、[`EnvironmentSummary`](/reference/diagnostics-types#environmentsummary)、[`FeatureConfigSummary`](/reference/diagnostics-types#featureconfigsummary)、[`RenderBackendState`](/reference/render-types#renderbackendstate)、[`ResourceLoadSummary`](/reference/diagnostics-types#resourceloadsummary)、[`SceneDiagnosticsSummary`](/reference/diagnostics-types#scenediagnosticssummary)。

## EnvironmentSummary {#environmentsummary}

运行环境摘要。

```ts
export interface EnvironmentSummary {
    language: string | null;
    platform: string | null;
    userAgent: string | null;
}
```

## FeatureConfigSummary {#featureconfigsummary}

当前 feature 配置摘要。
用于诊断视角观察已启用的最小 feature 门控骨架。

```ts
export type FeatureConfigSummary = FeatureConfig;
```

关联类型：[`FeatureConfig`](/reference/config-feature-types#featureconfig)。

## LogLevel {#loglevel}

诊断日志级别。

```ts
export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal';
```

## ResourceLoadSummary {#resourceloadsummary}

资源加载统计摘要。

```ts
export interface ResourceLoadSummary {
    started: number;
    succeeded: number;
    failed: number;
    lastResourceUrl: string | null;
    lastFailureCode: string | null;
}
```

## SceneDiagnosticsSummary {#scenediagnosticssummary}

场景摘要。
用于从诊断视角观察当前已接入场景的核心结构信息。

```ts
export interface SceneDiagnosticsSummary {
    rootChildren: number;
    totalObjects: number;
    loadedModelCount: number;
    loadedModelNames: string[];
}
```

## ViewportDiagnosticsState {#viewportdiagnosticsstate}

当前视口诊断状态。

```ts
export interface ViewportDiagnosticsState {
    width: number;
    height: number;
    pixelRatio: number;
}
```

