---
outline: [2, 2]
---

# Physics · BasicPhysicsProvider.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/physics/BasicPhysicsProvider.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## BasicPhysicsProviderOptions {#basicphysicsprovideroptions}

```ts
export interface BasicPhysicsProviderOptions {
    initialVelocity?: [
        number,
        number,
        number
    ];
}
```

## createBasicPhysicsProvider {#createbasicphysicsprovider}

```ts
export declare function createBasicPhysicsProvider(options?: BasicPhysicsProviderOptions): PhysicsProvider;
```

关联类型：[`BasicPhysicsProviderOptions`](/reference/physics-basic-physics-provider#basicphysicsprovideroptions)、[`PhysicsProvider`](/reference/physics-types#physicsprovider)。

