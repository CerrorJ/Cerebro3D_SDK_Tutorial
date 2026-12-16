# Compute：资源、任务与 Dispatch

Compute 用声明式资源、任务与 provider 管理计算过程。当前任务后端契约为 WebGPU；Basic provider 可验证编排，但不会替你执行真实 GPU 着色器。

## 前置条件

创建支持相应能力的引擎，检查实际 backend 与能力状态。真实 GPU 路径还需要应用提供活着的 `NativeWebGPUDevice`；设备 ownership 仍由应用持有。

## 生命周期骨架

<<< ../../examples/full-course.ts#compute

这里的 WGSL 是一个不写数据的最小 compute pass，用于展示注册、dispatch、结果与清理。不要把它当作已经完成数组计算、数据读回或性能优化的示例。

不传 device 时采用 Basic provider，仅用于观察任务和资源绑定契约。传入真实 device 时使用 `createWebGPUComputeProvider()`；同样必须在实际 GPU 环境执行验收。

## 获取真实设备

使用 HTTPS 或 localhost，并安装 WebGPU 的 TypeScript 全局类型：`pnpm add -D @webgpu/types`。在 `tsconfig.json` 的 `compilerOptions.types` 中加入 `@webgpu/types`，保留项目已有类型。

本章与 PostFX 示例共用 `examples/native-gpu.ts`，文件顶部导入：

<<< ../../examples/native-gpu.ts#gpu-imports

<<< ../../examples/native-gpu.ts#device

这里的应用设备可以与引擎内部渲染设备不同。每个 provider 固定使用一个设备；发生 `device.lost` 后，停止提交任务，等待当前操作结束，释放旧工作区，再重新获取设备、创建引擎和 provider。不要在 device resolver 中悄悄返回另一台设备。生产页面还需监听 `renderContextLost` 与 `renderLoopFailed`，终止性故障的恢复见[诊断](/guide/diagnostics)。

## 实战：计算平方并读回

<ClientOnly><NativeGpuDemo mode="compute" /></ClientOnly>

点击“运行平方计算”，期望读回 `[1, 4, 9, 16]`。重复执行不应增加已注册资源和任务的数量；“释放设备”后可以重新运行。没有 WebGPU 时显示失败原因，不使用模拟结果冒充成功。

<<< ../../examples/native-gpu.ts#readback

四个 workgroup 分别处理一个 `u32`，因此输出缓冲区需要 16 字节。`resourceBindings` 负责资源别名和访问权限；`runtimeBindings` 定义 16 字节的范围；dispatch 的 binding 0 对应 WGSL 的 group 0 / binding 0。provider 先执行自动 dispatch，再执行自定义 `dispatch` 回调，后者将数据复制到可映射缓冲区。相同 queue 的提交保持顺序，`mapAsync()` 等待读回可用；复制映射内容后立即 `unmap()`。

本例由 shader 写入所有输入值。注册资源的大小和标签只是元数据，不会把 JavaScript 数组上传到 GPU。需要外部输入时，应用应通过原生 queue 上传或 provider 回调完成写入，并为缓冲区配置相应 usage。工作组数量必须是正的 uint32 且不超过设备限制。

## 资源与视图

资源可声明缓冲或纹理相关种类、大小、对齐、格式和 texture extent。任务的 `resourceBindings` 将资源与访问权限关联；`runtimeBindings` 表达 buffer/texture view 等运行视图。

Dispatch 可提供 shader、入口函数、workgroups 和 bindings，也支持多个 dispatch。绑定 group/binding 索引、访问模式与 WGSL 定义必须一致。资源大小与纹理格式是实际 GPU 约束，不能凭类型检查推断兼容。

## 结果与错误

业务 `run` 回调与 provider dispatch 承担不同职责。读取 `compute.state` 中任务状态、运行次数、结果和指标；失败时保留原始错误和诊断信息。再次运行前确认上一次的资源清理与设备状态。

## 自定义 provider

Provider 负责资源和视图的创建/销毁、dispatch，以及运行结果。内置 WebGPU provider 还提供 pipeline/bind group 缓存、错误作用域与提交等待配置，逐项见[原生 Compute provider](/reference/compute-web-gpucompute-provider)和[Compute 类型](/reference/compute-types)。

退出时先等待正在运行的任务结束，再注销任务和资源，最后销毁应用设备。缓存复用为可选项；开启 pipeline/layout 复用时限制描述符集合的数量，避免每次交互生成唯一 shader 导致缓存持续增长。

验收时记录浏览器与 adapter、真实读回值、重复执行和释放后重建结果。类型检查通过只能证明调用契约一致；当前机器的设备证据见[本地验证记录](/resources/validation)。
