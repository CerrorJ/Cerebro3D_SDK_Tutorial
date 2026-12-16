---
outline: [2, 2]
---

# engine.measurements

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[测量操作教程](/guide/measurements)，再查阅下列签名。完整接口：[`MeasurementFacade`](/reference/core-facades#measurementfacade)。

## state {#state}

```ts
readonly state: Readonly<MeasurementState>;
```

输入/输出类型：[`MeasurementState`](/reference/measurement-types#measurementstate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## measureDistanceBetweenPoints {#measuredistancebetweenpoints}

```ts
measureDistanceBetweenPoints(from: MeasurementPointInput, to: MeasurementPointInput, options?: {
    id?: string;
    label?: string | null;
    createdAt?: number;
}): DistanceMeasurementSnapshot;
```

输入/输出类型：[`MeasurementPointInput`](/reference/measurement-types#measurementpointinput)、[`DistanceMeasurementSnapshot`](/reference/measurement-types#distancemeasurementsnapshot)。

## measureDistanceBetweenObjects {#measuredistancebetweenobjects}

```ts
measureDistanceBetweenObjects(fromName: string, toName: string, options?: {
    id?: string;
    label?: string | null;
    createdAt?: number;
}): DistanceMeasurementSnapshot | null;
```

输入/输出类型：[`DistanceMeasurementSnapshot`](/reference/measurement-types#distancemeasurementsnapshot)。

## measureAngleBetweenPoints {#measureanglebetweenpoints}

```ts
measureAngleBetweenPoints(from: MeasurementPointInput, vertex: MeasurementPointInput, to: MeasurementPointInput, options?: {
    id?: string;
    label?: string | null;
    createdAt?: number;
}): AngleMeasurementSnapshot;
```

输入/输出类型：[`MeasurementPointInput`](/reference/measurement-types#measurementpointinput)、[`AngleMeasurementSnapshot`](/reference/measurement-types#anglemeasurementsnapshot)。

## measureTriangleAreaBetweenPoints {#measuretriangleareabetweenpoints}

```ts
measureTriangleAreaBetweenPoints(a: MeasurementPointInput, b: MeasurementPointInput, c: MeasurementPointInput, options?: {
    id?: string;
    label?: string | null;
    createdAt?: number;
}): AreaMeasurementSnapshot;
```

输入/输出类型：[`MeasurementPointInput`](/reference/measurement-types#measurementpointinput)、[`AreaMeasurementSnapshot`](/reference/measurement-types#areameasurementsnapshot)。

## clear {#clear}

```ts
clear(id: string): boolean;
```

## clearAll {#clearall}

```ts
clearAll(): void;
```

