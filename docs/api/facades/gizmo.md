---
outline: [2, 2]
---

# engine.gizmo

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[Gizmo 编辑器操作教程](/guide/transforms)，再查阅下列签名。完整接口：[`GizmoFacade`](/reference/core-facades#gizmofacade)。

## state {#state}

```ts
readonly state: Readonly<GizmoState>;
```

输入/输出类型：[`GizmoState`](/reference/gizmo-types#gizmostate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## setEnabled {#setenabled}

```ts
setEnabled(enabled: boolean): void;
```

## setMode {#setmode}

```ts
setMode(mode: GizmoMode): void;
```

输入/输出类型：[`GizmoMode`](/reference/gizmo-types#gizmomode)。

## setSpace {#setspace}

```ts
setSpace(space: GizmoSpace): void;
```

输入/输出类型：[`GizmoSpace`](/reference/gizmo-types#gizmospace)。

## attachByName {#attachbyname}

```ts
attachByName(name: string): boolean;
```

## attachSelection {#attachselection}

```ts
attachSelection(): boolean;
```

## detach {#detach}

```ts
detach(): void;
```

