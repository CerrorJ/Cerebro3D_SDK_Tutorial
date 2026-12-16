---
outline: [2, 2]
---

# TSL · BasicTSLProvider.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/tsl/BasicTSLProvider.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## BasicTSLProvider {#basictslprovider}

```ts
export interface BasicTSLProvider extends TSLProvider {
    getSnapshot(): BasicTSLProviderSnapshot;
}
```

关联类型：[`BasicTSLProviderSnapshot`](/reference/tsl-basic-tslprovider#basictslprovidersnapshot)、[`TSLProvider`](/reference/tsl-types#tslprovider)。

## BasicTSLProviderGraphSnapshot {#basictslprovidergraphsnapshot}

```ts
export interface BasicTSLProviderGraphSnapshot {
    graphId: string;
    graphLabel: string | null;
    activation: number;
    graphNodes: TSLGraphNodeSnapshot[];
    materialBindings: TSLMaterialBindingSnapshot[];
    runtimeBindings: TSLGraphRuntimeBindingSnapshot[];
    materialOverrideCount: number;
    appliedObjectIds: string[];
}
```

关联类型：[`TSLGraphNodeSnapshot`](/reference/tsl-types#tslgraphnodesnapshot)、[`TSLGraphRuntimeBindingSnapshot`](/reference/tsl-types#tslgraphruntimebindingsnapshot)、[`TSLMaterialBindingSnapshot`](/reference/tsl-types#tslmaterialbindingsnapshot)。

## BasicTSLProviderOptions {#basictslprovideroptions}

```ts
export interface BasicTSLProviderOptions {
    compileGraph?(context: TSLProviderGraphContext): void | TSLProviderActivationResult | Promise<void | TSLProviderActivationResult>;
    createMaterialOverride?(context: TSLProviderMaterialOverrideContext): void | Promise<void>;
    applyGraphToObject?(context: TSLProviderApplyContext): void | Promise<void>;
    disposeGraph?(context: TSLProviderDisposeContext): void | Promise<void>;
}
```

关联类型：[`TSLProviderActivationResult`](/reference/tsl-types#tslprovideractivationresult)、[`TSLProviderApplyContext`](/reference/tsl-types#tslproviderapplycontext)、[`TSLProviderDisposeContext`](/reference/tsl-types#tslproviderdisposecontext)、[`TSLProviderGraphContext`](/reference/tsl-types#tslprovidergraphcontext)、[`TSLProviderMaterialOverrideContext`](/reference/tsl-types#tslprovidermaterialoverridecontext)。

## BasicTSLProviderSnapshot {#basictslprovidersnapshot}

```ts
export interface BasicTSLProviderSnapshot {
    activeGraphCount: number;
    graphs: BasicTSLProviderGraphSnapshot[];
}
```

关联类型：[`BasicTSLProviderGraphSnapshot`](/reference/tsl-basic-tslprovider#basictslprovidergraphsnapshot)。

## createBasicTSLProvider {#createbasictslprovider}

```ts
export declare function createBasicTSLProvider(options?: BasicTSLProviderOptions): BasicTSLProvider;
```

关联类型：[`BasicTSLProvider`](/reference/tsl-basic-tslprovider#basictslprovider)、[`BasicTSLProviderOptions`](/reference/tsl-basic-tslprovider#basictslprovideroptions)。

