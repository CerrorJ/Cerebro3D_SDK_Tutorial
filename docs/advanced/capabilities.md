# 高级能力边界

SDK `1.0.0` 已冻结包根公开 API 与 revision 1 场景快照，并完成了软件级、跨浏览器及单卡原生 WebGPU 验证；但 WebGPU、Compute、TSL、WebGPU PostFX、Physics 与 WebXR 仍依赖浏览器和硬件运行时支持。把“有 API”“fixture 通过”“已覆盖硬件/浏览器”和“目标设备实测通过”区分开，会更容易制定接入计划。

## 能力状态怎样判断

| 证据 | 可以说明什么 |
| --- | --- |
| 包导出了类型与门面 | 存在 1.0.0 冻结的公开接入契约 |
| feature 配置启用 | 配置门控允许该功能 |
| provider fixture 通过 | 在受控场景下契约和生命周期被执行 |
| SDK 1.0.0 已记录硬件/浏览器证据 | 在指定设备与 CI 环境下有运行证据 |
| 业务目标环境实测通过 | 满足具体业务机型、驱动与资产要求 |

上一个层级不能直接替代下一个层级。

## 1.0.0 硬件与浏览器覆盖边界

- **跨浏览器打包消费者**：发布说明记录了 Chrome、Edge、Firefox 和 WebKit 消费者套件的验证。封版提交的 CI 记录包含 Windows Node 22/24 软件检查及 Firefox、WebKit 消费者任务。macOS 和 iOS 真机上的 Safari 仍需实测。[SDK 发布说明](https://github.com/CerrorJ/Cerebro3D-SDK/blob/0809092717749b8931404555ac8809d8aa926d64/RELEASE_NOTES.md) · [封版 CI](https://github.com/CerrorJ/Cerebro3D-SDK/actions/runs/49751137065)
- **原生 WebGPU**：1.0.0 发布说明记录了 Windows / Intel UHD 770 单卡上的 Compute 读回、四个 pass 的 PostFX 和真实 Three TSL 验证。第二块物理 GPU 与其他驱动组合仍需实测。
- **WebXR**：原生场景渲染仅支持 **WebGL** 后端（WebGPU 后端显式拒绝），在软件/provider 套件中完成了 projection layer 与首帧链路验证，尚未在物理 XR 头显上实测。
- **压缩解码**：KTX2 与 Meshopt 需要应用自行托管并正确配置解码/转码资产。
- **场景快照**：Scene JSON（revision 1）是诊断与检查快照，不包含顶点缓冲、贴图像素、动画片段或回调，不提供无损场景恢复导入。

## 主要验证方向

| 方向 | 接入前需要核对 |
| --- | --- |
| WebGPU | 浏览器、适配器、后端初始化、驱动兼容性与降级行为 |
| Compute / TSL | provider、任务或图定义、目标 GPU 实测与着色器编译证据 |
| WebGPU PostFX | 效果管线、目标纹理与资源生命周期 |
| Physics | provider（Basic / Rapier WASM）、世界与刚体定义、步进与销毁契约 |
| XR | 安全上下文、WebGL 后端、用户激活、会话权限与真实头显 |
| KTX2 / Meshopt | 应用是否托管并正确配置解码资源路径 |

## 基础接入建议

先使用 WebGL、自包含模型与纯色环境走通业务流程。确认加载、交互、组件卸载和错误恢复后，再逐项加入高级能力，分别记录目标硬件的验证结果。

## 发布与验收文档入口

SDK 封版文档与验收命令分别汇总在[权威参考来源](/resources/status#权威参考来源)与[SDK 包交付](/engineering/deployment#sdk-包交付)。
