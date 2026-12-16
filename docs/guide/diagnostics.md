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

`CerebroError` 统一通过 `error.payload.code` 暴露结构化错误码（来源：`packages/core/src/diagnostics/error-codes.ts`）。业务日志和故障分类应匹配前缀或具体编码，而不要依赖错误文案文本：

| 模块前缀 | 关键错误码与含义 |
| --- | --- |
| `C3D-CORE-*` | `001` 容器不存在；`002` 初始化失败；`003` 引擎已销毁；`004` 清理失败；`005` 非法状态或容器已被运行中/释放中实例占用；`006` 销毁失败 |
| `C3D-RENDER-*` | `001` 渲染器创建失败；`002` 渲染循环故障；`003` 渲染器未就绪；`004` 请求后端不可用 |
| `C3D-ASSET-*` | `001` 资源加载失败；`002` 模型解析失败（含 3MF 归档守卫拒绝）；`003` 不支持的格式 |
| `C3D-TEXTURE-*` | `001` 纹理加载失败 |
| `C3D-ENVIRONMENT-*` | `001` 环境贴图加载失败；`002` PMREM 生成失败 |
| `C3D-LIFECYCLE-*` / `CONTROL` / `EVENT` | `C3D-LIFECYCLE-001` 生命周期钩子失败；`C3D-CONTROL-001` 控制器未就绪；`C3D-EVENT-001` 事件监听器抛出异常 |
| `C3D-COMPUTE-*` | `001` 任务失败；`002` 后端不支持；`003` 任务未找到；`004` 任务运行中；`005` 资源未找到；`006`–`008` 绑定与协调失败 |
| `C3D-TSL-*` | `001` 图激活失败；`002` 后端不支持；`003` 图未找到；`004` 图已激活；`005`–`006` 绑定失败；`007` provider 清理失败 |
| `C3D-WGPU-PFX-*` | `001` 效果启用失败；`002` 功能门控关闭；`003` 后端不支持；`004`–`006` 效果/管线状态错误；`007`–`011` 绑定、协调、清理或描述符失败 |
| `C3D-XR-*` | `001` 会话启动失败；`002` 功能关闭；`003` XR 不支持；`004`–`007` 会话/能力状态错误；`008`–`011` 绑定、协调或清理失败 |
| `C3D-PHYSICS-*` | `001` 世界启动失败；`002` 功能关闭；`003`–`006` 世界状态错误；`007`–`008` step 失败或非法 delta；`009`–`014` 后端/刚体绑定、停止与销毁失败 |

## 按顺序排查

1. 查看容器实际宽高，确认画布存在。
2. 查看模型与外部资源请求是否成功。
3. 捕获创建和加载阶段的异常。
4. 记录诊断快照中的后端、运行状态与近期错误。
5. 使用教程默认模型复现，区分应用问题与模型问题。
