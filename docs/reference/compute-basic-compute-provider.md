---
outline: [2, 2]
---

# Compute · BasicComputeProvider.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/compute/BasicComputeProvider.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## BasicComputeProviderOptions {#basiccomputeprovideroptions}

```ts
export interface BasicComputeProviderOptions {
    dispatch?(context: ComputeProviderDispatchContext): void | ComputeProviderDispatchResult | Promise<void | ComputeProviderDispatchResult>;
}
```

关联类型：[`ComputeProviderDispatchContext`](/reference/compute-types#computeproviderdispatchcontext)、[`ComputeProviderDispatchResult`](/reference/compute-types#computeproviderdispatchresult)。

## createBasicComputeProvider {#createbasiccomputeprovider}

```ts
export declare function createBasicComputeProvider(options?: BasicComputeProviderOptions): ComputeProvider;
```

关联类型：[`BasicComputeProviderOptions`](/reference/compute-basic-compute-provider#basiccomputeprovideroptions)、[`ComputeProvider`](/reference/compute-types#computeprovider)。

