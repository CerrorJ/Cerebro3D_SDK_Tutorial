---
outline: [2, 2]
---

# engine.camera

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[相机与视口操作教程](/guide/camera)，再查阅下列签名。完整接口：[`CameraFacade`](/reference/core-facades#camerafacade)。

## state {#state}

当前相机状态快照。

```ts
readonly state: Readonly<CameraState>;
```

输入/输出类型：[`CameraState`](/reference/core-facades#camerastate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

