# CerebroEngine

业务接入的统一入口。从 `@cerebro3d/core` 包根导入。

## create()

```ts
static create(
  container: EngineContainer,
  options?: EngineOptions,
): Promise<CerebroEngine>
```

教程使用 `HTMLElement` 作为容器。容器必须位于浏览器 DOM 中且有非零宽高。创建成功后引擎已初始化并启动；失败时抛出异常。

```ts
const engine = await CerebroEngine.create(container, {
  renderer: { backend: 'webgl' },
})
```

## 实例属性

| 属性 | 含义 |
| --- | --- |
| `version` | 当前 SDK 版本（1.0.0 封版为 `'1.0.0'`） |
| `state` | 当前运行状态：`idle` / `initializing` / `running` / `disposing` / `disposed` |
| `capabilities` | 实际渲染后端与能力状态查询 |
| `assets` | 模型加载与清理 |
| `scene` | 场景查询与 revision 1 快照 |
| `camera` | 相机状态读取 |
| `selection` | 当前选择与按名选择 |
| `materials` | 材质颜色、线框与覆盖清理 |
| `environment` | 背景与环境贴图 |
| `helpers` | 网格、坐标轴 |
| `render` | 画布、视口与尺寸同步 |
| `events` | 类型化事件订阅 |
| `diagnostics` | 运行诊断快照 |

上面列出了最常用的核心入口；全部 31 个公开门面及其 211 项方法、属性均列在[全部门面 API](/api/facades/index)，445 项包根导出与完整输入/输出、provider 类型可从[全部公开导出](/reference/index)查阅。两份参考均直接从 1.0.0 源码生成。

## dispose()

```ts
dispose(): Promise<void>
```

释放实例占用的资源。调用后同步进入 `disposing` 并停止渲染，并发调用共享同一次清理；仅移除 SDK 自己创建的画布（带有 `data-engine="Cerebro3D Engine"` 属性，WebGPU 另带 `data-render-backend="webgpu"`），保留宿主 DOM。在移除容器或替换引擎前调用，替换同一容器上的实例时必须等待 Promise 完成，否则再次 `create()` 会抛出 `C3D-CORE-005`。

## 使用边界

`CerebroEngine` 1.0.0 冻结了包根公开契约与 revision 1 场景快照结构；内部 kernel、manager 与渲染循环仍属实现细节，不作为外部依赖接口。

容器归属、终止故障、并发清理与快照格式以 [SDK 1.0.0 公开兼容性契约](https://github.com/CerrorJ/Cerebro3D-SDK/blob/0809092717749b8931404555ac8809d8aa926d64/docs/api/compatibility-contract.md)为准。实现入口见[封版 `CerebroEngine` 源码](https://github.com/CerrorJ/Cerebro3D-SDK/blob/0809092717749b8931404555ac8809d8aa926d64/packages/core/src/core/CerebroEngine.ts)。
