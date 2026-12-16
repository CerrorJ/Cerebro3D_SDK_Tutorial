---
outline: [2, 2]
---

# 引擎配置 · feature-types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/config/feature-types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## FeatureConfig {#featureconfig}

面向双后端能力治理的最小 feature 配置骨架。

```ts
export interface FeatureConfig {
    environment: FeatureToggleConfig;
    postprocessing: FeatureToggleConfig;
    shadow: FeatureToggleConfig;
    webgpuPostfx: FeatureToggleConfig;
    xr: FeatureToggleConfig;
    physics: FeatureToggleConfig;
}
```

关联类型：[`FeatureToggleConfig`](/reference/config-feature-types#featuretoggleconfig)。

## FeatureName {#featurename}

```ts
export type FeatureName = keyof FeatureConfig;
```

关联类型：[`FeatureConfig`](/reference/config-feature-types#featureconfig)。

## FeatureToggleConfig {#featuretoggleconfig}

单个功能分区的最小配置骨架。
当前仅承接显式启用开关，为后续灰度与后端门控预留稳定入口。

```ts
export interface FeatureToggleConfig {
    enabled: boolean;
}
```

