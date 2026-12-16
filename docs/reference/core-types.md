---
outline: [2, 2]
---

# 引擎与公开门面 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/core/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## EngineContainer {#enginecontainer}

引擎挂载容器。
可以直接传入容器元素，也可以传入能解析到容器的选择器字符串。

```ts
export type EngineContainer = string | HTMLElement;
```

## EngineRuntimeState {#engineruntimestate}

引擎运行时状态。
用于表示从创建到释放期间的主状态机阶段。

```ts
export type EngineRuntimeState = 'idle' | 'initializing' | 'running' | 'disposing' | 'disposed';
```

