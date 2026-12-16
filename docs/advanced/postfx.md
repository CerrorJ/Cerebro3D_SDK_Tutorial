# WebGPU PostFX：管线与效果

WebGPU PostFX 通过独立的 pipeline、effect 与 provider 组织 GPU 工作，和基础 `postprocessing` 语义门面分别维护。

## 生命周期骨架

<<< ../../examples/full-course.ts#postfx

不传设备时使用 Basic provider，适合核对启用、停用、引用与回滚契约。传入实际 device 后使用原生 provider。示例 pass 不写图像，不能据此宣称已经实现可见的场景后处理。

## 实战：青色输出与像素读回

先阅读 [Compute 的设备初始化](/advanced/compute#获取真实设备)。下面使用同一套工作区：原生 provider 向应用纹理绘制全屏青色，再复制到独立画布，并读回中心像素。

共享源码的导入：

<<< ../../examples/native-gpu.ts#gpu-imports

<ClientOnly><NativeGpuDemo mode="postfx" /></ClientOnly>

点击“渲染青色通道”，应看到青色画布，以及 RGBA `[0, 255, 255, 255]`。读回值来自实际渲染目标。原生存储为 BGRA 时，代码会转换为 RGBA 后比较；缓冲区行跨度按 256 字节对齐。

<<< ../../examples/native-gpu.ts#solid-pass

`enableEffect()` 提交配置的 pass 一次，不会自动安装连续的场景合成循环。此示例的输入是常量颜色，输出是业务独立画布；它不对 SDK 主场景进行滤镜处理。读回完成后停用并注销效果和管线，保留画布配置用于呈现；调用返回的 `dispose()` 解除配置，再释放工作区设备。失败时同样执行回滚，并保留最初的错误。

## Render 与 Compute 管线

管线种类为 render 或 compute，阶段可以标记 setup、main、composite。provider descriptor 声明 WGSL、入口、workgroups、颜色/深度格式与 blend mode。

内置 render 路径提供默认全屏三角形顶点阶段；可以通过 `vertexShaderCode` 与 `vertexEntryPoint` 替换。片段输入 UV 位于 location 0。`blendMode` 映射到原生 WebGPU 颜色/透明度混合分量：`replace` 关闭混合，`alpha` 使用源 alpha 与 `one-minus-src-alpha`，`additive` 使用源 alpha 与 `one`。启用深度的全屏 pass 不写入深度（`depthWriteEnabled: false`）且比较函数为 `always`；自定义 adapter 必须接受包含完整顶点、混合与深度字段的原生描述符。

## 接入真实渲染目标

简单 `autoRender` / `autoDispatch` 并不自动给你 SDK 场景颜色纹理或完整的资源 bind group。需要组合实际场景输入时，由应用通过 provider 的 `applyEffect` 等回调编码资源与 pass，并确认目标设备和 texture 生命周期。

`postProcessingBindings` 是与基础后处理状态的绑定契约，不应解释成任意 shader 已自动接入场景最终输出。

## 失败、缓存与释放

Provider 支持 pipeline 复用、提交等待和错误作用域。创建、编码、提交中的失败应成对关闭 error scope，并保留首要错误。停用效果后释放引用，再注销效果与管线，不要在 GPU 仍使用设备时销毁设备。

真实验收需要检查像素读回、混合/深度、重复启停和失败回滚。完整接口见 [webgpuPostfx](/api/facades/webgpuPostfx)，所有原生适配与 provider 选项可从[全部公开导出](/reference/index)进入。

本页提供可见输出及精确像素检查；多 pass 混合、深度与场景输入组合仍应使用业务资源单独验收。开启复用时限制缓存中的描述符数量，设备丢失后重建 provider，不能沿用旧设备上的管线。
