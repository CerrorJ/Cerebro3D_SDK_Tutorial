---
outline: [2, 2]
---

# XR · WebXRRuntimeProvider.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/xr/WebXRRuntimeProvider.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## createWebXRRuntimeProvider {#createwebxrruntimeprovider}

```ts
export declare function createWebXRRuntimeProvider(options: WebXRRuntimeProviderOptions): XRRuntimeProvider;
```

关联类型：[`WebXRRuntimeProviderOptions`](/reference/xr-web-xrruntime-provider#webxrruntimeprovideroptions)、[`XRRuntimeProvider`](/reference/xr-types#xrruntimeprovider)。

## NativeWebXRRuntime {#nativewebxrruntime}

Native XRSystem request surface, preserving the native session return type.

```ts
export interface NativeWebXRRuntime {
    requestSession(mode: XRSessionMode, options?: WebXRRuntimeSessionInit): Promise<NativeWebXRSession>;
}
```

关联类型：[`NativeWebXRSession`](/reference/xr-web-xrruntime-provider#nativewebxrsession)、[`WebXRRuntimeSessionInit`](/reference/xr-web-xrruntime-provider#webxrruntimesessioninit)、[`XRSessionMode`](/reference/xr-types#xrsessionmode)。

## NativeWebXRSession {#nativewebxrsession}

```ts
export type NativeWebXRSession = NonNullable<ReturnType<WebGLRenderer['xr']['getSession']>>;
```

## WebXRRuntime {#webxrruntime}

```ts
export interface WebXRRuntime {
    requestSession(mode: XRSessionMode, options?: WebXRRuntimeSessionInit): Promise<WebXRRuntimeSession>;
}
```

关联类型：[`WebXRRuntimeSession`](/reference/xr-web-xrruntime-provider#webxrruntimesession)、[`WebXRRuntimeSessionInit`](/reference/xr-web-xrruntime-provider#webxrruntimesessioninit)、[`XRSessionMode`](/reference/xr-types#xrsessionmode)。

## WebXRRuntimeHitTestSource {#webxrruntimehittestsource}

```ts
export interface WebXRRuntimeHitTestSource {
    cancel?(): void;
}
```

## WebXRRuntimeHitTestSourceOptions {#webxrruntimehittestsourceoptions}

```ts
export interface WebXRRuntimeHitTestSourceOptions {
    space: WebXRRuntimeReferenceSpace;
    entityTypes?: string[];
}
```

关联类型：[`WebXRRuntimeReferenceSpace`](/reference/xr-web-xrruntime-provider#webxrruntimereferencespace)。

## WebXRRuntimeInputSource {#webxrruntimeinputsource}

```ts
export interface WebXRRuntimeInputSource {
    handedness?: string;
    targetRayMode?: string;
    profiles?: string[];
}
```

## WebXRRuntimeProviderOptions {#webxrruntimeprovideroptions}

```ts
export interface WebXRRuntimeProviderOptions {
    xr: WebXRRuntime | NativeWebXRRuntime | (() => WebXRRuntime | NativeWebXRRuntime | null);
    renderLoopProbe?: boolean | WebXRRuntimeRenderLoopProbeOptions;
    sessionInit?: WebXRRuntimeSessionInit | ((context: XRProviderSessionContext) => WebXRRuntimeSessionInit | undefined);
    requestSession?(context: XRProviderSessionContext, runtime: WebXRRuntimeProviderSessionRuntime): void | XRProviderStartResult | Promise<void | XRProviderStartResult>;
    resolveReferenceSpace?(context: XRProviderRuntimeBindingContext, runtime: WebXRRuntimeProviderSessionRuntime, referenceSpace: WebXRRuntimeReferenceSpace): void | Promise<void>;
    resolveInputSource?(context: XRProviderRuntimeBindingContext, runtime: WebXRRuntimeProviderSessionRuntime, inputSource: WebXRRuntimeInputSource | null): void | Promise<void>;
    createHitTestSource?(context: XRProviderRuntimeBindingContext, runtime: WebXRRuntimeProviderSessionRuntime, hitTestSource: WebXRRuntimeHitTestSource): void | Promise<void>;
    disposeRuntimeBinding?(context: XRProviderRuntimeBindingContext, runtime: WebXRRuntimeProviderSessionRuntime): void | Promise<void>;
    endSession?(context: XRProviderSessionContext, runtime: WebXRRuntimeProviderSessionRuntime): void | Promise<void>;
}
```

关联类型：[`NativeWebXRRuntime`](/reference/xr-web-xrruntime-provider#nativewebxrruntime)、[`WebXRRuntime`](/reference/xr-web-xrruntime-provider#webxrruntime)、[`WebXRRuntimeHitTestSource`](/reference/xr-web-xrruntime-provider#webxrruntimehittestsource)、[`WebXRRuntimeInputSource`](/reference/xr-web-xrruntime-provider#webxrruntimeinputsource)、[`WebXRRuntimeProviderSessionRuntime`](/reference/xr-web-xrruntime-provider#webxrruntimeprovidersessionruntime)、[`WebXRRuntimeReferenceSpace`](/reference/xr-web-xrruntime-provider#webxrruntimereferencespace)、[`WebXRRuntimeRenderLoopProbeOptions`](/reference/xr-web-xrruntime-provider#webxrruntimerenderloopprobeoptions)、[`WebXRRuntimeSessionInit`](/reference/xr-web-xrruntime-provider#webxrruntimesessioninit)、[`XRProviderRuntimeBindingContext`](/reference/xr-types#xrproviderruntimebindingcontext)、[`XRProviderSessionContext`](/reference/xr-types#xrprovidersessioncontext)、[`XRProviderStartResult`](/reference/xr-types#xrproviderstartresult)。

## WebXRRuntimeProviderSessionRuntime {#webxrruntimeprovidersessionruntime}

```ts
export interface WebXRRuntimeProviderSessionRuntime {
    session: WebXRRuntimeSession;
    referenceSpaces: Map<string, WebXRRuntimeReferenceSpace>;
    inputSources: Map<string, WebXRRuntimeInputSource | null>;
    hitTestSources: Map<string, WebXRRuntimeHitTestSource>;
}
```

关联类型：[`WebXRRuntimeHitTestSource`](/reference/xr-web-xrruntime-provider#webxrruntimehittestsource)、[`WebXRRuntimeInputSource`](/reference/xr-web-xrruntime-provider#webxrruntimeinputsource)、[`WebXRRuntimeReferenceSpace`](/reference/xr-web-xrruntime-provider#webxrruntimereferencespace)、[`WebXRRuntimeSession`](/reference/xr-web-xrruntime-provider#webxrruntimesession)。

## WebXRRuntimeReferenceSpace {#webxrruntimereferencespace}

```ts
export interface WebXRRuntimeReferenceSpace {
}
```

## WebXRRuntimeRenderLoopProbeOptions {#webxrruntimerenderloopprobeoptions}

```ts
export interface WebXRRuntimeRenderLoopProbeOptions {
    timeoutMs?: number;
}
```

## WebXRRuntimeSession {#webxrruntimesession}

```ts
export interface WebXRRuntimeSession {
    inputSources?: Iterable<WebXRRuntimeInputSource> | WebXRRuntimeInputSource[];
    requestReferenceSpace?(type: string): Promise<WebXRRuntimeReferenceSpace>;
    requestHitTestSource?(options: WebXRRuntimeHitTestSourceOptions): Promise<WebXRRuntimeHitTestSource>;
    requestAnimationFrame?(callback: (time: number, frame: unknown) => void): number;
    cancelAnimationFrame?(handle: number): void;
    end?(): void | Promise<void>;
}
```

关联类型：[`WebXRRuntimeHitTestSource`](/reference/xr-web-xrruntime-provider#webxrruntimehittestsource)、[`WebXRRuntimeHitTestSourceOptions`](/reference/xr-web-xrruntime-provider#webxrruntimehittestsourceoptions)、[`WebXRRuntimeInputSource`](/reference/xr-web-xrruntime-provider#webxrruntimeinputsource)、[`WebXRRuntimeReferenceSpace`](/reference/xr-web-xrruntime-provider#webxrruntimereferencespace)。

## WebXRRuntimeSessionInit {#webxrruntimesessioninit}

```ts
export interface WebXRRuntimeSessionInit {
    requiredFeatures?: string[];
    optionalFeatures?: string[];
}
```

