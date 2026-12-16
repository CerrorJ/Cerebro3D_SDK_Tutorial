---
outline: [2, 2]
---

# 测量 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/measurement/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## AngleMeasurementSnapshot {#anglemeasurementsnapshot}

```ts
export interface AngleMeasurementSnapshot {
    id: string;
    kind: 'angle';
    label: string | null;
    from: MeasurementPointSnapshot;
    vertex: MeasurementPointSnapshot;
    to: MeasurementPointSnapshot;
    angleRadians: number;
    angleDegrees: number;
    unit: 'degree';
    createdAt: number;
}
```

关联类型：[`MeasurementPointSnapshot`](/reference/measurement-types#measurementpointsnapshot)。

## AreaMeasurementSnapshot {#areameasurementsnapshot}

```ts
export interface AreaMeasurementSnapshot {
    id: string;
    kind: 'area';
    label: string | null;
    points: [
        MeasurementPointSnapshot,
        MeasurementPointSnapshot,
        MeasurementPointSnapshot
    ];
    area: number;
    unit: 'world-square';
    createdAt: number;
}
```

关联类型：[`MeasurementPointSnapshot`](/reference/measurement-types#measurementpointsnapshot)。

## DistanceMeasurementSnapshot {#distancemeasurementsnapshot}

```ts
export interface DistanceMeasurementSnapshot {
    id: string;
    kind: 'distance';
    label: string | null;
    from: MeasurementPointSnapshot;
    to: MeasurementPointSnapshot;
    distance: number;
    unit: 'world';
    createdAt: number;
}
```

关联类型：[`MeasurementPointSnapshot`](/reference/measurement-types#measurementpointsnapshot)。

## MeasurementKind {#measurementkind}

```ts
export type MeasurementKind = 'distance' | 'angle' | 'area';
```

## MeasurementPointInput {#measurementpointinput}

```ts
export type MeasurementPointInput = [
    number,
    number,
    number
];
```

## MeasurementPointSnapshot {#measurementpointsnapshot}

```ts
export interface MeasurementPointSnapshot {
    objectId: string | null;
    objectName: string | null;
    position: [
        number,
        number,
        number
    ];
}
```

## MeasurementSnapshot {#measurementsnapshot}

```ts
export type MeasurementSnapshot = DistanceMeasurementSnapshot | AngleMeasurementSnapshot | AreaMeasurementSnapshot;
```

关联类型：[`AngleMeasurementSnapshot`](/reference/measurement-types#anglemeasurementsnapshot)、[`AreaMeasurementSnapshot`](/reference/measurement-types#areameasurementsnapshot)、[`DistanceMeasurementSnapshot`](/reference/measurement-types#distancemeasurementsnapshot)。

## MeasurementState {#measurementstate}

```ts
export interface MeasurementState {
    count: number;
    measurements: MeasurementSnapshot[];
}
```

关联类型：[`MeasurementSnapshot`](/reference/measurement-types#measurementsnapshot)。

