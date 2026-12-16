---
outline: [2, 2]
---

# TSL · ThreeTSLProvider.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/tsl/ThreeTSLProvider.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## createThreeTSLProvider {#createthreetslprovider}

Use real Three.js node materials with the SDK's scoped lifecycle and rollback.

```ts
export declare function createThreeTSLProvider(options: ThreeTSLProviderOptions): ThreeTSLProvider;
```

关联类型：[`ThreeTSLProvider`](/reference/tsl-three-tslprovider#threetslprovider)、[`ThreeTSLProviderOptions`](/reference/tsl-three-tslprovider#threetslprovideroptions)。

## ThreeTSLProvider {#threetslprovider}

```ts
export interface ThreeTSLProvider extends TSLProvider {
    getSnapshot(): ThreeTSLProviderSnapshot;
}
```

关联类型：[`TSLProvider`](/reference/tsl-types#tslprovider)、[`ThreeTSLProviderSnapshot`](/reference/tsl-three-tslprovider#threetslprovidersnapshot)。

## ThreeTSLProviderOptions {#threetslprovideroptions}

```ts
export interface ThreeTSLProviderOptions {
    createMaterial(context: TSLProviderMaterialOverrideContext): NodeMaterial | Promise<NodeMaterial>;
}
```

关联类型：[`TSLProviderMaterialOverrideContext`](/reference/tsl-types#tslprovidermaterialoverridecontext)。

## ThreeTSLProviderSnapshot {#threetslprovidersnapshot}

```ts
export interface ThreeTSLProviderSnapshot {
    activeGraphCount: number;
    materialTemplateCount: number;
}
```

