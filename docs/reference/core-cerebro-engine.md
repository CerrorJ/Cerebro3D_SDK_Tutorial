---
outline: [2, 2]
---

# 引擎与公开门面 · CerebroEngine.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/core/CerebroEngine.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## CerebroEngine {#cerebroengine}

`packages/core` 提供给业务侧的主入口。
对外只暴露稳定能力，内部模块协作细节统一收敛到 `EngineKernel`。

```ts
export declare class CerebroEngine {
    readonly assets: AssetFacade;
    readonly helpers: HelperFacade;
    readonly capabilities: CapabilityFacade;
    readonly scene: SceneFacade;
    readonly exporters: ExporterFacade;
    readonly camera: CameraFacade;
    readonly environment: EnvironmentFacade;
    readonly selection: SelectionFacade;
    readonly gizmo: GizmoFacade;
    readonly materials: MaterialFacade;
    readonly measurements: MeasurementFacade;
    readonly annotations: AnnotationFacade;
    readonly inspector: InspectorFacade;
    readonly performance: PerformanceFacade;
    readonly debug: DebugFacade;
    readonly overlays: OverlayFacade;
    readonly highlight: HighlightFacade;
    readonly textures: TextureFacade;
    readonly transform: TransformFacade;
    readonly shadow: ShadowFacade;
    readonly postprocessing: PostProcessingFacade;
    readonly time: TimeFacade;
    readonly animation: AnimationFacade;
    readonly compute: ComputeFacade;
    readonly tsl: TSLFacade;
    readonly webgpuPostfx: WebGPUPostFXFacade;
    readonly xr: XRFacade;
    readonly physics: PhysicsFacade;
    readonly render: RenderFacade;
    readonly events: EventFacade;
    readonly diagnostics: DiagnosticsFacade;
    static create(container: EngineContainer, options?: EngineOptions): Promise<CerebroEngine>;
    get version(): string;
    get state(): EngineRuntimeState;
    dispose(): Promise<void>;
}
```

关联类型：[`AnimationFacade`](/reference/core-facades#animationfacade)、[`AnnotationFacade`](/reference/core-facades#annotationfacade)、[`AssetFacade`](/reference/core-facades#assetfacade)、[`CameraFacade`](/reference/core-facades#camerafacade)、[`CapabilityFacade`](/reference/core-facades#capabilityfacade)、[`ComputeFacade`](/reference/core-facades#computefacade)、[`DebugFacade`](/reference/core-facades#debugfacade)、[`DiagnosticsFacade`](/reference/diagnostics-types#diagnosticsfacade)、[`EngineContainer`](/reference/core-types#enginecontainer)、[`EngineOptions`](/reference/config-types#engineoptions)、[`EngineRuntimeState`](/reference/core-types#engineruntimestate)、[`EnvironmentFacade`](/reference/core-facades#environmentfacade)、[`EventFacade`](/reference/core-facades#eventfacade)、[`ExporterFacade`](/reference/core-facades#exporterfacade)、[`GizmoFacade`](/reference/core-facades#gizmofacade)、[`HelperFacade`](/reference/core-facades#helperfacade)、[`HighlightFacade`](/reference/core-facades#highlightfacade)、[`InspectorFacade`](/reference/core-facades#inspectorfacade)、[`MaterialFacade`](/reference/core-facades#materialfacade)、[`MeasurementFacade`](/reference/core-facades#measurementfacade)、[`OverlayFacade`](/reference/core-facades#overlayfacade)、[`PerformanceFacade`](/reference/core-facades#performancefacade)、[`PhysicsFacade`](/reference/core-facades#physicsfacade)、[`PostProcessingFacade`](/reference/core-facades#postprocessingfacade)、[`RenderFacade`](/reference/core-facades#renderfacade)、[`SceneFacade`](/reference/core-facades#scenefacade)、[`SelectionFacade`](/reference/core-facades#selectionfacade)、[`ShadowFacade`](/reference/core-facades#shadowfacade)、[`TSLFacade`](/reference/core-facades#tslfacade)、[`TextureFacade`](/reference/core-facades#texturefacade)、[`TimeFacade`](/reference/core-facades#timefacade)、[`TransformFacade`](/reference/core-facades#transformfacade)、[`WebGPUPostFXFacade`](/reference/core-facades#webgpupostfxfacade)、[`XRFacade`](/reference/core-facades#xrfacade)。

