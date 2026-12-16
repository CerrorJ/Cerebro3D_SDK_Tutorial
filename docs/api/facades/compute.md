---
outline: [2, 2]
---

# engine.compute

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[Compute操作教程](/advanced/compute)，再查阅下列签名。完整接口：[`ComputeFacade`](/reference/core-facades#computefacade)。

## state {#state}

当前 compute 任务状态快照。

```ts
readonly state: Readonly<ComputeState>;
```

输入/输出类型：[`ComputeState`](/reference/compute-types#computestate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## registerResource {#registerresource}

注册一个受控 compute resource 定义。

```ts
registerResource(definition: ComputeResourceDefinition): boolean;
```

输入/输出类型：[`ComputeResourceDefinition`](/reference/compute-types#computeresourcedefinition)。

## registerTask {#registertask}

注册一个最小 compute 任务定义。

```ts
registerTask(definition: ComputeTaskDefinition): boolean;
```

输入/输出类型：[`ComputeTaskDefinition`](/reference/compute-types#computetaskdefinition)。

## unregisterResource {#unregisterresource}

注销一个已注册的 compute resource。

```ts
unregisterResource(resourceId: string): boolean;
```

## unregisterTask {#unregistertask}

注销一个已注册的 compute 任务。

```ts
unregisterTask(taskId: string): boolean;
```

## runTask {#runtask}

执行指定 compute 任务。

```ts
runTask(taskId: string): Promise<void>;
```

