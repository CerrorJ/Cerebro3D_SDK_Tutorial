---
outline: [2, 2]
---

# engine.materials

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[材质覆盖操作教程](/guide/materials)，再查阅下列签名。完整接口：[`MaterialFacade`](/reference/core-facades#materialfacade)。

## state {#state}

当前材质覆盖状态快照。

```ts
readonly state: Readonly<MaterialState>;
```

输入/输出类型：[`MaterialState`](/reference/materials-types#materialstate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## applyColorByName {#applycolorbyname}

按名称对目标对象应用颜色覆盖。

```ts
applyColorByName(name: string, color: string | number): boolean;
```

## applyColorToSelection {#applycolortoselection}

对当前选中对象应用颜色覆盖。

```ts
applyColorToSelection(color: string | number): boolean;
```

## setWireframeByName {#setwireframebyname}

按名称切换目标对象的线框状态。

```ts
setWireframeByName(name: string, enabled: boolean): boolean;
```

## setWireframeOnSelection {#setwireframeonselection}

切换当前选中对象的线框状态。

```ts
setWireframeOnSelection(enabled: boolean): boolean;
```

## clearByName {#clearbyname}

按名称清理目标对象上的材质覆盖。

```ts
clearByName(name: string): boolean;
```

## clearSelection {#clearselection}

清理当前选中对象上的材质覆盖。

```ts
clearSelection(): boolean;
```

## clearAll {#clearall}

清理当前全部材质覆盖。

```ts
clearAll(): void;
```

