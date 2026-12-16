# 资源与场景

通过资源门面加载模型，再通过场景门面读取业务需要的摘要和对象快照。

## assets

```ts
loadModelFromURL(url: string, extension?: SupportedModelExtension): Promise<void>
loadLocalModel(file: File): Promise<void>
clear(): void
```

URL 扩展名不明确时，使用第二个参数指定模型格式。加载方法返回完成状态，不返回模型实例。

## scene.summary

```ts
const summary = engine.scene.summary
```

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `rootChildren` | `number` | 场景根节点的直接子节点数 |
| `totalObjects` | `number` | 场景对象总数 |
| `loadedModelCount` | `number` | 已加载模型数量 |
| `loadedModelNames` | `string[]` | 已加载模型名称 |

## scene.findByName()

```ts
findByName(name: string): SceneObjectSnapshot | null
```

对象快照包含 `name`、`type`、`visible`、`childCount`。找不到时返回 `null`，不会返回原始 Three.js 对象。

## scene.getBoundsByName()

```ts
getBoundsByName(name: string): SceneBoundsSnapshot | null
```

包围快照包含 `center`、`size` 三元组以及 `maxDim`。可用于展示部件空间尺寸；具体单位由模型资产约定决定。

## scene.serialize()

```ts
serialize(): SceneSerializationSnapshot
```

这是诊断性质的场景快照。当前不应把它视为无损场景归档、完整资源包或场景导入格式。
