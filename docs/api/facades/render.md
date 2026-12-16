---
outline: [2, 2]
---

# engine.render

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[渲染与视口操作教程](/guide/camera)，再查阅下列签名。完整接口：[`RenderFacade`](/reference/core-facades#renderfacade)。

## canvas {#canvas}

当前渲染画布元素。

```ts
readonly canvas: HTMLCanvasElement;
```

## viewport {#viewport}

当前视口状态快照。

```ts
readonly viewport: Readonly<ViewportState>;
```

输入/输出类型：[`ViewportState`](/reference/render-types#viewportstate)。

## resize {#resize}

手动同步容器尺寸与像素比。

```ts
resize(): void;
```

