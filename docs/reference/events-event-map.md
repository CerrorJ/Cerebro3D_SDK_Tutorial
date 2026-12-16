---
outline: [2, 2]
---

# 事件 · event-map.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/events/event-map.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## DiagnosticEventPayload {#diagnosticeventpayload}

诊断事件总线载荷。

```ts
export interface DiagnosticEventPayload {
    level: LogLevel;
    module: string;
    message: string;
    code?: string;
    context?: DiagnosticContext;
}
```

关联类型：[`DiagnosticContext`](/reference/diagnostics-types#diagnosticcontext)、[`LogLevel`](/reference/diagnostics-types#loglevel)。

## EngineEventMap {#engineeventmap}

Core 对外事件映射表。
每个键对应一个事件名，元组参数表示监听器收到的参数列表。

```ts
export interface EngineEventMap {
    renderContextLost: [
        payload: {
            backend: 'webgl' | 'webgpu';
            message: string;
        }
    ];
    renderLoopFailed: [
        payload: {
            message: string;
        }
    ];
    resize: [
        width: number,
        height: number
    ];
    frameTick: [
        payload: FrameTickPayload
    ];
    beforeRender: [
    ];
    afterRender: [
    ];
    sceneGraphChanged: [
    ];
    modelBoundsCalculated: [
        payload: ModelBoundsPayload
    ];
    modelLoadStart: [
        payload: ModelLoadStartPayload
    ];
    modelLoadProgress: [
        payload: ModelLoadProgressPayload
    ];
    modelLoadError: [
        payload: ModelLoadErrorPayload
    ];
    objectHovered: [
        payload: InteractionHitSnapshot | null
    ];
    objectClicked: [
        payload: InteractionHitSnapshot | null
    ];
    objectDoubleClicked: [
        payload: InteractionHitSnapshot | null
    ];
    selectionChanged: [
        payload: SelectionSnapshot | null
    ];
    animationStarted: [
        payload: AnimationEventPayload
    ];
    animationTransitionStarted: [
        payload: AnimationTransitionEventPayload
    ];
    animationTransitionCompleted: [
        payload: AnimationTransitionEventPayload
    ];
    animationPaused: [
        payload: AnimationEventPayload
    ];
    animationResumed: [
        payload: AnimationEventPayload
    ];
    animationStopped: [
        payload: AnimationEventPayload
    ];
    animationFinished: [
        payload: AnimationEventPayload
    ];
    animationSequenceStarted: [
        payload: AnimationSequenceEventPayload
    ];
    animationSequenceStepChanged: [
        payload: AnimationSequenceEventPayload
    ];
    animationSequenceCompleted: [
        payload: AnimationSequenceEventPayload
    ];
    diagnostic: [
        payload: DiagnosticEventPayload
    ];
}
```

关联类型：[`AnimationEventPayload`](/reference/animation-types#animationeventpayload)、[`AnimationSequenceEventPayload`](/reference/animation-types#animationsequenceeventpayload)、[`AnimationTransitionEventPayload`](/reference/animation-types#animationtransitioneventpayload)、[`DiagnosticEventPayload`](/reference/events-event-map#diagnosticeventpayload)、[`FrameTickPayload`](/reference/time-types#frametickpayload)、[`InteractionHitSnapshot`](/reference/interaction-types#interactionhitsnapshot)、[`ModelBoundsPayload`](/reference/events-event-map#modelboundspayload)、[`ModelLoadErrorPayload`](/reference/events-event-map#modelloaderrorpayload)、[`ModelLoadProgressPayload`](/reference/events-event-map#modelloadprogresspayload)、[`ModelLoadStartPayload`](/reference/events-event-map#modelloadstartpayload)、[`SelectionSnapshot`](/reference/interaction-types#selectionsnapshot)。

## ModelBoundsPayload {#modelboundspayload}

模型包围盒计算结果。

```ts
export interface ModelBoundsPayload {
    box: Box3;
    center: Vector3;
    size: Vector3;
    maxDim: number;
}
```

## ModelLoadErrorPayload {#modelloaderrorpayload}

模型加载失败事件载荷。

```ts
export interface ModelLoadErrorPayload {
    url: string;
    error?: unknown;
}
```

## ModelLoadProgressPayload {#modelloadprogresspayload}

模型加载进度事件载荷。

```ts
export interface ModelLoadProgressPayload extends ModelLoadStartPayload {
    progress: number;
}
```

关联类型：[`ModelLoadStartPayload`](/reference/events-event-map#modelloadstartpayload)。

## ModelLoadStartPayload {#modelloadstartpayload}

模型加载开始事件载荷。

```ts
export interface ModelLoadStartPayload {
    url: string;
    itemsLoaded: number;
    itemsTotal: number;
}
```

