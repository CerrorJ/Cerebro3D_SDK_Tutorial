---
outline: [2, 2]
---

# engine.tsl

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[TSL 材质操作教程](/advanced/tsl)，再查阅下列签名。完整接口：[`TSLFacade`](/reference/core-facades#tslfacade)。

## state {#state}

当前 TSL 图状态快照。

```ts
readonly state: Readonly<TSLState>;
```

输入/输出类型：[`TSLState`](/reference/tsl-types#tslstate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## registerGraph {#registergraph}

注册一个最小 TSL 图定义。

```ts
registerGraph(definition: TSLGraphDefinition): boolean;
```

输入/输出类型：[`TSLGraphDefinition`](/reference/tsl-types#tslgraphdefinition)。

## unregisterGraph {#unregistergraph}

注销一个已注册的 TSL 图。

```ts
unregisterGraph(graphId: string): boolean;
```

## activateGraph {#activategraph}

激活指定 TSL 图。

```ts
activateGraph(graphId: string): Promise<void>;
```

## deactivateGraph {#deactivategraph}

停用指定 TSL 图。

```ts
deactivateGraph(graphId: string): Promise<boolean>;
```

