---
outline: [2, 2]
---

# engine.capabilities

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[能力检查操作教程](/guide/rendering)，再查阅下列签名。完整接口：[`CapabilityFacade`](/reference/core-facades#capabilityfacade)。

## state {#state}

当前能力状态快照。
其中 `features` 同时承接底层 backend capability 标记与受管 feature gate 标记。

```ts
readonly state: Readonly<CapabilityState>;
```

输入/输出类型：[`CapabilityState`](/reference/core-facades#capabilitystate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## hasFeature {#hasfeature}

判断当前运行环境是否具备某项已启用特性。
既支持 `backend:webgl` 这类底层 capability token，也支持 `environment` / `postprocessing` / `shadow`
以及 `feature:environment[:enabled|disabled]` 一类受管 feature gate 查询。

```ts
hasFeature(feature: string): boolean;
```

