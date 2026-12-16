---
outline: [2, 2]
---

# 动画 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/animation/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## AnimationActiveClipSnapshot {#animationactiveclipsnapshot}

```ts
export interface AnimationActiveClipSnapshot {
    objectId: string;
    objectName: string | null;
    clipName: string;
    duration: number;
    timeSeconds: number;
    loop: AnimationLoopMode;
    clampWhenFinished: boolean;
    speed: number;
    paused: boolean;
}
```

关联类型：[`AnimationLoopMode`](/reference/animation-types#animationloopmode)。

## AnimationClipSnapshot {#animationclipsnapshot}

对外暴露的动画片段快照。

```ts
export interface AnimationClipSnapshot {
    name: string;
    duration: number;
    playing: boolean;
    paused: boolean;
}
```

## AnimationEventPayload {#animationeventpayload}

动画生命周期事件载荷。

```ts
export interface AnimationEventPayload extends AnimationActiveClipSnapshot {
}
```

关联类型：[`AnimationActiveClipSnapshot`](/reference/animation-types#animationactiveclipsnapshot)。

## AnimationLoopMode {#animationloopmode}

稳定的动画循环模式。

```ts
export type AnimationLoopMode = 'repeat' | 'once' | 'pingpong';
```

## AnimationPlaybackOptions {#animationplaybackoptions}

播放动画时可选的增强控制参数。

```ts
export interface AnimationPlaybackOptions {
    loop?: AnimationLoopMode;
    speed?: number;
    clampWhenFinished?: boolean;
    startAtSeconds?: number;
    fadeInSeconds?: number;
    transitionSeconds?: number;
}
```

关联类型：[`AnimationLoopMode`](/reference/animation-types#animationloopmode)。

## AnimationRandomTransitionMode {#animationrandomtransitionmode}

随机过渡时使用的稳定策略。
- `avoid-current`: 优先避开当前活动 clip。
- `allow-current`: 允许回到当前活动 clip。
- `idle-only`: 优先只在非 playing / 非 paused 的空闲 clip 中随机。

```ts
export type AnimationRandomTransitionMode = 'avoid-current' | 'allow-current' | 'idle-only';
```

## AnimationRandomTransitionOptions {#animationrandomtransitionoptions}

随机过渡到另一段 clip 时使用的参数。

```ts
export interface AnimationRandomTransitionOptions extends AnimationTransitionOptions {
    mode?: AnimationRandomTransitionMode;
    allowCurrentClip?: boolean;
}
```

关联类型：[`AnimationRandomTransitionMode`](/reference/animation-types#animationrandomtransitionmode)、[`AnimationTransitionOptions`](/reference/animation-types#animationtransitionoptions)。

## AnimationSequenceEventPayload {#animationsequenceeventpayload}

动画序列生命周期事件载荷。
`sequenceIteration` 表示当前正在执行或刚完成的第几轮序列，起始为 1。

```ts
export interface AnimationSequenceEventPayload extends AnimationSequenceSnapshot {
    sequenceIteration: number;
}
```

关联类型：[`AnimationSequenceSnapshot`](/reference/animation-types#animationsequencesnapshot)。

## AnimationSequenceMode {#animationsequencemode}

动画序列播放模式。
- `once`: 依次播放完一轮后结束。
- `repeat-sequence`: 播放到最后一段后重新从头开始。

```ts
export type AnimationSequenceMode = 'once' | 'repeat-sequence';
```

## AnimationSequenceOptions {#animationsequenceoptions}

动画序列编排选项。

```ts
export interface AnimationSequenceOptions extends Omit<AnimationPlaybackOptions, 'loop' | 'clampWhenFinished' | 'startAtSeconds'> {
    mode?: AnimationSequenceMode;
    clampWhenFinished?: boolean;
    startAtSeconds?: number;
    iterationCount?: number;
}
```

关联类型：[`AnimationPlaybackOptions`](/reference/animation-types#animationplaybackoptions)、[`AnimationSequenceMode`](/reference/animation-types#animationsequencemode)。

## AnimationSequenceSnapshot {#animationsequencesnapshot}

当前活动中的动画序列快照。

```ts
export interface AnimationSequenceSnapshot {
    objectId: string;
    objectName: string | null;
    clipNames: string[];
    currentStepIndex: number;
    currentClipName: string;
    sequenceIteration: number;
    iterationCount: number | null;
    mode: AnimationSequenceMode;
    clampWhenFinished: boolean;
}
```

关联类型：[`AnimationSequenceMode`](/reference/animation-types#animationsequencemode)。

## AnimationState {#animationstate}

对外暴露的动画运行状态。

```ts
export interface AnimationState {
    registeredObjectCount: number;
    playingObjectCount: number;
    pausedObjectCount: number;
    activeActionCount: number;
    transitionCount: number;
    sequenceCount: number;
    activeClips: AnimationActiveClipSnapshot[];
    activeTransitions: AnimationTransitionSnapshot[];
    activeSequences: AnimationSequenceSnapshot[];
}
```

关联类型：[`AnimationActiveClipSnapshot`](/reference/animation-types#animationactiveclipsnapshot)、[`AnimationSequenceSnapshot`](/reference/animation-types#animationsequencesnapshot)、[`AnimationTransitionSnapshot`](/reference/animation-types#animationtransitionsnapshot)。

## AnimationTransitionEventPayload {#animationtransitioneventpayload}

动画过渡开始事件载荷。

```ts
export interface AnimationTransitionEventPayload {
    objectId: string;
    objectName: string | null;
    fromClipName: string;
    toClipName: string;
    fromTimeSeconds: number;
    transitionSeconds: number;
}
```

## AnimationTransitionOptions {#animationtransitionoptions}

显式过渡到另一段 clip 时使用的参数。

```ts
export interface AnimationTransitionOptions extends AnimationPlaybackOptions {
    transitionSeconds: number;
}
```

关联类型：[`AnimationPlaybackOptions`](/reference/animation-types#animationplaybackoptions)。

## AnimationTransitionSnapshot {#animationtransitionsnapshot}

当前活动中的动画过渡快照。

```ts
export interface AnimationTransitionSnapshot {
    objectId: string;
    objectName: string | null;
    fromClipName: string;
    toClipName: string;
    remainingSeconds: number;
    transitionSeconds: number;
    progress: number;
}
```

