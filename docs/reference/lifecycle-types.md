---
outline: [2, 2]
---

# 生命周期 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/lifecycle/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## LifecyclePhase {#lifecyclephase}

引擎模块生命周期阶段。

```ts
export type LifecyclePhase = 'register' | 'init' | 'start' | 'update' | 'dispose';
```

