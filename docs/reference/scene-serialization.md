---
outline: [2, 2]
---

# 场景与序列化 · serialization.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/scene/serialization.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## SCENE_SERIALIZATION_SCHEMA_VERSION {#scene_serialization_schema_version}

Format revision of JSON scene snapshots; independent of the SDK version.

```ts
SCENE_SERIALIZATION_SCHEMA_VERSION = 1
```

## SceneSerializationGeometrySnapshot {#sceneserializationgeometrysnapshot}

```ts
export interface SceneSerializationGeometrySnapshot {
    type: string;
    attributeNames: string[];
    indexCount: number | null;
}
```

## SceneSerializationJsonObject {#sceneserializationjsonobject}

```ts
export interface SceneSerializationJsonObject {
    [key: string]: SceneSerializationJsonValue;
}
```

关联类型：[`SceneSerializationJsonValue`](/reference/scene-serialization#sceneserializationjsonvalue)。

## SceneSerializationJsonValue {#sceneserializationjsonvalue}

```ts
export type SceneSerializationJsonValue = null | string | number | boolean | SceneSerializationJsonValue[] | SceneSerializationJsonObject;
```

关联类型：[`SceneSerializationJsonObject`](/reference/scene-serialization#sceneserializationjsonobject)。

## SceneSerializationMaterialSnapshot {#sceneserializationmaterialsnapshot}

```ts
export interface SceneSerializationMaterialSnapshot {
    id: string;
    name: string | null;
    type: string;
    color: string | null;
    opacity: number | null;
    transparent: boolean | null;
    wireframe: boolean | null;
}
```

## SceneSerializationObjectSnapshot {#sceneserializationobjectsnapshot}

```ts
export interface SceneSerializationObjectSnapshot {
    id: string;
    name: string | null;
    type: string;
    visible: boolean;
    childCount: number;
    loadedModelRoot: boolean;
    transform: SceneSerializationTransformSnapshot;
    geometry: SceneSerializationGeometrySnapshot | null;
    materials: SceneSerializationMaterialSnapshot[];
    userData: SceneSerializationJsonObject | null;
    children: SceneSerializationObjectSnapshot[];
}
```

关联类型：[`SceneSerializationGeometrySnapshot`](/reference/scene-serialization#sceneserializationgeometrysnapshot)、[`SceneSerializationJsonObject`](/reference/scene-serialization#sceneserializationjsonobject)、[`SceneSerializationMaterialSnapshot`](/reference/scene-serialization#sceneserializationmaterialsnapshot)、[`SceneSerializationTransformSnapshot`](/reference/scene-serialization#sceneserializationtransformsnapshot)。

## SceneSerializationPlatformStateSnapshot {#sceneserializationplatformstatesnapshot}

```ts
export interface SceneSerializationPlatformStateSnapshot {
    measurements: MeasurementState;
    annotations: AnnotationState;
    overlays: OverlayState;
    textures: TextureState;
    assetCache: AssetCacheState;
    assetPipeline: DebugAssetPipelineState;
    inspector: InspectorState;
    performance: PerformanceProfilerState;
}
```

关联类型：[`AnnotationState`](/reference/annotation-types#annotationstate)、[`AssetCacheState`](/reference/assets-asset-cache-manager#assetcachestate)、[`DebugAssetPipelineState`](/reference/debug-types#debugassetpipelinestate)、[`InspectorState`](/reference/inspector-types#inspectorstate)、[`MeasurementState`](/reference/measurement-types#measurementstate)、[`OverlayState`](/reference/overlay-types#overlaystate)、[`PerformanceProfilerState`](/reference/performance-types#performanceprofilerstate)、[`TextureState`](/reference/textures-types#texturestate)。

## SceneSerializationSnapshot {#sceneserializationsnapshot}

```ts
export interface SceneSerializationSnapshot {
    schemaVersion: typeof SCENE_SERIALIZATION_SCHEMA_VERSION;
    sdkVersion: string;
    generatedAt: number;
    summary: SceneSummary;
    platformState: SceneSerializationPlatformStateSnapshot | null;
    objects: SceneSerializationObjectSnapshot[];
}
```

关联类型：[`SCENE_SERIALIZATION_SCHEMA_VERSION`](/reference/scene-serialization#scene_serialization_schema_version)、[`SceneSerializationObjectSnapshot`](/reference/scene-serialization#sceneserializationobjectsnapshot)、[`SceneSerializationPlatformStateSnapshot`](/reference/scene-serialization#sceneserializationplatformstatesnapshot)、[`SceneSummary`](/reference/core-facades#scenesummary)。

## SceneSerializationTransformSnapshot {#sceneserializationtransformsnapshot}

```ts
export interface SceneSerializationTransformSnapshot {
    position: [
        number,
        number,
        number
    ];
    rotation: [
        number,
        number,
        number
    ];
    scale: [
        number,
        number,
        number
    ];
}
```

