---
outline: [2, 2]
---

# 引擎与公开门面 · facades.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/core/facades.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## AnimationFacade {#animationfacade}

动画门面。

```ts
export interface AnimationFacade {
    readonly state: Readonly<AnimationState>;
    listClipsByName(name: string): AnimationClipSnapshot[];
    listSelectionClips(): AnimationClipSnapshot[];
    playClipByName(name: string, clipName?: string, options?: AnimationPlaybackOptions): boolean;
    playSequenceByName(name: string, clipNames: string[], options?: AnimationSequenceOptions): boolean;
    transitionClipByName(name: string, clipName: string, options: AnimationTransitionOptions): boolean;
    transitionToRandomClipByName(name: string, options: AnimationRandomTransitionOptions): boolean;
    playSelectionClip(clipName?: string, options?: AnimationPlaybackOptions): boolean;
    playSelectionSequence(clipNames: string[], options?: AnimationSequenceOptions): boolean;
    transitionSelectionClip(clipName: string, options: AnimationTransitionOptions): boolean;
    transitionToNextSelectionClip(options: AnimationTransitionOptions): boolean;
    transitionToPreviousSelectionClip(options: AnimationTransitionOptions): boolean;
    transitionToRandomSelectionClip(options: AnimationRandomTransitionOptions): boolean;
    pauseByName(name: string): boolean;
    pauseSelection(): boolean;
    pauseAll(): void;
    resumeByName(name: string): boolean;
    resumeSelection(): boolean;
    resumeAll(): void;
    stopByName(name: string): boolean;
    stopSelection(): boolean;
    stopAll(): void;
}
```

关联类型：[`AnimationClipSnapshot`](/reference/animation-types#animationclipsnapshot)、[`AnimationPlaybackOptions`](/reference/animation-types#animationplaybackoptions)、[`AnimationRandomTransitionOptions`](/reference/animation-types#animationrandomtransitionoptions)、[`AnimationSequenceOptions`](/reference/animation-types#animationsequenceoptions)、[`AnimationState`](/reference/animation-types#animationstate)、[`AnimationTransitionOptions`](/reference/animation-types#animationtransitionoptions)。

## AnnotationFacade {#annotationfacade}

当前渲染后端与能力摘要。

```ts
export interface AnnotationFacade {
    readonly state: Readonly<AnnotationState>;
    addWorldLabel(text: string, position: AnnotationPointInput, options?: AnnotationCreateOptions): AnnotationSnapshot;
    addObjectLabel(objectName: string, text: string, options?: AnnotationCreateOptions): AnnotationSnapshot | null;
    update(id: string, options: AnnotationUpdateOptions): AnnotationSnapshot | null;
    setVisible(id: string, visible: boolean): boolean;
    clear(id: string): boolean;
    clearAll(): void;
}
```

关联类型：[`AnnotationCreateOptions`](/reference/annotation-types#annotationcreateoptions)、[`AnnotationPointInput`](/reference/annotation-types#annotationpointinput)、[`AnnotationSnapshot`](/reference/annotation-types#annotationsnapshot)、[`AnnotationState`](/reference/annotation-types#annotationstate)、[`AnnotationUpdateOptions`](/reference/annotation-types#annotationupdateoptions)。

## AssetFacade {#assetfacade}

资源门面。

```ts
export interface AssetFacade {
    loadLocalModel(file: File): Promise<void>;
    loadModelFromURL(url: string, extension?: SupportedModelExtension): Promise<void>;
    clear(): void;
}
```

关联类型：[`SupportedModelExtension`](/reference/assets-types#supportedmodelextension)。

## CameraFacade {#camerafacade}

相机门面。

```ts
export interface CameraFacade {
    readonly state: Readonly<CameraState>;
}
```

关联类型：[`CameraState`](/reference/core-facades#camerastate)。

## CameraState {#camerastate}

相机状态快照。

```ts
export interface CameraState {
    position: [
        number,
        number,
        number
    ];
    aspect: number;
    fov: number;
    near: number;
    far: number;
}
```

## CapabilityFacade {#capabilityfacade}

能力门面。
用于以稳定语义读取当前渲染后端和能力状态。

```ts
export interface CapabilityFacade {
    readonly state: Readonly<CapabilityState>;
    hasFeature(feature: string): boolean;
}
```

关联类型：[`CapabilityState`](/reference/core-facades#capabilitystate)。

## CapabilityState {#capabilitystate}

```ts
export interface CapabilityState {
    backend: RenderBackendState;
    features: string[];
    summary: CapabilitySummary;
}
```

关联类型：[`CapabilitySummary`](/reference/diagnostics-types#capabilitysummary)、[`RenderBackendState`](/reference/render-types#renderbackendstate)。

## ComputeFacade {#computefacade}

```ts
export interface ComputeFacade {
    readonly state: Readonly<ComputeState>;
    registerResource(definition: ComputeResourceDefinition): boolean;
    registerTask(definition: ComputeTaskDefinition): boolean;
    unregisterResource(resourceId: string): boolean;
    unregisterTask(taskId: string): boolean;
    runTask(taskId: string): Promise<void>;
}
```

关联类型：[`ComputeResourceDefinition`](/reference/compute-types#computeresourcedefinition)、[`ComputeState`](/reference/compute-types#computestate)、[`ComputeTaskDefinition`](/reference/compute-types#computetaskdefinition)。

## DebugFacade {#debugfacade}

```ts
export interface DebugFacade {
    readonly state: Readonly<DebugPanelState>;
}
```

关联类型：[`DebugPanelState`](/reference/debug-types#debugpanelstate)。

## EnvironmentFacade {#environmentfacade}

环境门面。

```ts
export interface EnvironmentFacade {
    readonly state: Readonly<EnvironmentState>;
    setBackgroundColor(color: string | number): void;
    setBackgroundMapFromURL(url: string): Promise<void>;
    setBackgroundIntensity(intensity: number): void;
    setBackgroundRotationDegrees(rotationDegrees: number): void;
    clearBackground(): void;
    setEnvironmentMapFromURL(url: string): Promise<void>;
    setEnvironmentIntensity(intensity: number): void;
    setEnvironmentRotationDegrees(rotationDegrees: number): void;
    clearEnvironment(): void;
}
```

关联类型：[`EnvironmentState`](/reference/environment-types#environmentstate)。

## EventFacade {#eventfacade}

事件门面。

```ts
export interface EventFacade {
    on<TEventKey extends EventKey<EngineEventMap>>(event: TEventKey, handler: EventHandler<EngineEventMap, TEventKey>): () => void;
    off<TEventKey extends EventKey<EngineEventMap>>(event: TEventKey, handler: EventHandler<EngineEventMap, TEventKey>): void;
}
```

关联类型：[`EngineEventMap`](/reference/events-event-map#engineeventmap)、[`EventHandler`](/reference/events-event-types#eventhandler)、[`EventKey`](/reference/events-event-types#eventkey)。

## ExporterFacade {#exporterfacade}

```ts
export interface ExporterFacade {
    readonly state: Readonly<ExporterState>;
    exportSceneJson(options?: SceneJsonExportOptions): ExportArtifact;
    supports(kind: ExportArtifactKind): boolean;
}
```

关联类型：[`ExportArtifact`](/reference/exporters-types#exportartifact)、[`ExportArtifactKind`](/reference/exporters-types#exportartifactkind)、[`ExporterState`](/reference/exporters-types#exporterstate)、[`SceneJsonExportOptions`](/reference/exporters-types#scenejsonexportoptions)。

## GizmoFacade {#gizmofacade}

```ts
export interface GizmoFacade {
    readonly state: Readonly<GizmoState>;
    setEnabled(enabled: boolean): void;
    setMode(mode: GizmoMode): void;
    setSpace(space: GizmoSpace): void;
    attachByName(name: string): boolean;
    attachSelection(): boolean;
    detach(): void;
}
```

关联类型：[`GizmoMode`](/reference/gizmo-types#gizmomode)、[`GizmoSpace`](/reference/gizmo-types#gizmospace)、[`GizmoState`](/reference/gizmo-types#gizmostate)。

## HelperFacade {#helperfacade}

辅助对象门面。

```ts
export interface HelperFacade {
    setGridVisible(visible: boolean): void;
    setAxesVisible(visible: boolean): void;
}
```

## HighlightFacade {#highlightfacade}

Highlight facade.

```ts
export interface HighlightFacade {
    readonly state: Readonly<HighlightState>;
    setHoverEnabled(enabled: boolean): void;
    setSelectionEnabled(enabled: boolean): void;
    setHoverColor(color: string | number): void;
    setSelectionColor(color: string | number): void;
    clear(): void;
}
```

关联类型：[`HighlightState`](/reference/highlight-types#highlightstate)。

## InspectorFacade {#inspectorfacade}

```ts
export interface InspectorFacade {
    readonly state: Readonly<InspectorState>;
}
```

关联类型：[`InspectorState`](/reference/inspector-types#inspectorstate)。

## MaterialFacade {#materialfacade}

材质门面。

```ts
export interface MaterialFacade {
    readonly state: Readonly<MaterialState>;
    applyColorByName(name: string, color: string | number): boolean;
    applyColorToSelection(color: string | number): boolean;
    setWireframeByName(name: string, enabled: boolean): boolean;
    setWireframeOnSelection(enabled: boolean): boolean;
    clearByName(name: string): boolean;
    clearSelection(): boolean;
    clearAll(): void;
}
```

关联类型：[`MaterialState`](/reference/materials-types#materialstate)。

## MeasurementFacade {#measurementfacade}

Measurement facade.

```ts
export interface MeasurementFacade {
    readonly state: Readonly<MeasurementState>;
    measureDistanceBetweenPoints(from: MeasurementPointInput, to: MeasurementPointInput, options?: {
        id?: string;
        label?: string | null;
        createdAt?: number;
    }): DistanceMeasurementSnapshot;
    measureDistanceBetweenObjects(fromName: string, toName: string, options?: {
        id?: string;
        label?: string | null;
        createdAt?: number;
    }): DistanceMeasurementSnapshot | null;
    measureAngleBetweenPoints(from: MeasurementPointInput, vertex: MeasurementPointInput, to: MeasurementPointInput, options?: {
        id?: string;
        label?: string | null;
        createdAt?: number;
    }): AngleMeasurementSnapshot;
    measureTriangleAreaBetweenPoints(a: MeasurementPointInput, b: MeasurementPointInput, c: MeasurementPointInput, options?: {
        id?: string;
        label?: string | null;
        createdAt?: number;
    }): AreaMeasurementSnapshot;
    clear(id: string): boolean;
    clearAll(): void;
}
```

关联类型：[`AngleMeasurementSnapshot`](/reference/measurement-types#anglemeasurementsnapshot)、[`AreaMeasurementSnapshot`](/reference/measurement-types#areameasurementsnapshot)、[`DistanceMeasurementSnapshot`](/reference/measurement-types#distancemeasurementsnapshot)、[`MeasurementPointInput`](/reference/measurement-types#measurementpointinput)、[`MeasurementState`](/reference/measurement-types#measurementstate)。

## OverlayFacade {#overlayfacade}

```ts
export interface OverlayFacade {
    readonly state: Readonly<OverlayState>;
    addCss3DWorld(content: string, position: OverlayPoint3DInput, options?: OverlayCreateOptions): OverlaySnapshot;
    addCss3DObject(objectName: string, content: string, options?: OverlayCreateOptions): OverlaySnapshot | null;
    addHudItem(content: string, position: OverlayScreenPointInput, options?: OverlayCreateOptions): OverlaySnapshot;
    update(id: string, options: OverlayUpdateOptions): OverlaySnapshot | null;
    setVisible(id: string, visible: boolean): boolean;
    clear(id: string): boolean;
    clearAll(): void;
}
```

关联类型：[`OverlayCreateOptions`](/reference/overlay-types#overlaycreateoptions)、[`OverlayPoint3DInput`](/reference/overlay-types#overlaypoint3dinput)、[`OverlayScreenPointInput`](/reference/overlay-types#overlayscreenpointinput)、[`OverlaySnapshot`](/reference/overlay-types#overlaysnapshot)、[`OverlayState`](/reference/overlay-types#overlaystate)、[`OverlayUpdateOptions`](/reference/overlay-types#overlayupdateoptions)。

## PerformanceFacade {#performancefacade}

```ts
export interface PerformanceFacade {
    readonly state: Readonly<PerformanceProfilerState>;
}
```

关联类型：[`PerformanceProfilerState`](/reference/performance-types#performanceprofilerstate)。

## PhysicsFacade {#physicsfacade}

```ts
export interface PhysicsFacade {
    readonly state: Readonly<PhysicsState>;
    registerBackend(definition: PhysicsBackendDefinition): boolean;
    registerWorld(definition: PhysicsWorldDefinition): boolean;
    unregisterBackend(backendId: string): boolean;
    unregisterWorld(worldId: string): boolean;
    registerBody(definition: PhysicsBodyDefinition): boolean;
    unregisterBody(bodyId: string): boolean;
    startWorld(worldId: string): Promise<void>;
    stopWorld(worldId: string): Promise<boolean>;
    stepWorld(worldId: string, deltaSeconds: number): Promise<void>;
}
```

关联类型：[`PhysicsBackendDefinition`](/reference/physics-types#physicsbackenddefinition)、[`PhysicsBodyDefinition`](/reference/physics-types#physicsbodydefinition)、[`PhysicsState`](/reference/physics-types#physicsstate)、[`PhysicsWorldDefinition`](/reference/physics-types#physicsworlddefinition)。

## PostProcessingFacade {#postprocessingfacade}

后处理门面。

```ts
export interface PostProcessingFacade {
    readonly state: Readonly<PostProcessingState>;
    setEnabled(enabled: boolean): void;
    applyPreset(preset: PostProcessingPreset): void;
    applyQualityProfile(profile: PostProcessingQualityProfile): void;
    applyViewMode(mode: PostProcessingViewMode): void;
    setPassOrder(passOrder: PostProcessingPassOrder): void;
    applyBloomStyle(style: PostProcessingBloomStyle): void;
    applyOutlineStyle(style: PostProcessingOutlineStyle): void;
    setOutlineScope(scope: PostProcessingOutlineScope): void;
    restoreBaseSemantic(): void;
    applyVisualStyle(style: PostProcessingVisualStyle): void;
    applyAntiAliasingStyle(style: PostProcessingAntiAliasingStyle): void;
    applyOutputStyle(style: PostProcessingOutputStyle): void;
    setResolutionScale(scale: number): void;
    setResolutionStrategy(strategy: PostProcessingResolutionStrategy): void;
    setToneMapping(toneMapping: PostProcessingToneMapping): void;
    setToneMappingExposure(exposure: number): void;
    setOutputColorSpace(outputColorSpace: PostProcessingOutputColorSpace): void;
    setOutlineEnabled(enabled: boolean): void;
    setBloomEnabled(enabled: boolean): void;
    setFxaaEnabled(enabled: boolean): void;
    setBloomStrength(strength: number): void;
    setBloomRadius(radius: number): void;
    setBloomThreshold(threshold: number): void;
}
```

关联类型：[`PostProcessingAntiAliasingStyle`](/reference/postprocessing-types#postprocessingantialiasingstyle)、[`PostProcessingBloomStyle`](/reference/postprocessing-types#postprocessingbloomstyle)、[`PostProcessingOutlineScope`](/reference/postprocessing-types#postprocessingoutlinescope)、[`PostProcessingOutlineStyle`](/reference/postprocessing-types#postprocessingoutlinestyle)、[`PostProcessingOutputColorSpace`](/reference/postprocessing-types#postprocessingoutputcolorspace)、[`PostProcessingOutputStyle`](/reference/postprocessing-types#postprocessingoutputstyle)、[`PostProcessingPassOrder`](/reference/postprocessing-types#postprocessingpassorder)、[`PostProcessingPreset`](/reference/postprocessing-types#postprocessingpreset)、[`PostProcessingQualityProfile`](/reference/postprocessing-types#postprocessingqualityprofile)、[`PostProcessingResolutionStrategy`](/reference/postprocessing-types#postprocessingresolutionstrategy)、[`PostProcessingState`](/reference/postprocessing-types#postprocessingstate)、[`PostProcessingToneMapping`](/reference/postprocessing-types#postprocessingtonemapping)、[`PostProcessingViewMode`](/reference/postprocessing-types#postprocessingviewmode)、[`PostProcessingVisualStyle`](/reference/postprocessing-types#postprocessingvisualstyle)。

## RenderFacade {#renderfacade}

渲染门面。

```ts
export interface RenderFacade {
    readonly canvas: HTMLCanvasElement;
    readonly viewport: Readonly<ViewportState>;
    resize(): void;
}
```

关联类型：[`ViewportState`](/reference/render-types#viewportstate)。

## SceneBoundsSnapshot {#sceneboundssnapshot}

场景对象包围快照。

```ts
export interface SceneBoundsSnapshot {
    center: [
        number,
        number,
        number
    ];
    size: [
        number,
        number,
        number
    ];
    maxDim: number;
}
```

## SceneFacade {#scenefacade}

场景门面。
先提供只读和最小查询能力，避免直接暴露 Three.js 根场景实例。

```ts
export interface SceneFacade {
    readonly summary: Readonly<SceneSummary>;
    findByName(name: string): SceneObjectSnapshot | null;
    getBoundsByName(name: string): SceneBoundsSnapshot | null;
    serialize(): SceneSerializationSnapshot;
}
```

关联类型：[`SceneBoundsSnapshot`](/reference/core-facades#sceneboundssnapshot)、[`SceneObjectSnapshot`](/reference/core-facades#sceneobjectsnapshot)、[`SceneSerializationSnapshot`](/reference/scene-serialization#sceneserializationsnapshot)、[`SceneSummary`](/reference/core-facades#scenesummary)。

## SceneObjectSnapshot {#sceneobjectsnapshot}

场景对象快照。

```ts
export interface SceneObjectSnapshot {
    name: string | null;
    type: string;
    visible: boolean;
    childCount: number;
}
```

## SceneSummary {#scenesummary}

场景摘要快照。

```ts
export interface SceneSummary {
    rootChildren: number;
    totalObjects: number;
    loadedModelCount: number;
    loadedModelNames: string[];
}
```

## SelectionFacade {#selectionfacade}

选择门面。

```ts
export interface SelectionFacade {
    readonly current: Readonly<SelectionSnapshot> | null;
    selectByName(name: string): boolean;
    clear(): void;
}
```

关联类型：[`SelectionSnapshot`](/reference/interaction-types#selectionsnapshot)。

## ShadowFacade {#shadowfacade}

阴影门面。

```ts
export interface ShadowFacade {
    readonly state: Readonly<ShadowState>;
    setEnabled(enabled: boolean): void;
    setQuality(quality: ShadowQualityPreset): void;
    setBias(bias: number): void;
    setNormalBias(normalBias: number): void;
    setCoverage(coverage: number): void;
    setMaxDistance(maxDistance: number): void;
    setCastByName(name: string, enabled: boolean): boolean;
    setCastOnSelection(enabled: boolean): boolean;
    setReceiveByName(name: string, enabled: boolean): boolean;
    setReceiveOnSelection(enabled: boolean): boolean;
    clearByName(name: string): boolean;
    clearSelection(): boolean;
    clearAll(): void;
}
```

关联类型：[`ShadowQualityPreset`](/reference/shadow-types#shadowqualitypreset)、[`ShadowState`](/reference/shadow-types#shadowstate)。

## TextureFacade {#texturefacade}

纹理门面。

```ts
export interface TextureFacade {
    readonly state: Readonly<TextureState>;
    applyColorMapByName(name: string, url: string): Promise<boolean>;
    applyColorMapToSelection(url: string): Promise<boolean>;
    applyNormalMapByName(name: string, url: string): Promise<boolean>;
    applyNormalMapToSelection(url: string): Promise<boolean>;
    applyRoughnessMapByName(name: string, url: string): Promise<boolean>;
    applyRoughnessMapToSelection(url: string): Promise<boolean>;
    applyMetalnessMapByName(name: string, url: string): Promise<boolean>;
    applyMetalnessMapToSelection(url: string): Promise<boolean>;
    registerDataTexture(data: BufferSource, options: DataTextureRegistrationOptions): RegisteredTextureSnapshot;
    registerCanvasTexture(canvas: HTMLCanvasElement | OffscreenCanvas, options?: MediaTextureRegistrationOptions): RegisteredTextureSnapshot;
    registerVideoTexture(video: HTMLVideoElement, options?: MediaTextureRegistrationOptions): RegisteredTextureSnapshot;
    clearRegisteredTexture(id: string): boolean;
    clearRegisteredTextures(): void;
    clearChannelByName(name: string, channel: TextureChannel): boolean;
    clearSelectionChannel(channel: TextureChannel): boolean;
    clearByName(name: string): boolean;
    clearSelection(): boolean;
    clearAll(): void;
}
```

关联类型：[`DataTextureRegistrationOptions`](/reference/textures-types#datatextureregistrationoptions)、[`MediaTextureRegistrationOptions`](/reference/textures-types#mediatextureregistrationoptions)、[`RegisteredTextureSnapshot`](/reference/textures-types#registeredtexturesnapshot)、[`TextureChannel`](/reference/textures-types#texturechannel)、[`TextureState`](/reference/textures-types#texturestate)。

## TimeFacade {#timefacade}

时间门面。

```ts
export interface TimeFacade {
    readonly state: Readonly<TimeState>;
    setTimeScale(scale: number): void;
    pause(): void;
    resume(): void;
    reset(): void;
}
```

关联类型：[`TimeState`](/reference/time-types#timestate)。

## TransformFacade {#transformfacade}

变换门面。

```ts
export interface TransformFacade {
    setPositionByName(name: string, position: [
        number,
        number,
        number
    ]): boolean;
    setPositionOnSelection(position: [
        number,
        number,
        number
    ]): boolean;
    setRotationByName(name: string, rotation: [
        number,
        number,
        number
    ]): boolean;
    setRotationOnSelection(rotation: [
        number,
        number,
        number
    ]): boolean;
    setScaleByName(name: string, scale: [
        number,
        number,
        number
    ]): boolean;
    setScaleOnSelection(scale: [
        number,
        number,
        number
    ]): boolean;
    setByName(name: string, transform: TransformInput): boolean;
    setOnSelection(transform: TransformInput): boolean;
    lookAtByName(name: string, target: [
        number,
        number,
        number
    ]): boolean;
    lookAtSelection(target: [
        number,
        number,
        number
    ]): boolean;
    resetByName(name: string): boolean;
    resetSelection(): boolean;
}
```

关联类型：[`TransformInput`](/reference/scene-types#transforminput)。

## TSLFacade {#tslfacade}

```ts
export interface TSLFacade {
    readonly state: Readonly<TSLState>;
    registerGraph(definition: TSLGraphDefinition): boolean;
    unregisterGraph(graphId: string): boolean;
    activateGraph(graphId: string): Promise<void>;
    deactivateGraph(graphId: string): Promise<boolean>;
}
```

关联类型：[`TSLGraphDefinition`](/reference/tsl-types#tslgraphdefinition)、[`TSLState`](/reference/tsl-types#tslstate)。

## WebGPUPostFXFacade {#webgpupostfxfacade}

```ts
export interface WebGPUPostFXFacade {
    readonly state: Readonly<WebGPUPostFXState>;
    registerPipeline(definition: WebGPUPostFXPipelineDefinition): boolean;
    registerEffect(definition: WebGPUPostFXEffectDefinition): boolean;
    unregisterPipeline(pipelineId: string): boolean;
    unregisterEffect(effectId: string): boolean;
    enableEffect(effectId: string): Promise<void>;
    disableEffect(effectId: string): Promise<boolean>;
}
```

关联类型：[`WebGPUPostFXEffectDefinition`](/reference/postfx-types#webgpupostfxeffectdefinition)、[`WebGPUPostFXPipelineDefinition`](/reference/postfx-types#webgpupostfxpipelinedefinition)、[`WebGPUPostFXState`](/reference/postfx-types#webgpupostfxstate)。

## XRFacade {#xrfacade}

```ts
export interface XRFacade {
    readonly state: Readonly<XRState>;
    registerCapability(definition: XRCapabilityDefinition): boolean;
    registerSession(definition: XRSessionDefinition): boolean;
    unregisterCapability(capabilityId: string): boolean;
    unregisterSession(sessionId: string): boolean;
    startSession(sessionId: string): Promise<void>;
    stopSession(sessionId: string): Promise<boolean>;
}
```

关联类型：[`XRCapabilityDefinition`](/reference/xr-types#xrcapabilitydefinition)、[`XRSessionDefinition`](/reference/xr-types#xrsessiondefinition)、[`XRState`](/reference/xr-types#xrstate)。

