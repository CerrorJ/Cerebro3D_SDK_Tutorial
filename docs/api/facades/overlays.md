---
outline: [2, 2]
---

# engine.overlays

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[CSS3D 与 HUD操作教程](/guide/overlays)，再查阅下列签名。完整接口：[`OverlayFacade`](/reference/core-facades#overlayfacade)。

## state {#state}

```ts
readonly state: Readonly<OverlayState>;
```

输入/输出类型：[`OverlayState`](/reference/overlay-types#overlaystate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## addCss3DWorld {#addcss3dworld}

```ts
addCss3DWorld(content: string, position: OverlayPoint3DInput, options?: OverlayCreateOptions): OverlaySnapshot;
```

输入/输出类型：[`OverlayPoint3DInput`](/reference/overlay-types#overlaypoint3dinput)、[`OverlayCreateOptions`](/reference/overlay-types#overlaycreateoptions)、[`OverlaySnapshot`](/reference/overlay-types#overlaysnapshot)。

## addCss3DObject {#addcss3dobject}

```ts
addCss3DObject(objectName: string, content: string, options?: OverlayCreateOptions): OverlaySnapshot | null;
```

输入/输出类型：[`OverlayCreateOptions`](/reference/overlay-types#overlaycreateoptions)、[`OverlaySnapshot`](/reference/overlay-types#overlaysnapshot)。

## addHudItem {#addhuditem}

```ts
addHudItem(content: string, position: OverlayScreenPointInput, options?: OverlayCreateOptions): OverlaySnapshot;
```

输入/输出类型：[`OverlayScreenPointInput`](/reference/overlay-types#overlayscreenpointinput)、[`OverlayCreateOptions`](/reference/overlay-types#overlaycreateoptions)、[`OverlaySnapshot`](/reference/overlay-types#overlaysnapshot)。

## update {#update}

```ts
update(id: string, options: OverlayUpdateOptions): OverlaySnapshot | null;
```

输入/输出类型：[`OverlayUpdateOptions`](/reference/overlay-types#overlayupdateoptions)、[`OverlaySnapshot`](/reference/overlay-types#overlaysnapshot)。

## setVisible {#setvisible}

```ts
setVisible(id: string, visible: boolean): boolean;
```

## clear {#clear}

```ts
clear(id: string): boolean;
```

## clearAll {#clearall}

```ts
clearAll(): void;
```

