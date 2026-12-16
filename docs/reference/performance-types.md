---
outline: [2, 2]
---

# 性能 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/performance/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## PerformanceProfilerState {#performanceprofilerstate}

```ts
export interface PerformanceProfilerState {
    frameCount: number;
    renderedFrameCount: number;
    lastDeltaSeconds: number | null;
    averageDeltaSeconds: number | null;
    estimatedFps: number | null;
    lastFrameAt: number | null;
    lastRenderAt: number | null;
    renderInfo: PerformanceRenderInfoSnapshot;
}
```

关联类型：[`PerformanceRenderInfoSnapshot`](/reference/performance-types#performancerenderinfosnapshot)。

## PerformanceRenderInfoSnapshot {#performancerenderinfosnapshot}

```ts
export interface PerformanceRenderInfoSnapshot {
    calls: number | null;
    triangles: number | null;
    points: number | null;
    lines: number | null;
    geometries: number | null;
    textures: number | null;
}
```

