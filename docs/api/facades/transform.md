---
outline: [2, 2]
---

# engine.transform

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[对象变换操作教程](/guide/transforms)，再查阅下列签名。完整接口：[`TransformFacade`](/reference/core-facades#transformfacade)。

## setPositionByName {#setpositionbyname}

按名称设置目标对象位置。

```ts
setPositionByName(name: string, position: [
    number,
    number,
    number
]): boolean;
```

## setPositionOnSelection {#setpositiononselection}

设置当前选中对象位置。

```ts
setPositionOnSelection(position: [
    number,
    number,
    number
]): boolean;
```

## setRotationByName {#setrotationbyname}

按名称设置目标对象旋转。

```ts
setRotationByName(name: string, rotation: [
    number,
    number,
    number
]): boolean;
```

## setRotationOnSelection {#setrotationonselection}

设置当前选中对象旋转。

```ts
setRotationOnSelection(rotation: [
    number,
    number,
    number
]): boolean;
```

## setScaleByName {#setscalebyname}

按名称设置目标对象缩放。

```ts
setScaleByName(name: string, scale: [
    number,
    number,
    number
]): boolean;
```

## setScaleOnSelection {#setscaleonselection}

设置当前选中对象缩放。

```ts
setScaleOnSelection(scale: [
    number,
    number,
    number
]): boolean;
```

## setByName {#setbyname}

按名称设置目标对象完整变换。

```ts
setByName(name: string, transform: TransformInput): boolean;
```

输入/输出类型：[`TransformInput`](/reference/scene-types#transforminput)。

## setOnSelection {#setonselection}

设置当前选中对象完整变换。

```ts
setOnSelection(transform: TransformInput): boolean;
```

输入/输出类型：[`TransformInput`](/reference/scene-types#transforminput)。

## lookAtByName {#lookatbyname}

按名称让目标对象朝向某个世界坐标。

```ts
lookAtByName(name: string, target: [
    number,
    number,
    number
]): boolean;
```

## lookAtSelection {#lookatselection}

让当前选中对象朝向某个世界坐标。

```ts
lookAtSelection(target: [
    number,
    number,
    number
]): boolean;
```

## resetByName {#resetbyname}

按名称重置目标对象变换。

```ts
resetByName(name: string): boolean;
```

## resetSelection {#resetselection}

重置当前选中对象变换。

```ts
resetSelection(): boolean;
```

