---
outline: [2, 2]
---

# Physics · RapierPhysicsProvider.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/physics/RapierPhysicsProvider.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## createRapierPhysicsProvider {#createrapierphysicsprovider}

```ts
export declare function createRapierPhysicsProvider(options?: RapierPhysicsProviderOptions): PhysicsProvider;
```

关联类型：[`PhysicsProvider`](/reference/physics-types#physicsprovider)、[`RapierPhysicsProviderOptions`](/reference/physics-rapier-physics-provider#rapierphysicsprovideroptions)。

## RapierPhysicsProviderOptions {#rapierphysicsprovideroptions}

```ts
export interface RapierPhysicsProviderOptions {
    defaultShape?: PhysicsBodyShapeSnapshot;
}
```

关联类型：[`PhysicsBodyShapeSnapshot`](/reference/physics-types#physicsbodyshapesnapshot)。

