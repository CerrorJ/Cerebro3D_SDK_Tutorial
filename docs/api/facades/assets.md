---
outline: [2, 2]
---

# engine.assets

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[模型加载与资源操作教程](/guide/models)，再查阅下列签名。完整接口：[`AssetFacade`](/reference/core-facades#assetfacade)。

## loadLocalModel {#loadlocalmodel}

加载本地模型文件。

```ts
loadLocalModel(file: File): Promise<void>;
```

## loadModelFromURL {#loadmodelfromurl}

从远程地址加载模型。

```ts
loadModelFromURL(url: string, extension?: SupportedModelExtension): Promise<void>;
```

输入/输出类型：[`SupportedModelExtension`](/reference/assets-types#supportedmodelextension)。

## clear {#clear}

清理当前已加载模型及其关联资源。

```ts
clear(): void;
```

