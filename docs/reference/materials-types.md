---
outline: [2, 2]
---

# 材质 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/materials/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## MaterialOverrideSnapshot {#materialoverridesnapshot}

单个材质覆盖快照。
只暴露稳定的业务语义，不直接暴露 Three.js 材质实例。

```ts
export interface MaterialOverrideSnapshot {
    objectId: string;
    name: string | null;
    color: string | null;
    wireframe: boolean | null;
}
```

## MaterialState {#materialstate}

当前材质层状态快照。

```ts
export interface MaterialState {
    activeOverrideCount: number;
    overrides: MaterialOverrideSnapshot[];
}
```

关联类型：[`MaterialOverrideSnapshot`](/reference/materials-types#materialoverridesnapshot)。

