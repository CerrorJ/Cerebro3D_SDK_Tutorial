---
outline: [2, 2]
---

# engine.animation

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[动画播放与编排操作教程](/guide/animation)，再查阅下列签名。完整接口：[`AnimationFacade`](/reference/core-facades#animationfacade)。

## state {#state}

当前动画状态快照。

```ts
readonly state: Readonly<AnimationState>;
```

输入/输出类型：[`AnimationState`](/reference/animation-types#animationstate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## listClipsByName {#listclipsbyname}

按名称列出对象上的动画片段。

```ts
listClipsByName(name: string): AnimationClipSnapshot[];
```

输入/输出类型：[`AnimationClipSnapshot`](/reference/animation-types#animationclipsnapshot)。

## listSelectionClips {#listselectionclips}

列出当前选中对象上的动画片段。

```ts
listSelectionClips(): AnimationClipSnapshot[];
```

输入/输出类型：[`AnimationClipSnapshot`](/reference/animation-types#animationclipsnapshot)。

## playClipByName {#playclipbyname}

按名称播放对象上的动画片段；未指定名称时默认播放第一个。

```ts
playClipByName(name: string, clipName?: string, options?: AnimationPlaybackOptions): boolean;
```

输入/输出类型：[`AnimationPlaybackOptions`](/reference/animation-types#animationplaybackoptions)。

## playSequenceByName {#playsequencebyname}

按名称按顺序播放对象上的一组动画片段。

```ts
playSequenceByName(name: string, clipNames: string[], options?: AnimationSequenceOptions): boolean;
```

输入/输出类型：[`AnimationSequenceOptions`](/reference/animation-types#animationsequenceoptions)。

## transitionClipByName {#transitionclipbyname}

按名称以显式过渡语义切到目标动画片段。

```ts
transitionClipByName(name: string, clipName: string, options: AnimationTransitionOptions): boolean;
```

输入/输出类型：[`AnimationTransitionOptions`](/reference/animation-types#animationtransitionoptions)。

## transitionToRandomClipByName {#transitiontorandomclipbyname}

以显式过渡语义随机切到指定对象上的另一段动画片段。
支持通过 `mode` 指定避开当前 clip、允许当前 clip 或仅在空闲 clip 中随机。

```ts
transitionToRandomClipByName(name: string, options: AnimationRandomTransitionOptions): boolean;
```

输入/输出类型：[`AnimationRandomTransitionOptions`](/reference/animation-types#animationrandomtransitionoptions)。

## playSelectionClip {#playselectionclip}

播放当前选中对象上的动画片段；未指定名称时默认播放第一个。

```ts
playSelectionClip(clipName?: string, options?: AnimationPlaybackOptions): boolean;
```

输入/输出类型：[`AnimationPlaybackOptions`](/reference/animation-types#animationplaybackoptions)。

## playSelectionSequence {#playselectionsequence}

按当前列表顺序播放当前选中对象上的一组动画片段。

```ts
playSelectionSequence(clipNames: string[], options?: AnimationSequenceOptions): boolean;
```

输入/输出类型：[`AnimationSequenceOptions`](/reference/animation-types#animationsequenceoptions)。

## transitionSelectionClip {#transitionselectionclip}

以显式过渡语义切到当前选中对象上的目标动画片段。

```ts
transitionSelectionClip(clipName: string, options: AnimationTransitionOptions): boolean;
```

输入/输出类型：[`AnimationTransitionOptions`](/reference/animation-types#animationtransitionoptions)。

## transitionToNextSelectionClip {#transitiontonextselectionclip}

以显式过渡语义切到当前选中对象上的下一段动画片段。

```ts
transitionToNextSelectionClip(options: AnimationTransitionOptions): boolean;
```

输入/输出类型：[`AnimationTransitionOptions`](/reference/animation-types#animationtransitionoptions)。

## transitionToPreviousSelectionClip {#transitiontopreviousselectionclip}

以显式过渡语义切到当前选中对象上的上一段动画片段。

```ts
transitionToPreviousSelectionClip(options: AnimationTransitionOptions): boolean;
```

输入/输出类型：[`AnimationTransitionOptions`](/reference/animation-types#animationtransitionoptions)。

## transitionToRandomSelectionClip {#transitiontorandomselectionclip}

以显式过渡语义随机切到当前选中对象上的另一段动画片段。
支持通过 `mode` 指定避开当前 clip、允许当前 clip 或仅在空闲 clip 中随机。

```ts
transitionToRandomSelectionClip(options: AnimationRandomTransitionOptions): boolean;
```

输入/输出类型：[`AnimationRandomTransitionOptions`](/reference/animation-types#animationrandomtransitionoptions)。

## pauseByName {#pausebyname}

```ts
pauseByName(name: string): boolean;
```

## pauseSelection {#pauseselection}

```ts
pauseSelection(): boolean;
```

## pauseAll {#pauseall}

```ts
pauseAll(): void;
```

## resumeByName {#resumebyname}

```ts
resumeByName(name: string): boolean;
```

## resumeSelection {#resumeselection}

```ts
resumeSelection(): boolean;
```

## resumeAll {#resumeall}

```ts
resumeAll(): void;
```

## stopByName {#stopbyname}

按名称停止对象上的动画。

```ts
stopByName(name: string): boolean;
```

## stopSelection {#stopselection}

停止当前选中对象上的动画。

```ts
stopSelection(): boolean;
```

## stopAll {#stopall}

停止全部动画。

```ts
stopAll(): void;
```

