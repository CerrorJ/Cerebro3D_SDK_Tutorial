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

依据同级 SDK 1.0.0 `RELEASE_NOTES.md` 的公开边界说明：

- **跨浏览器打包消费者**：已在 Windows（Node 22 / 24）及 Chrome、Edge、Firefox、WebKit 消费者套件上通过真实 `.tgz` 验证；但 WebKit 自动化不代表对物理 macOS / iOS 真机 Safari 的认证。
- **原生 WebGPU**：仅在 Windows / Intel UHD 770 单物理 GPU 上完成原生实测（包含 Compute 读回、四通道 PostFX、真实 Three TSL 与 30 分钟 soak）；未覆盖第二物理 GPU/独立显卡驱动组合。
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

同级 SDK 1.0.0 仓库保留了以下权威公开文档供进一步核对：

- `RELEASE_NOTES.md`：1.0.0 封版摘要、CI 证据与硬件覆盖边界。
- `docs/api/compatibility-contract.md`：包根 API 冻结规则、revision 1 快照契约、Three TSL 与原生 WebGPU/XR 互操作约定。
- `docs/api/runtime-providers.md`：原生 Compute、PostFX、TSL 与 WebXR 应用示例及真实头显验收命令。
- `docs/zh/stable-migration-guide.md`：外部打包接入、生命周期、3MF 守卫与迁移指南。

在 SDK 仓库中，可通过 `pnpm check:api`、`pnpm check:package --browser`（或 `--webgpu`）与 `pnpm check:release --full` 复现发布验收；高级能力在业务交付前仍需在目标硬件上独立验证。
