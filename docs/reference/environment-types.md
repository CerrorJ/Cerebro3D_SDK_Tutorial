---
outline: [2, 2]
---

# 环境 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/environment/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## EnvironmentState {#environmentstate}

环境状态快照。
当前阶段支持 background / environment 分离，并为 HDRI / PMREM 提供稳定语义。

```ts
export interface EnvironmentState {
    backgroundColor: string | null;
    backgroundMapUrl: string | null;
    environmentMapUrl: string | null;
    backgroundIntensity: number;
    environmentIntensity: number;
    backgroundRotationDegrees: number;
    environmentRotationDegrees: number;
    support: RenderFeatureSupportState;
    pmremSupported: boolean;
    usesPmrem: boolean;
    cachedEnvironmentCount: number;
}
```

关联类型：[`RenderFeatureSupportState`](/reference/render-types#renderfeaturesupportstate)。

