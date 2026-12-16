# 扩展 Provider 的共同契约

Provider 承接需要外部运行时或具体设备实现的能力。业务通过包根导出的接口编写适配，不导入内部 manager。

## 工厂与能力层次

| 能力 | 契约/基础实现 | 具体运行时实现 |
| --- | --- | --- |
| Physics | `createBasicPhysicsProvider` | `createRapierPhysicsProvider` |
| Compute | `createBasicComputeProvider` | `createWebGPUComputeProvider` |
| TSL | `createBasicTSLProvider` | `createThreeTSLProvider` |
| WebGPU PostFX | `createBasicWebGPUPostFXProvider` | `createWebGPUPostFXProvider` |
| XR | `createBasicXRRuntimeProvider` | `createWebXRRuntimeProvider` |

Basic 工厂用于协调、结果和生命周期验证；具体实现也需要自己的设备与资产验收。工厂全部参数和结果见[公开导出索引](/reference/index)。

## 生命周期与所有权

明确每一项资源由谁创建、谁复用、谁销毁。acquire/release、coordinate/decoordinate 和 create/dispose 必须成对处理。应用拥有的设备、纹理、媒体和回调资源不应被适配器随意销毁。

提供异步实现时，先记录已成功取得的资源，失败后按依赖逆序释放，避免清理异常覆盖最初故障。注销定义与停止运行是不同动作；先停止，再移除注册。

在 SDK 1.0.0 中，Compute、Physics、TSL、WebGPU PostFX 与 XR 五个管理器均保证两点运行边界：即使某个应用回调或清理钩子抛错，其余清理步骤仍会继续执行；引擎开始销毁后，新的注册/激活请求会被拒绝，晚到的异步结果不能重新激活或写入已销毁场景。

## 原生接口与适配接口

WebGPU provider 接受公开的原生设备类型与可测试 adapter 接口。自定义 adapter 必须实现实际提交的 descriptor，不能忽略顶点阶段、blend、depth 或错误作用域字段。

XR 同样区分可测试运行时和真实浏览器返回的会话。适配接口可以模拟能力，但无法证明真实权限与显示设备有效。

## 编写自己的 Provider

从对应 `*Provider` 接口、上下文与结果类型开始，让 TypeScript 检查每一个回调。再分别测试创建失败、运行失败、重复停止、引擎销毁及运行后状态，不仅验证 happy path 的最终值。

底层接口字段很多，完整声明由源代码自动同步，避免教程手写一个过时的低层 descriptor 子集。
