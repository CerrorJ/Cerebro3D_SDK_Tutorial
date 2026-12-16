---
outline: [2, 2]
---

# engine.exporters

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[导出与持久化操作教程](/guide/exporting)，再查阅下列签名。完整接口：[`ExporterFacade`](/reference/core-facades#exporterfacade)。

## state {#state}

```ts
readonly state: Readonly<ExporterState>;
```

输入/输出类型：[`ExporterState`](/reference/exporters-types#exporterstate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## exportSceneJson {#exportscenejson}

```ts
exportSceneJson(options?: SceneJsonExportOptions): ExportArtifact;
```

输入/输出类型：[`SceneJsonExportOptions`](/reference/exporters-types#scenejsonexportoptions)、[`ExportArtifact`](/reference/exporters-types#exportartifact)。

## supports {#supports}

```ts
supports(kind: ExportArtifactKind): boolean;
```

输入/输出类型：[`ExportArtifactKind`](/reference/exporters-types#exportartifactkind)。

