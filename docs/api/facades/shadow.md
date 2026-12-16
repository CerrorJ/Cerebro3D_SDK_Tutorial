---
outline: [2, 2]
---

# engine.shadow

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[阴影操作教程](/guide/shadows)，再查阅下列签名。完整接口：[`ShadowFacade`](/reference/core-facades#shadowfacade)。

## state {#state}

当前阴影状态快照。

```ts
readonly state: Readonly<ShadowState>;
```

输入/输出类型：[`ShadowState`](/reference/shadow-types#shadowstate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## setEnabled {#setenabled}

切换全局阴影开关。

```ts
setEnabled(enabled: boolean): void;
```

## setQuality {#setquality}

设置阴影质量预设。

```ts
setQuality(quality: ShadowQualityPreset): void;
```

输入/输出类型：[`ShadowQualityPreset`](/reference/shadow-types#shadowqualitypreset)。

## setBias {#setbias}

设置阴影 bias。

```ts
setBias(bias: number): void;
```

## setNormalBias {#setnormalbias}

设置阴影 normal bias。

```ts
setNormalBias(normalBias: number): void;
```

## setCoverage {#setcoverage}

设置阴影视锥覆盖范围。

```ts
setCoverage(coverage: number): void;
```

## setMaxDistance {#setmaxdistance}

设置阴影最大作用距离。

```ts
setMaxDistance(maxDistance: number): void;
```

## setCastByName {#setcastbyname}

按名称切换对象投射阴影。

```ts
setCastByName(name: string, enabled: boolean): boolean;
```

## setCastOnSelection {#setcastonselection}

切换当前选中对象投射阴影。

```ts
setCastOnSelection(enabled: boolean): boolean;
```

## setReceiveByName {#setreceivebyname}

按名称切换对象接收阴影。

```ts
setReceiveByName(name: string, enabled: boolean): boolean;
```

## setReceiveOnSelection {#setreceiveonselection}

切换当前选中对象接收阴影。

```ts
setReceiveOnSelection(enabled: boolean): boolean;
```

## clearByName {#clearbyname}

按名称清理对象阴影状态。

```ts
clearByName(name: string): boolean;
```

## clearSelection {#clearselection}

清理当前选中对象阴影状态。

```ts
clearSelection(): boolean;
```

## clearAll {#clearall}

清理全部阴影对象状态。

```ts
clearAll(): void;
```

