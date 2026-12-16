---
outline: [2, 2]
---

# XR · BasicXRRuntimeProvider.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/xr/BasicXRRuntimeProvider.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## BasicXRRuntimeProvider {#basicxrruntimeprovider}

```ts
export interface BasicXRRuntimeProvider extends XRRuntimeProvider {
    getSnapshot(): BasicXRRuntimeProviderSnapshot;
}
```

关联类型：[`BasicXRRuntimeProviderSnapshot`](/reference/xr-basic-xrruntime-provider#basicxrruntimeprovidersnapshot)、[`XRRuntimeProvider`](/reference/xr-types#xrruntimeprovider)。

## BasicXRRuntimeProviderOptions {#basicxrruntimeprovideroptions}

```ts
export interface BasicXRRuntimeProviderOptions {
    requestSession?(context: XRProviderSessionContext): void | XRProviderStartResult | Promise<void | XRProviderStartResult>;
    resolveReferenceSpace?(context: XRProviderRuntimeBindingContext): void | Promise<void>;
    resolveInputSource?(context: XRProviderRuntimeBindingContext): void | Promise<void>;
    createHitTestSource?(context: XRProviderRuntimeBindingContext): void | Promise<void>;
    disposeRuntimeBinding?(context: XRProviderRuntimeBindingContext): void | Promise<void>;
    endSession?(context: XRProviderSessionContext): void | Promise<void>;
}
```

关联类型：[`XRProviderRuntimeBindingContext`](/reference/xr-types#xrproviderruntimebindingcontext)、[`XRProviderSessionContext`](/reference/xr-types#xrprovidersessioncontext)、[`XRProviderStartResult`](/reference/xr-types#xrproviderstartresult)。

## BasicXRRuntimeProviderSessionSnapshot {#basicxrruntimeprovidersessionsnapshot}

```ts
export interface BasicXRRuntimeProviderSessionSnapshot {
    sessionId: string;
    sessionLabel: string | null;
    mode: XRProviderSessionContext['mode'];
    startCount: number;
    capabilityBindings: XRSessionCapabilityBindingSnapshot[];
    runtimeBindings: XRSessionRuntimeBindingSnapshot[];
    resolvedRuntimeBindingIds: string[];
    ended: boolean;
}
```

关联类型：[`XRProviderSessionContext`](/reference/xr-types#xrprovidersessioncontext)、[`XRSessionCapabilityBindingSnapshot`](/reference/xr-types#xrsessioncapabilitybindingsnapshot)、[`XRSessionRuntimeBindingSnapshot`](/reference/xr-types#xrsessionruntimebindingsnapshot)。

## BasicXRRuntimeProviderSnapshot {#basicxrruntimeprovidersnapshot}

```ts
export interface BasicXRRuntimeProviderSnapshot {
    activeSessionCount: number;
    sessions: BasicXRRuntimeProviderSessionSnapshot[];
}
```

关联类型：[`BasicXRRuntimeProviderSessionSnapshot`](/reference/xr-basic-xrruntime-provider#basicxrruntimeprovidersessionsnapshot)。

## createBasicXRRuntimeProvider {#createbasicxrruntimeprovider}

```ts
export declare function createBasicXRRuntimeProvider(options?: BasicXRRuntimeProviderOptions): BasicXRRuntimeProvider;
```

关联类型：[`BasicXRRuntimeProvider`](/reference/xr-basic-xrruntime-provider#basicxrruntimeprovider)、[`BasicXRRuntimeProviderOptions`](/reference/xr-basic-xrruntime-provider#basicxrruntimeprovideroptions)。

