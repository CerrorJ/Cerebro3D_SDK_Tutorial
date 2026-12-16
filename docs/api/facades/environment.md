---
outline: [2, 2]
---

# engine.environment

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[背景与环境操作教程](/guide/materials)，再查阅下列签名。完整接口：[`EnvironmentFacade`](/reference/core-facades#environmentfacade)。

## state {#state}

当前环境状态快照。

```ts
readonly state: Readonly<EnvironmentState>;
```

输入/输出类型：[`EnvironmentState`](/reference/environment-types#environmentstate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## setBackgroundColor {#setbackgroundcolor}

设置场景背景色。

```ts
setBackgroundColor(color: string | number): void;
```

## setBackgroundMapFromURL {#setbackgroundmapfromurl}

从远程地址加载背景贴图；支持常规等距全景图和 `.hdr`。

```ts
setBackgroundMapFromURL(url: string): Promise<void>;
```

## setBackgroundIntensity {#setbackgroundintensity}

设置背景层强度。

```ts
setBackgroundIntensity(intensity: number): void;
```

## setBackgroundRotationDegrees {#setbackgroundrotationdegrees}

设置背景层水平旋转角度。

```ts
setBackgroundRotationDegrees(rotationDegrees: number): void;
```

## clearBackground {#clearbackground}

清空当前背景。

```ts
clearBackground(): void;
```

## setEnvironmentMapFromURL {#setenvironmentmapfromurl}

从远程地址加载环境贴图；支持常规等距全景图和 `.hdr`。

```ts
setEnvironmentMapFromURL(url: string): Promise<void>;
```

## setEnvironmentIntensity {#setenvironmentintensity}

设置环境层强度。

```ts
setEnvironmentIntensity(intensity: number): void;
```

## setEnvironmentRotationDegrees {#setenvironmentrotationdegrees}

设置环境层水平旋转角度。

```ts
setEnvironmentRotationDegrees(rotationDegrees: number): void;
```

## clearEnvironment {#clearenvironment}

清空当前环境贴图。

```ts
clearEnvironment(): void;
```

