---
outline: [2, 2]
---

# 资源与缓存 · AssetCacheManager.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/assets/AssetCacheManager.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## AssetCacheResourceKind {#assetcacheresourcekind}

当前资源缓存支持的资源类别。

```ts
export type AssetCacheResourceKind = 'model' | 'texture' | 'environment';
```

## AssetCacheState {#assetcachestate}

资源缓存状态快照。
当前先服务纹理层，并为模型层预留统一 acquire/release 入口。

```ts
export interface AssetCacheState {
    totalEntryCount: number;
    textureEntryCount: number;
    modelEntryCount: number;
    environmentEntryCount: number;
    pendingEntryCount: number;
    failedEntryCount: number;
    failedTextureEntryCount: number;
    failedModelEntryCount: number;
    failedEnvironmentEntryCount: number;
}
```

