---
outline: [2, 2]
---

# TSL · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/tsl/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## TSLGraphActivationContext {#tslgraphactivationcontext}

```ts
export interface TSLGraphActivationContext {
    backend: TSLGraphBackend;
    activation: number;
    materialBindings: TSLMaterialBindingSnapshot[];
    runtimeBindings: TSLGraphRuntimeBindingSnapshot[];
}
```

关联类型：[`TSLGraphBackend`](/reference/tsl-types#tslgraphbackend)、[`TSLGraphRuntimeBindingSnapshot`](/reference/tsl-types#tslgraphruntimebindingsnapshot)、[`TSLMaterialBindingSnapshot`](/reference/tsl-types#tslmaterialbindingsnapshot)。

## TSLGraphBackend {#tslgraphbackend}

```ts
export type TSLGraphBackend = 'webgpu';
```

## TSLGraphDeactivationContext {#tslgraphdeactivationcontext}

```ts
export interface TSLGraphDeactivationContext {
    backend: TSLGraphBackend;
    activation: number;
    materialBindings: TSLMaterialBindingSnapshot[];
    runtimeBindings: TSLGraphRuntimeBindingSnapshot[];
}
```

关联类型：[`TSLGraphBackend`](/reference/tsl-types#tslgraphbackend)、[`TSLGraphRuntimeBindingSnapshot`](/reference/tsl-types#tslgraphruntimebindingsnapshot)、[`TSLMaterialBindingSnapshot`](/reference/tsl-types#tslmaterialbindingsnapshot)。

## TSLGraphDefinition {#tslgraphdefinition}

```ts
export interface TSLGraphDefinition {
    id: string;
    label?: string | null;
    backend?: TSLGraphBackend;
    provider?: TSLProvider | null;
    nodes?: TSLGraphNodeDefinition[] | null;
    materialBindings?: TSLMaterialBindingDefinition[];
    runtimeBindings?: TSLGraphRuntimeBindingDefinition[];
    coordinate?(context: TSLGraphRuntimeBindingContext): void | Promise<void>;
    activate(context: TSLGraphActivationContext): void | Promise<void>;
    deactivate?(context: TSLGraphDeactivationContext): void | Promise<void>;
    decoordinate?(context: TSLGraphRuntimeBindingContext): void | Promise<void>;
}
```

关联类型：[`TSLGraphActivationContext`](/reference/tsl-types#tslgraphactivationcontext)、[`TSLGraphBackend`](/reference/tsl-types#tslgraphbackend)、[`TSLGraphDeactivationContext`](/reference/tsl-types#tslgraphdeactivationcontext)、[`TSLGraphNodeDefinition`](/reference/tsl-types#tslgraphnodedefinition)、[`TSLGraphRuntimeBindingContext`](/reference/tsl-types#tslgraphruntimebindingcontext)、[`TSLGraphRuntimeBindingDefinition`](/reference/tsl-types#tslgraphruntimebindingdefinition)、[`TSLMaterialBindingDefinition`](/reference/tsl-types#tslmaterialbindingdefinition)、[`TSLProvider`](/reference/tsl-types#tslprovider)。

## TSLGraphNodeDefinition {#tslgraphnodedefinition}

```ts
export interface TSLGraphNodeDefinition {
    id: string;
    label?: string | null;
    kind: TSLGraphNodeKind;
}
```

关联类型：[`TSLGraphNodeKind`](/reference/tsl-types#tslgraphnodekind)。

## TSLGraphNodeKind {#tslgraphnodekind}

```ts
export type TSLGraphNodeKind = 'input' | 'operator' | 'material' | 'output';
```

## TSLGraphNodeSnapshot {#tslgraphnodesnapshot}

```ts
export interface TSLGraphNodeSnapshot {
    id: string;
    label: string | null;
    kind: TSLGraphNodeKind;
}
```

关联类型：[`TSLGraphNodeKind`](/reference/tsl-types#tslgraphnodekind)。

## TSLGraphRuntimeBindingContext {#tslgraphruntimebindingcontext}

```ts
export interface TSLGraphRuntimeBindingContext {
    backend: TSLGraphBackend;
    activation: number;
    runtimeBindings: TSLGraphRuntimeBindingSnapshot[];
}
```

关联类型：[`TSLGraphBackend`](/reference/tsl-types#tslgraphbackend)、[`TSLGraphRuntimeBindingSnapshot`](/reference/tsl-types#tslgraphruntimebindingsnapshot)。

## TSLGraphRuntimeBindingDefinition {#tslgraphruntimebindingdefinition}

```ts
export interface TSLGraphRuntimeBindingDefinition {
    id: string;
    objectId?: string;
    objectName?: string;
    alias?: string | null;
}
```

## TSLGraphRuntimeBindingSnapshot {#tslgraphruntimebindingsnapshot}

```ts
export interface TSLGraphRuntimeBindingSnapshot {
    id: string;
    objectId: string;
    objectName: string | null;
    resolvedObjectName: string | null;
    alias: string | null;
    transform: TSLObjectTransformSnapshot;
}
```

关联类型：[`TSLObjectTransformSnapshot`](/reference/tsl-types#tslobjecttransformsnapshot)。

## TSLGraphSnapshot {#tslgraphsnapshot}

```ts
export interface TSLGraphSnapshot {
    id: string;
    label: string | null;
    backend: TSLGraphBackend;
    providerAttached: boolean;
    status: TSLGraphStatus;
    activationCount: number;
    lastActivatedAt: number | null;
    lastDeactivatedAt: number | null;
    lastDurationMs: number | null;
    lastErrorMessage: string | null;
    graphNodeCount: number;
    graphNodes: TSLGraphNodeSnapshot[];
    boundObjectCount: number;
    boundObjects: TSLMaterialBindingSnapshot[];
    boundRuntimeBindingCount: number;
    boundRuntimeBindings: TSLGraphRuntimeBindingSnapshot[];
    lastActivationResult: TSLProviderActivationResultSnapshot | null;
}
```

关联类型：[`TSLGraphBackend`](/reference/tsl-types#tslgraphbackend)、[`TSLGraphNodeSnapshot`](/reference/tsl-types#tslgraphnodesnapshot)、[`TSLGraphRuntimeBindingSnapshot`](/reference/tsl-types#tslgraphruntimebindingsnapshot)、[`TSLGraphStatus`](/reference/tsl-types#tslgraphstatus)、[`TSLMaterialBindingSnapshot`](/reference/tsl-types#tslmaterialbindingsnapshot)、[`TSLProviderActivationResultSnapshot`](/reference/tsl-types#tslprovideractivationresultsnapshot)。

## TSLGraphStatus {#tslgraphstatus}

```ts
export type TSLGraphStatus = 'idle' | 'activating' | 'active' | 'failed';
```

## TSLMaterialBindingDefinition {#tslmaterialbindingdefinition}

```ts
export interface TSLMaterialBindingDefinition {
    objectId?: string;
    objectName?: string;
    color?: string | number;
    wireframe?: boolean;
}
```

## TSLMaterialBindingSnapshot {#tslmaterialbindingsnapshot}

```ts
export interface TSLMaterialBindingSnapshot {
    objectId: string;
    objectName: string | null;
    resolvedObjectName: string | null;
    transform: TSLObjectTransformSnapshot;
}
```

关联类型：[`TSLObjectTransformSnapshot`](/reference/tsl-types#tslobjecttransformsnapshot)。

## TSLObjectTransformSnapshot {#tslobjecttransformsnapshot}

```ts
export interface TSLObjectTransformSnapshot {
    position: [
        number,
        number,
        number
    ];
    rotation: [
        number,
        number,
        number
    ];
    scale: [
        number,
        number,
        number
    ];
}
```

## TSLProvider {#tslprovider}

```ts
export interface TSLProvider {
    compileGraph?(context: TSLProviderGraphContext): void | TSLProviderActivationResult | Promise<void | TSLProviderActivationResult>;
    createMaterialOverride?(context: TSLProviderMaterialOverrideContext): void | Promise<void>;
    createNodeMaterialOverride?(context: TSLProviderMaterialOverrideContext): NodeMaterial | Promise<NodeMaterial>;
    applyGraphToObject?(context: TSLProviderApplyContext): void | Promise<void>;
    disposeGraph?(context: TSLProviderDisposeContext): void | Promise<void>;
}
```

关联类型：[`TSLProviderActivationResult`](/reference/tsl-types#tslprovideractivationresult)、[`TSLProviderApplyContext`](/reference/tsl-types#tslproviderapplycontext)、[`TSLProviderDisposeContext`](/reference/tsl-types#tslproviderdisposecontext)、[`TSLProviderGraphContext`](/reference/tsl-types#tslprovidergraphcontext)、[`TSLProviderMaterialOverrideContext`](/reference/tsl-types#tslprovidermaterialoverridecontext)。

## TSLProviderActivationMetrics {#tslprovideractivationmetrics}

```ts
export interface TSLProviderActivationMetrics {
    graphNodeCount?: number | null;
    materialBindingCount?: number | null;
    runtimeBindingCount?: number | null;
    materialOverrideCount?: number | null;
    appliedObjectCount?: number | null;
    durationMs?: number | null;
}
```

## TSLProviderActivationMetricsSnapshot {#tslprovideractivationmetricssnapshot}

```ts
export interface TSLProviderActivationMetricsSnapshot {
    graphNodeCount: number | null;
    materialBindingCount: number | null;
    runtimeBindingCount: number | null;
    materialOverrideCount: number | null;
    appliedObjectCount: number | null;
    durationMs: number | null;
}
```

## TSLProviderActivationResult {#tslprovideractivationresult}

```ts
export interface TSLProviderActivationResult {
    status?: 'compiled' | 'applied' | 'skipped' | null;
    label?: string | null;
    metrics?: TSLProviderActivationMetrics | null;
    messages?: string[] | null;
}
```

关联类型：[`TSLProviderActivationMetrics`](/reference/tsl-types#tslprovideractivationmetrics)。

## TSLProviderActivationResultSnapshot {#tslprovideractivationresultsnapshot}

```ts
export interface TSLProviderActivationResultSnapshot {
    status: 'compiled' | 'applied' | 'skipped';
    label: string | null;
    metrics: TSLProviderActivationMetricsSnapshot;
    messages: string[];
    activation: number;
    backend: TSLGraphBackend;
}
```

关联类型：[`TSLGraphBackend`](/reference/tsl-types#tslgraphbackend)、[`TSLProviderActivationMetricsSnapshot`](/reference/tsl-types#tslprovideractivationmetricssnapshot)。

## TSLProviderApplyContext {#tslproviderapplycontext}

```ts
export interface TSLProviderApplyContext extends TSLProviderMaterialOverrideContext {
}
```

关联类型：[`TSLProviderMaterialOverrideContext`](/reference/tsl-types#tslprovidermaterialoverridecontext)。

## TSLProviderDisposeContext {#tslproviderdisposecontext}

```ts
export interface TSLProviderDisposeContext extends TSLProviderGraphContext {
}
```

关联类型：[`TSLProviderGraphContext`](/reference/tsl-types#tslprovidergraphcontext)。

## TSLProviderGraphContext {#tslprovidergraphcontext}

```ts
export interface TSLProviderGraphContext {
    backend: TSLGraphBackend;
    graphId: string;
    graphLabel: string | null;
    activation: number;
    graphNodes: TSLGraphNodeSnapshot[];
    materialBindings: TSLMaterialBindingSnapshot[];
    runtimeBindings: TSLGraphRuntimeBindingSnapshot[];
}
```

关联类型：[`TSLGraphBackend`](/reference/tsl-types#tslgraphbackend)、[`TSLGraphNodeSnapshot`](/reference/tsl-types#tslgraphnodesnapshot)、[`TSLGraphRuntimeBindingSnapshot`](/reference/tsl-types#tslgraphruntimebindingsnapshot)、[`TSLMaterialBindingSnapshot`](/reference/tsl-types#tslmaterialbindingsnapshot)。

## TSLProviderMaterialOverrideContext {#tslprovidermaterialoverridecontext}

```ts
export interface TSLProviderMaterialOverrideContext extends TSLProviderGraphContext {
    materialBinding: TSLMaterialBindingSnapshot;
    materialBindingIndex: number;
}
```

关联类型：[`TSLMaterialBindingSnapshot`](/reference/tsl-types#tslmaterialbindingsnapshot)、[`TSLProviderGraphContext`](/reference/tsl-types#tslprovidergraphcontext)。

## TSLState {#tslstate}

```ts
export interface TSLState {
    activeBackend: RenderBackendState;
    tslSupported: boolean;
    registeredGraphCount: number;
    activeGraphCount: number;
    totalBoundObjectCount: number;
    activeRuntimeBindingCount: number;
    graphs: TSLGraphSnapshot[];
}
```

关联类型：[`RenderBackendState`](/reference/render-types#renderbackendstate)、[`TSLGraphSnapshot`](/reference/tsl-types#tslgraphsnapshot)。

