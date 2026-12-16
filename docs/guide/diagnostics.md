# 诊断与错误处理

“画面是空白的”可能来自容器、资源、浏览器能力或渲染配置。SDK 提供结构化错误和诊断快照，帮助业务代码保留排查线索。

## 捕获加载错误

```ts
import { CerebroError } from '@cerebro3d/core'

try {
  await engine.assets.loadModelFromURL('/models/part.gltf')
} catch (error) {
  if (error instanceof CerebroError) {
    console.error(error.payload.code, error.payload.message)
  } else {
    console.error(error)
  }
}
```

创建引擎本身也可能失败，必须捕获 `CerebroEngine.create()` 的异常。初始化失败时通常没有可供读取诊断的实例。

## 读取诊断快照

```ts
const snapshot = engine.diagnostics.getSnapshot()

console.log(snapshot.sdkVersion)
console.log(snapshot.backend)
console.log(snapshot.runtime)
console.log(snapshot.resources)
console.log(snapshot.recentErrors)
```

快照还包含能力摘要、feature 配置、环境、场景摘要与近期降级记录。它描述一次读取时的状态，不是持续更新的数据源。

在[在线示例](/examples/viewer)中展开“运行诊断快照”，可以查看当前真实运行结果。

## 监听诊断事件

```ts
const off = engine.events.on('diagnostic', payload => {
  console.log(payload.level, payload.module, payload.code, payload.message)
})
```

日志输出等级可以通过 `diagnostics.logLevel` 配置。把运行状态绑定到页面时，保留必要的错误信息与恢复操作。

## 图形上下文丢失

```ts
const off = engine.events.on('renderContextLost', payload => {
  console.error(payload.backend, payload.message)
  // 更新业务界面，提示用户重新创建查看器实例。
})
```

上下文丢失时，引擎进入资源释放流程。恢复路径是等待旧实例释放后重新创建引擎，不要继续向失效实例提交操作。

## 渲染循环失败

`renderLoopFailed` 报告运行帧执行中的终止性故障，载荷为 `{ message: string }`。与上下文丢失一样，当前实例开始释放；禁用操作、记录原始错误并提供重建入口。完整事件名不应仅由教程手写列表维护，见 [EngineEventMap](/reference/events-event-map#engineeventmap)。

## 1.0.0 错误码速查

`CerebroError` 通过 `error.payload.code` 提供结构化错误码。可在本站搜索完整编码，结合 `message`、`cause` 和诊断快照定位具体故障。下表逐项对应 SDK 1.0.0 的内置编码。[封版错误码源码](https://github.com/CerrorJ/Cerebro3D-SDK/blob/0809092717749b8931404555ac8809d8aa926d64/packages/core/src/diagnostics/error-codes.ts)

| 错误码 | 含义 |
| --- | --- |
| `C3D-CORE-001` | 找不到容器 |
| `C3D-CORE-002` | 引擎初始化失败 |
| `C3D-CORE-003` | 引擎已销毁 |
| `C3D-CORE-004` | 引擎清理失败 |
| `C3D-CORE-005` | 引擎状态不允许此操作，例如容器仍被旧实例占用 |
| `C3D-CORE-006` | 引擎销毁失败 |
| `C3D-LIFECYCLE-001` | 生命周期钩子失败 |
| `C3D-RENDER-001` | 创建渲染器失败 |
| `C3D-RENDER-002` | 渲染循环失败 |
| `C3D-RENDER-003` | 渲染器未就绪 |
| `C3D-RENDER-004` | 请求的渲染后端不可用 |
| `C3D-CONTROL-001` | 控制器未就绪 |
| `C3D-ASSET-001` | 资源加载失败 |
| `C3D-ASSET-002` | 模型解析失败，包含 3MF 归档校验失败 |
| `C3D-ASSET-003` | 模型格式不受支持 |
| `C3D-EVENT-001` | 事件监听器抛出异常 |
| `C3D-TEXTURE-001` | 纹理加载失败 |
| `C3D-ENVIRONMENT-001` | 环境贴图加载失败 |
| `C3D-ENVIRONMENT-002` | 生成 PMREM 失败 |
| `C3D-COMPUTE-001` | 任务执行失败 |
| `C3D-COMPUTE-002` | 后端不支持计算任务 |
| `C3D-COMPUTE-003` | 找不到任务 |
| `C3D-COMPUTE-004` | 任务已在运行 |
| `C3D-COMPUTE-005` | 找不到资源 |
| `C3D-COMPUTE-006` | 任务绑定失败 |
| `C3D-COMPUTE-007` | 运行时绑定失败 |
| `C3D-COMPUTE-008` | 运行时协调失败 |
| `C3D-TSL-001` | 图激活失败 |
| `C3D-TSL-002` | 后端不支持此路径 |
| `C3D-TSL-003` | 找不到图 |
| `C3D-TSL-004` | 图已激活 |
| `C3D-TSL-005` | 图绑定失败 |
| `C3D-TSL-006` | 运行时绑定失败 |
| `C3D-TSL-007` | Provider 清理失败 |
| `C3D-WGPU-PFX-001` | 启用效果失败 |
| `C3D-WGPU-PFX-002` | 功能已关闭 |
| `C3D-WGPU-PFX-003` | 后端不支持此路径 |
| `C3D-WGPU-PFX-004` | 找不到效果 |
| `C3D-WGPU-PFX-005` | 效果已启用 |
| `C3D-WGPU-PFX-006` | 找不到管线 |
| `C3D-WGPU-PFX-007` | 效果绑定失败 |
| `C3D-WGPU-PFX-008` | 后处理绑定失败 |
| `C3D-WGPU-PFX-009` | 后处理协调失败 |
| `C3D-WGPU-PFX-010` | Provider 清理失败 |
| `C3D-WGPU-PFX-011` | 管线描述符无效 |
| `C3D-XR-001` | 会话启动失败 |
| `C3D-XR-002` | 功能已关闭 |
| `C3D-XR-003` | XR 不受支持 |
| `C3D-XR-004` | 找不到会话 |
| `C3D-XR-005` | 会话已激活 |
| `C3D-XR-006` | 另一会话已激活 |
| `C3D-XR-007` | 找不到能力 |
| `C3D-XR-008` | 会话绑定失败 |
| `C3D-XR-009` | 运行时绑定失败 |
| `C3D-XR-010` | 运行时协调失败 |
| `C3D-XR-011` | Provider 清理失败 |
| `C3D-PHYSICS-001` | 物理世界启动失败 |
| `C3D-PHYSICS-002` | 功能已关闭 |
| `C3D-PHYSICS-003` | 找不到物理世界 |
| `C3D-PHYSICS-004` | 物理世界已激活 |
| `C3D-PHYSICS-005` | 另一物理世界已激活 |
| `C3D-PHYSICS-006` | 物理世界尚未激活 |
| `C3D-PHYSICS-007` | 世界步进失败 |
| `C3D-PHYSICS-008` | 步进时间增量无效 |
| `C3D-PHYSICS-009` | 找不到物理后端 |
| `C3D-PHYSICS-010` | 世界绑定失败 |
| `C3D-PHYSICS-011` | 刚体绑定失败 |
| `C3D-PHYSICS-012` | 刚体协调失败 |
| `C3D-PHYSICS-013` | 停止物理世界失败 |
| `C3D-PHYSICS-014` | 销毁失败 |

## 按顺序排查

1. 查看容器实际宽高，确认画布存在。
2. 查看模型与外部资源请求是否成功。
3. 捕获创建和加载阶段的异常。
4. 记录诊断快照中的后端、运行状态与近期错误。
5. 使用教程默认模型复现，区分应用问题与模型问题。
