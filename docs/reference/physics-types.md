---
outline: [2, 2]
---

# Physics · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/physics/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## PhysicsBackendDefinition {#physicsbackenddefinition}

```ts
export interface PhysicsBackendDefinition {
    id: string;
    label?: string | null;
    kind: PhysicsBackendKind;
    provider?: PhysicsProvider | null;
    acquire?(context: PhysicsBackendLifecycleContext): void | Promise<void>;
    release?(context: PhysicsBackendLifecycleContext): void | Promise<void>;
}
```

关联类型：[`PhysicsBackendKind`](/reference/physics-types#physicsbackendkind)、[`PhysicsBackendLifecycleContext`](/reference/physics-types#physicsbackendlifecyclecontext)、[`PhysicsProvider`](/reference/physics-types#physicsprovider)。

## PhysicsBackendKind {#physicsbackendkind}

```ts
export type PhysicsBackendKind = 'rigid-body' | 'soft-body' | 'constraint-solver';
```

## PhysicsBackendLifecycleContext {#physicsbackendlifecyclecontext}

```ts
export interface PhysicsBackendLifecycleContext {
    activeBackend: RenderBackendState;
    worldId: string;
    startCount: number;
    backendId: string;
    alias: string | null;
    required: boolean;
    registeredBodyCount: number;
}
```

关联类型：[`RenderBackendState`](/reference/render-types#renderbackendstate)。

## PhysicsBackendSnapshot {#physicsbackendsnapshot}

```ts
export interface PhysicsBackendSnapshot {
    id: string;
    label: string | null;
    kind: PhysicsBackendKind;
    providerAttached: boolean;
    activeBindingCount: number;
    ownerWorldIds: string[];
    lastAcquiredAt: number | null;
    lastReleasedAt: number | null;
    lastErrorMessage: string | null;
}
```

关联类型：[`PhysicsBackendKind`](/reference/physics-types#physicsbackendkind)。

## PhysicsBodyActivationDefinition {#physicsbodyactivationdefinition}

```ts
export interface PhysicsBodyActivationDefinition {
    canSleep?: boolean | null;
    startAsleep?: boolean | null;
    ccdEnabled?: boolean | null;
}
```

## PhysicsBodyActivationSnapshot {#physicsbodyactivationsnapshot}

```ts
export interface PhysicsBodyActivationSnapshot {
    canSleep: boolean | null;
    startAsleep: boolean | null;
    ccdEnabled: boolean | null;
}
```

## PhysicsBodyDefinition {#physicsbodydefinition}

```ts
export interface PhysicsBodyDefinition {
    id: string;
    worldId: string;
    objectId: string;
    objectName?: string | null;
    bodyType: PhysicsBodyType;
    mass?: number;
    shape?: PhysicsBodyShapeDefinition | null;
    material?: PhysicsBodyMaterialDefinition | null;
    filter?: PhysicsBodyFilterDefinition | null;
    activation?: PhysicsBodyActivationDefinition | null;
    coordinate?(context: PhysicsBodyRuntimeBindingContext): void | Promise<void>;
    decoordinate?(context: PhysicsBodyRuntimeBindingContext): void | Promise<void>;
}
```

关联类型：[`PhysicsBodyActivationDefinition`](/reference/physics-types#physicsbodyactivationdefinition)、[`PhysicsBodyFilterDefinition`](/reference/physics-types#physicsbodyfilterdefinition)、[`PhysicsBodyMaterialDefinition`](/reference/physics-types#physicsbodymaterialdefinition)、[`PhysicsBodyRuntimeBindingContext`](/reference/physics-types#physicsbodyruntimebindingcontext)、[`PhysicsBodyShapeDefinition`](/reference/physics-types#physicsbodyshapedefinition)、[`PhysicsBodyType`](/reference/physics-types#physicsbodytype)。

## PhysicsBodyFilterDefinition {#physicsbodyfilterdefinition}

```ts
export interface PhysicsBodyFilterDefinition {
    collisionMemberships?: number[] | null;
    collisionFilters?: number[] | null;
    solverMemberships?: number[] | null;
    solverFilters?: number[] | null;
}
```

## PhysicsBodyFilterSnapshot {#physicsbodyfiltersnapshot}

```ts
export interface PhysicsBodyFilterSnapshot {
    collisionMemberships: number[] | null;
    collisionFilters: number[] | null;
    solverMemberships: number[] | null;
    solverFilters: number[] | null;
}
```

## PhysicsBodyMaterialDefinition {#physicsbodymaterialdefinition}

```ts
export interface PhysicsBodyMaterialDefinition {
    friction?: number | null;
    restitution?: number | null;
    density?: number | null;
}
```

## PhysicsBodyMaterialSnapshot {#physicsbodymaterialsnapshot}

```ts
export interface PhysicsBodyMaterialSnapshot {
    friction: number | null;
    restitution: number | null;
    density: number | null;
}
```

## PhysicsBodyProviderStateSnapshot {#physicsbodyproviderstatesnapshot}

```ts
export interface PhysicsBodyProviderStateSnapshot {
    sleeping: boolean | null;
    moving: boolean | null;
    ccdEnabled: boolean | null;
    linearVelocity: [
        number,
        number,
        number
    ] | null;
    angularVelocity: [
        number,
        number,
        number
    ] | null;
    material: PhysicsBodyMaterialSnapshot | null;
    filter: PhysicsBodyFilterSnapshot | null;
    backendId: string;
    stepCount: number;
}
```

关联类型：[`PhysicsBodyFilterSnapshot`](/reference/physics-types#physicsbodyfiltersnapshot)、[`PhysicsBodyMaterialSnapshot`](/reference/physics-types#physicsbodymaterialsnapshot)。

## PhysicsBodyRuntimeBindingContext {#physicsbodyruntimebindingcontext}

```ts
export interface PhysicsBodyRuntimeBindingContext {
    activeBackend: RenderBackendState;
    worldId: string;
    startCount: number;
    stepCount: number;
    bodyId: string;
    objectId: string;
    objectName: string | null;
    resolvedObjectName: string | null;
    bodyType: PhysicsBodyType;
    mass: number | null;
    shape: PhysicsBodyShapeSnapshot | null;
    material: PhysicsBodyMaterialSnapshot | null;
    filter: PhysicsBodyFilterSnapshot | null;
    activation?: PhysicsBodyActivationSnapshot | null;
    transform: PhysicsBodyTransformSnapshot;
}
```

关联类型：[`PhysicsBodyActivationSnapshot`](/reference/physics-types#physicsbodyactivationsnapshot)、[`PhysicsBodyFilterSnapshot`](/reference/physics-types#physicsbodyfiltersnapshot)、[`PhysicsBodyMaterialSnapshot`](/reference/physics-types#physicsbodymaterialsnapshot)、[`PhysicsBodyShapeSnapshot`](/reference/physics-types#physicsbodyshapesnapshot)、[`PhysicsBodyTransformSnapshot`](/reference/physics-types#physicsbodytransformsnapshot)、[`PhysicsBodyType`](/reference/physics-types#physicsbodytype)、[`RenderBackendState`](/reference/render-types#renderbackendstate)。

## PhysicsBodyRuntimeBindingSnapshot {#physicsbodyruntimebindingsnapshot}

```ts
export interface PhysicsBodyRuntimeBindingSnapshot {
    bodyId: string;
    objectId: string;
    objectName: string | null;
    resolvedObjectName: string | null;
    bodyType: PhysicsBodyType;
    mass: number | null;
    shape: PhysicsBodyShapeSnapshot | null;
    material: PhysicsBodyMaterialSnapshot | null;
    filter: PhysicsBodyFilterSnapshot | null;
    activation?: PhysicsBodyActivationSnapshot | null;
    transform: PhysicsBodyTransformSnapshot;
}
```

关联类型：[`PhysicsBodyActivationSnapshot`](/reference/physics-types#physicsbodyactivationsnapshot)、[`PhysicsBodyFilterSnapshot`](/reference/physics-types#physicsbodyfiltersnapshot)、[`PhysicsBodyMaterialSnapshot`](/reference/physics-types#physicsbodymaterialsnapshot)、[`PhysicsBodyShapeSnapshot`](/reference/physics-types#physicsbodyshapesnapshot)、[`PhysicsBodyTransformSnapshot`](/reference/physics-types#physicsbodytransformsnapshot)、[`PhysicsBodyType`](/reference/physics-types#physicsbodytype)。

## PhysicsBodyShapeDefinition {#physicsbodyshapedefinition}

```ts
export type PhysicsBodyShapeDefinition = {
    kind: 'box';
    size: [
        number,
        number,
        number
    ];
} | {
    kind: 'sphere';
    radius: number;
} | {
    kind: 'capsule';
    radius: number;
    height: number;
};
```

## PhysicsBodyShapeKind {#physicsbodyshapekind}

```ts
export type PhysicsBodyShapeKind = 'box' | 'sphere' | 'capsule';
```

## PhysicsBodyShapeSnapshot {#physicsbodyshapesnapshot}

```ts
export type PhysicsBodyShapeSnapshot = PhysicsBodyShapeDefinition;
```

关联类型：[`PhysicsBodyShapeDefinition`](/reference/physics-types#physicsbodyshapedefinition)。

## PhysicsBodySnapshot {#physicsbodysnapshot}

```ts
export interface PhysicsBodySnapshot {
    id: string;
    worldId: string;
    objectId: string;
    objectName: string | null;
    bodyType: PhysicsBodyType;
    mass: number | null;
    shape: PhysicsBodyShapeSnapshot | null;
    material: PhysicsBodyMaterialSnapshot | null;
    filter: PhysicsBodyFilterSnapshot | null;
    activation?: PhysicsBodyActivationSnapshot | null;
    providerState?: PhysicsBodyProviderStateSnapshot | null;
    active: boolean;
    runtimeBindingActive: boolean;
    resolvedObjectName: string | null;
    transform: PhysicsBodyTransformSnapshot | null;
}
```

关联类型：[`PhysicsBodyActivationSnapshot`](/reference/physics-types#physicsbodyactivationsnapshot)、[`PhysicsBodyFilterSnapshot`](/reference/physics-types#physicsbodyfiltersnapshot)、[`PhysicsBodyMaterialSnapshot`](/reference/physics-types#physicsbodymaterialsnapshot)、[`PhysicsBodyProviderStateSnapshot`](/reference/physics-types#physicsbodyproviderstatesnapshot)、[`PhysicsBodyShapeSnapshot`](/reference/physics-types#physicsbodyshapesnapshot)、[`PhysicsBodyTransformSnapshot`](/reference/physics-types#physicsbodytransformsnapshot)、[`PhysicsBodyType`](/reference/physics-types#physicsbodytype)。

## PhysicsBodyTransformSnapshot {#physicsbodytransformsnapshot}

```ts
export interface PhysicsBodyTransformSnapshot {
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

## PhysicsBodyType {#physicsbodytype}

```ts
export type PhysicsBodyType = 'static' | 'dynamic' | 'kinematic';
```

## PhysicsContactEventSnapshot {#physicscontacteventsnapshot}

```ts
export interface PhysicsContactEventSnapshot {
    bodyAId: string;
    bodyBId: string;
    objectAId: string;
    objectBId: string;
    objectAName: string | null;
    objectBName: string | null;
    phase: PhysicsProviderContactPhase;
    backendId: string;
    stepCount: number;
}
```

关联类型：[`PhysicsProviderContactPhase`](/reference/physics-types#physicsprovidercontactphase)。

## PhysicsDebugLineSnapshot {#physicsdebuglinesnapshot}

```ts
export interface PhysicsDebugLineSnapshot {
    from: [
        number,
        number,
        number
    ];
    to: [
        number,
        number,
        number
    ];
    color: [
        number,
        number,
        number,
        number
    ] | null;
    backendId: string;
    stepCount: number;
}
```

## PhysicsGravityVector {#physicsgravityvector}

```ts
export type PhysicsGravityVector = [
    number,
    number,
    number
];
```

## PhysicsProvider {#physicsprovider}

```ts
export interface PhysicsProvider {
    createWorld?(context: PhysicsProviderWorldContext): void | Promise<void>;
    destroyWorld?(context: PhysicsProviderWorldContext): void | Promise<void>;
    createBody?(context: PhysicsProviderBodyContext): void | Promise<void>;
    syncBodyFromObject?(context: PhysicsProviderBodyContext): void | Promise<void>;
    step?(context: PhysicsProviderStepContext): void | PhysicsProviderStepResult | Promise<void | PhysicsProviderStepResult>;
    disposeBody?(context: PhysicsProviderBodyContext): void | Promise<void>;
}
```

关联类型：[`PhysicsProviderBodyContext`](/reference/physics-types#physicsproviderbodycontext)、[`PhysicsProviderStepContext`](/reference/physics-types#physicsproviderstepcontext)、[`PhysicsProviderStepResult`](/reference/physics-types#physicsproviderstepresult)、[`PhysicsProviderWorldContext`](/reference/physics-types#physicsproviderworldcontext)。

## PhysicsProviderBodyContext {#physicsproviderbodycontext}

```ts
export interface PhysicsProviderBodyContext {
    activeBackend: RenderBackendState;
    worldId: string;
    startCount: number;
    backend: PhysicsWorldBackendBindingSnapshot;
    body: PhysicsBodyRuntimeBindingSnapshot;
}
```

关联类型：[`PhysicsBodyRuntimeBindingSnapshot`](/reference/physics-types#physicsbodyruntimebindingsnapshot)、[`PhysicsWorldBackendBindingSnapshot`](/reference/physics-types#physicsworldbackendbindingsnapshot)、[`RenderBackendState`](/reference/render-types#renderbackendstate)。

## PhysicsProviderBodyState {#physicsproviderbodystate}

```ts
export interface PhysicsProviderBodyState {
    bodyId: string;
    sleeping?: boolean | null;
    moving?: boolean | null;
    ccdEnabled?: boolean | null;
    linearVelocity?: [
        number,
        number,
        number
    ] | null;
    angularVelocity?: [
        number,
        number,
        number
    ] | null;
    material?: PhysicsBodyMaterialSnapshot | null;
    filter?: PhysicsBodyFilterSnapshot | null;
}
```

关联类型：[`PhysicsBodyFilterSnapshot`](/reference/physics-types#physicsbodyfiltersnapshot)、[`PhysicsBodyMaterialSnapshot`](/reference/physics-types#physicsbodymaterialsnapshot)。

## PhysicsProviderBodyTransformUpdate {#physicsproviderbodytransformupdate}

```ts
export interface PhysicsProviderBodyTransformUpdate {
    bodyId: string;
    transform: PhysicsBodyTransformSnapshot;
}
```

关联类型：[`PhysicsBodyTransformSnapshot`](/reference/physics-types#physicsbodytransformsnapshot)。

## PhysicsProviderContactEvent {#physicsprovidercontactevent}

```ts
export interface PhysicsProviderContactEvent {
    bodyAId: string;
    bodyBId: string;
    phase?: PhysicsProviderContactPhase;
}
```

关联类型：[`PhysicsProviderContactPhase`](/reference/physics-types#physicsprovidercontactphase)。

## PhysicsProviderContactPhase {#physicsprovidercontactphase}

```ts
export type PhysicsProviderContactPhase = 'started' | 'persisted' | 'ended';
```

## PhysicsProviderDebugLine {#physicsproviderdebugline}

```ts
export interface PhysicsProviderDebugLine {
    from: [
        number,
        number,
        number
    ];
    to: [
        number,
        number,
        number
    ];
    color?: [
        number,
        number,
        number,
        number
    ] | null;
}
```

## PhysicsProviderStepContext {#physicsproviderstepcontext}

```ts
export interface PhysicsProviderStepContext {
    activeBackend: RenderBackendState;
    worldId: string;
    startCount: number;
    stepCount: number;
    deltaSeconds: number;
    backend: PhysicsWorldBackendBindingSnapshot;
    simulation: PhysicsWorldSimulationSnapshot;
    runtimeBindings: PhysicsBodyRuntimeBindingSnapshot[];
}
```

关联类型：[`PhysicsBodyRuntimeBindingSnapshot`](/reference/physics-types#physicsbodyruntimebindingsnapshot)、[`PhysicsWorldBackendBindingSnapshot`](/reference/physics-types#physicsworldbackendbindingsnapshot)、[`PhysicsWorldSimulationSnapshot`](/reference/physics-types#physicsworldsimulationsnapshot)、[`RenderBackendState`](/reference/render-types#renderbackendstate)。

## PhysicsProviderStepMetrics {#physicsproviderstepmetrics}

```ts
export interface PhysicsProviderStepMetrics {
    totalMs?: number | null;
    collisionDetectionMs?: number | null;
    broadPhaseMs?: number | null;
    narrowPhaseMs?: number | null;
    solverMs?: number | null;
    ccdMs?: number | null;
    islandConstructionMs?: number | null;
    userChangesMs?: number | null;
}
```

## PhysicsProviderStepResult {#physicsproviderstepresult}

```ts
export interface PhysicsProviderStepResult {
    bodyTransforms?: PhysicsProviderBodyTransformUpdate[];
    bodyStates?: PhysicsProviderBodyState[];
    contacts?: PhysicsProviderContactEvent[];
    debugLines?: PhysicsProviderDebugLine[];
    stepMetrics?: PhysicsProviderStepMetrics | null;
}
```

关联类型：[`PhysicsProviderBodyState`](/reference/physics-types#physicsproviderbodystate)、[`PhysicsProviderBodyTransformUpdate`](/reference/physics-types#physicsproviderbodytransformupdate)、[`PhysicsProviderContactEvent`](/reference/physics-types#physicsprovidercontactevent)、[`PhysicsProviderDebugLine`](/reference/physics-types#physicsproviderdebugline)、[`PhysicsProviderStepMetrics`](/reference/physics-types#physicsproviderstepmetrics)。

## PhysicsProviderWorldContext {#physicsproviderworldcontext}

```ts
export interface PhysicsProviderWorldContext {
    activeBackend: RenderBackendState;
    worldId: string;
    startCount: number;
    backend: PhysicsWorldBackendBindingSnapshot;
    simulation: PhysicsWorldSimulationSnapshot;
    registeredBodyCount: number;
    runtimeBindings: PhysicsBodyRuntimeBindingSnapshot[];
}
```

关联类型：[`PhysicsBodyRuntimeBindingSnapshot`](/reference/physics-types#physicsbodyruntimebindingsnapshot)、[`PhysicsWorldBackendBindingSnapshot`](/reference/physics-types#physicsworldbackendbindingsnapshot)、[`PhysicsWorldSimulationSnapshot`](/reference/physics-types#physicsworldsimulationsnapshot)、[`RenderBackendState`](/reference/render-types#renderbackendstate)。

## PhysicsState {#physicsstate}

```ts
export interface PhysicsState {
    activeBackend: RenderBackendState;
    support: RenderFeatureSupportState;
    physicsSupported: boolean;
    registeredBackendCount: number;
    registeredWorldCount: number;
    registeredBodyCount: number;
    activeWorldId: string | null;
    activeBindingCount: number;
    activeRuntimeBindingCount: number;
    backends: PhysicsBackendSnapshot[];
    worlds: PhysicsWorldSnapshot[];
    bodies: PhysicsBodySnapshot[];
}
```

关联类型：[`PhysicsBackendSnapshot`](/reference/physics-types#physicsbackendsnapshot)、[`PhysicsBodySnapshot`](/reference/physics-types#physicsbodysnapshot)、[`PhysicsWorldSnapshot`](/reference/physics-types#physicsworldsnapshot)、[`RenderBackendState`](/reference/render-types#renderbackendstate)、[`RenderFeatureSupportState`](/reference/render-types#renderfeaturesupportstate)。

## PhysicsStepMetricsSnapshot {#physicsstepmetricssnapshot}

```ts
export interface PhysicsStepMetricsSnapshot {
    totalMs: number | null;
    collisionDetectionMs: number | null;
    broadPhaseMs: number | null;
    narrowPhaseMs: number | null;
    solverMs: number | null;
    ccdMs: number | null;
    islandConstructionMs: number | null;
    userChangesMs: number | null;
    backendId: string;
    stepCount: number;
}
```

## PhysicsWorldBackendBindingDefinition {#physicsworldbackendbindingdefinition}

```ts
export interface PhysicsWorldBackendBindingDefinition {
    backendId: string;
    alias?: string | null;
    required?: boolean;
}
```

## PhysicsWorldBackendBindingSnapshot {#physicsworldbackendbindingsnapshot}

```ts
export interface PhysicsWorldBackendBindingSnapshot {
    backendId: string;
    backendLabel: string | null;
    backendKind: PhysicsBackendKind | null;
    alias: string | null;
    required: boolean;
}
```

关联类型：[`PhysicsBackendKind`](/reference/physics-types#physicsbackendkind)。

## PhysicsWorldDefinition {#physicsworlddefinition}

```ts
export interface PhysicsWorldDefinition {
    id: string;
    label?: string | null;
    simulation?: PhysicsWorldSimulationDefinition | null;
    backendBindings?: PhysicsWorldBackendBindingDefinition[];
    start?(context: PhysicsWorldStartContext): void | Promise<void>;
    step?(context: PhysicsWorldStepContext): void | Promise<void>;
    stop?(context: PhysicsWorldStopContext): void | Promise<void>;
}
```

关联类型：[`PhysicsWorldBackendBindingDefinition`](/reference/physics-types#physicsworldbackendbindingdefinition)、[`PhysicsWorldSimulationDefinition`](/reference/physics-types#physicsworldsimulationdefinition)、[`PhysicsWorldStartContext`](/reference/physics-types#physicsworldstartcontext)、[`PhysicsWorldStepContext`](/reference/physics-types#physicsworldstepcontext)、[`PhysicsWorldStopContext`](/reference/physics-types#physicsworldstopcontext)。

## PhysicsWorldSimulationDefinition {#physicsworldsimulationdefinition}

```ts
export interface PhysicsWorldSimulationDefinition {
    gravity?: PhysicsGravityVector;
    fixedTimeStepSeconds?: number | null;
    maxSubSteps?: number | null;
}
```

关联类型：[`PhysicsGravityVector`](/reference/physics-types#physicsgravityvector)。

## PhysicsWorldSimulationSnapshot {#physicsworldsimulationsnapshot}

```ts
export interface PhysicsWorldSimulationSnapshot {
    gravity: PhysicsGravityVector;
    fixedTimeStepSeconds: number | null;
    maxSubSteps: number | null;
}
```

关联类型：[`PhysicsGravityVector`](/reference/physics-types#physicsgravityvector)。

## PhysicsWorldSnapshot {#physicsworldsnapshot}

```ts
export interface PhysicsWorldSnapshot {
    id: string;
    label: string | null;
    status: PhysicsWorldStatus;
    startCount: number;
    stepCount: number;
    registeredBodyCount: number;
    activeBodyCount: number;
    simulation: PhysicsWorldSimulationSnapshot;
    lastStartedAt: number | null;
    lastStoppedAt: number | null;
    lastSteppedAt: number | null;
    lastDurationMs: number | null;
    lastStepDeltaSeconds: number | null;
    lastErrorMessage: string | null;
    boundBackendCount: number;
    boundBackends: PhysicsWorldBackendBindingSnapshot[];
    boundRuntimeBindingCount: number;
    boundRuntimeBindings: PhysicsBodyRuntimeBindingSnapshot[];
    recentContacts: PhysicsContactEventSnapshot[];
    recentDebugLines: PhysicsDebugLineSnapshot[];
    recentStepMetrics: PhysicsStepMetricsSnapshot | null;
}
```

关联类型：[`PhysicsBodyRuntimeBindingSnapshot`](/reference/physics-types#physicsbodyruntimebindingsnapshot)、[`PhysicsContactEventSnapshot`](/reference/physics-types#physicscontacteventsnapshot)、[`PhysicsDebugLineSnapshot`](/reference/physics-types#physicsdebuglinesnapshot)、[`PhysicsStepMetricsSnapshot`](/reference/physics-types#physicsstepmetricssnapshot)、[`PhysicsWorldBackendBindingSnapshot`](/reference/physics-types#physicsworldbackendbindingsnapshot)、[`PhysicsWorldSimulationSnapshot`](/reference/physics-types#physicsworldsimulationsnapshot)、[`PhysicsWorldStatus`](/reference/physics-types#physicsworldstatus)。

## PhysicsWorldStartContext {#physicsworldstartcontext}

```ts
export interface PhysicsWorldStartContext {
    activeBackend: RenderBackendState;
    worldId: string;
    startCount: number;
    registeredBodyCount: number;
    simulation: PhysicsWorldSimulationSnapshot;
    backendBindings: PhysicsWorldBackendBindingSnapshot[];
    bodies: PhysicsBodySnapshot[];
    runtimeBindings: PhysicsBodyRuntimeBindingSnapshot[];
}
```

关联类型：[`PhysicsBodyRuntimeBindingSnapshot`](/reference/physics-types#physicsbodyruntimebindingsnapshot)、[`PhysicsBodySnapshot`](/reference/physics-types#physicsbodysnapshot)、[`PhysicsWorldBackendBindingSnapshot`](/reference/physics-types#physicsworldbackendbindingsnapshot)、[`PhysicsWorldSimulationSnapshot`](/reference/physics-types#physicsworldsimulationsnapshot)、[`RenderBackendState`](/reference/render-types#renderbackendstate)。

## PhysicsWorldStatus {#physicsworldstatus}

```ts
export type PhysicsWorldStatus = 'idle' | 'starting' | 'active' | 'failed';
```

## PhysicsWorldStepContext {#physicsworldstepcontext}

```ts
export interface PhysicsWorldStepContext {
    activeBackend: RenderBackendState;
    worldId: string;
    stepCount: number;
    deltaSeconds: number;
    bodyCount: number;
    simulation: PhysicsWorldSimulationSnapshot;
    backendBindings: PhysicsWorldBackendBindingSnapshot[];
    bodies: PhysicsBodySnapshot[];
    runtimeBindings: PhysicsBodyRuntimeBindingSnapshot[];
}
```

关联类型：[`PhysicsBodyRuntimeBindingSnapshot`](/reference/physics-types#physicsbodyruntimebindingsnapshot)、[`PhysicsBodySnapshot`](/reference/physics-types#physicsbodysnapshot)、[`PhysicsWorldBackendBindingSnapshot`](/reference/physics-types#physicsworldbackendbindingsnapshot)、[`PhysicsWorldSimulationSnapshot`](/reference/physics-types#physicsworldsimulationsnapshot)、[`RenderBackendState`](/reference/render-types#renderbackendstate)。

## PhysicsWorldStopContext {#physicsworldstopcontext}

```ts
export interface PhysicsWorldStopContext {
    activeBackend: RenderBackendState;
    worldId: string;
    startCount: number;
    stepCount: number;
    simulation: PhysicsWorldSimulationSnapshot;
    backendBindings: PhysicsWorldBackendBindingSnapshot[];
    bodies: PhysicsBodySnapshot[];
    runtimeBindings: PhysicsBodyRuntimeBindingSnapshot[];
}
```

关联类型：[`PhysicsBodyRuntimeBindingSnapshot`](/reference/physics-types#physicsbodyruntimebindingsnapshot)、[`PhysicsBodySnapshot`](/reference/physics-types#physicsbodysnapshot)、[`PhysicsWorldBackendBindingSnapshot`](/reference/physics-types#physicsworldbackendbindingsnapshot)、[`PhysicsWorldSimulationSnapshot`](/reference/physics-types#physicsworldsimulationsnapshot)、[`RenderBackendState`](/reference/render-types#renderbackendstate)。

