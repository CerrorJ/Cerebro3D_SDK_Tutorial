---
outline: [2, 2]
---

# engine.scene

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[场景查询与快照操作教程](/guide/scene)，再查阅下列签名。完整接口：[`SceneFacade`](/reference/core-facades#scenefacade)。

## summary {#summary}

当前场景摘要快照。

```ts
readonly summary: Readonly<SceneSummary>;
```

输入/输出类型：[`SceneSummary`](/reference/core-facades#scenesummary)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## findByName {#findbyname}

按名称查找场景对象快照。

```ts
findByName(name: string): SceneObjectSnapshot | null;
```

输入/输出类型：[`SceneObjectSnapshot`](/reference/core-facades#sceneobjectsnapshot)。

## getBoundsByName {#getboundsbyname}

按名称获取对象包围信息快照。

```ts
getBoundsByName(name: string): SceneBoundsSnapshot | null;
```

输入/输出类型：[`SceneBoundsSnapshot`](/reference/core-facades#sceneboundssnapshot)。

## serialize {#serialize}

```ts
serialize(): SceneSerializationSnapshot;
```

输入/输出类型：[`SceneSerializationSnapshot`](/reference/scene-serialization#sceneserializationsnapshot)。

