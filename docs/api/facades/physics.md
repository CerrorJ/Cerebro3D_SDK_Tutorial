---
outline: [2, 2]
---

# engine.physics

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[物理模拟操作教程](/advanced/physics)，再查阅下列签名。完整接口：[`PhysicsFacade`](/reference/core-facades#physicsfacade)。

## state {#state}

当前 physics 状态快照。

```ts
readonly state: Readonly<PhysicsState>;
```

输入/输出类型：[`PhysicsState`](/reference/physics-types#physicsstate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## registerBackend {#registerbackend}

注册一个最小 physics backend 定义。

```ts
registerBackend(definition: PhysicsBackendDefinition): boolean;
```

输入/输出类型：[`PhysicsBackendDefinition`](/reference/physics-types#physicsbackenddefinition)。

## registerWorld {#registerworld}

注册一个最小 physics world 定义。

```ts
registerWorld(definition: PhysicsWorldDefinition): boolean;
```

输入/输出类型：[`PhysicsWorldDefinition`](/reference/physics-types#physicsworlddefinition)。

## unregisterBackend {#unregisterbackend}

注销一个已注册的 physics backend。

```ts
unregisterBackend(backendId: string): boolean;
```

## unregisterWorld {#unregisterworld}

注销一个已注册的 physics world。

```ts
unregisterWorld(worldId: string): boolean;
```

## registerBody {#registerbody}

注册一个最小 physics body 映射。

```ts
registerBody(definition: PhysicsBodyDefinition): boolean;
```

输入/输出类型：[`PhysicsBodyDefinition`](/reference/physics-types#physicsbodydefinition)。

## unregisterBody {#unregisterbody}

注销一个已注册的 physics body。

```ts
unregisterBody(bodyId: string): boolean;
```

## startWorld {#startworld}

启动指定 physics world。

```ts
startWorld(worldId: string): Promise<void>;
```

## stopWorld {#stopworld}

停止指定 physics world。

```ts
stopWorld(worldId: string): Promise<boolean>;
```

## stepWorld {#stepworld}

对指定 physics world 执行一次显式 step。

```ts
stepWorld(worldId: string, deltaSeconds: number): Promise<void>;
```

