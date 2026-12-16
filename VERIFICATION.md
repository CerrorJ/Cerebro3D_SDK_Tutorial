# 本地验证记录

验证日期：2026-12-16。项目：Cerebro3D-Tutorial **1.0.0**；同步封版 SDK：**1.0.0**（Tag `v1.0.0`，MIT 许可证）。

## 封版来源与独立复建复核（2026-12-16）

- SDK `v1.0.0` 的本地标签与远端标签均指向 `0809092717749b8931404555ac8809d8aa926d64`。核对了该提交的 GitHub Actions 记录，Windows Node 22 和 24 软件检查、Firefox 和 WebKit 消费者任务均成功。[封版 CI](https://github.com/CerrorJ/Cerebro3D-SDK/actions/runs/49751137065)
- 在独立目录检出 SDK 的 `v1.0.0` 和指南修订内容。使用 Node 24.18.0 和 pnpm 10.23.0 按锁文件安装，SDK `pnpm build:core` 与指南 `pnpm build` 均通过。指南检查覆盖 445 个导出、31 个门面、211 个成员、26 个事件、35 处源码片段、113 个运行源码指纹和 11 项本地资产。诊断页的 70 个完整错误码与标签源码逐项比对一致。VitePress 仍报告已知的 SDK 分块体积提示。
- 在独立副本中临时改动 SDK 基线里的一条声明，`pnpm docs:sync` 在写参考文件前退出。恢复 SDK 基线后，`pnpm docs:check` 通过。
- 下载 GitHub Release 的实际 `.tgz`，核对 SHA-256、ESM 入口、类型声明和 MIT 许可证。在独立 TypeScript 应用中安装，严格类型检查和 Vite 生产构建通过，无头 Chrome 中成功创建并销毁 SDK 1.0.0 引擎。[SDK v1.0.0 发布资产](https://github.com/CerrorJ/Cerebro3D-SDK/releases/tag/v1.0.0)
- 无头 Chrome 验证了封版说明、安装与部署锚点、70 行诊断表及模型查看器。示例加载了 1 个模型，快照显示 `sdkVersion: "1.0.0"`、引擎状态为 `running`。硬件证据继续以 SDK 发布说明和下方历史记录为准。[SDK 发布说明](https://github.com/CerrorJ/Cerebro3D-SDK/blob/0809092717749b8931404555ac8809d8aa926d64/RELEASE_NOTES.md)

## 1.0.0 同步封版复核与验证（2026-12-16）

本节记录同级 `Cerebro3D-SDK` 正式封版 `1.0.0` 后的全量同步、缺失契约补齐与站点复验结果；下方保留 2026-10-22 的早期深度设备证据。

- **自动同步与契约基线**：
  - `pnpm assets:sync` / `pnpm assets:check`：同步并校验 11 项本地解码器、压缩教学样本（含 `triangle-draco.gltf` 换行符对齐）与许可证。
  - `pnpm docs:sync` / `pnpm docs:check`：从 SDK 1.0.0 源码内存生成并验证 445 个包根导出、31 个门面、211 项门面方法/属性、26 个事件及 85 个生成文件（`SDK_VERSION = "1.0.0"`）。
  - 人工复核 SDK 1.0.0 相比 `1.0.0-alpha.0` 的全部 3 处运行源码变更（`core/constants.ts` 版本号冻结为 `'1.0.0'`，`WebGLRenderBackend.ts` 与 `WebGPURenderBackend.ts` 画布 `data-engine` 属性更新为 `'Cerebro3D Engine'`），随后执行 `pnpm lessons:accept` 与 `pnpm lessons:check` 校验 35 处源码片段引用与 113 个运行源码文件指纹。
- **权威性补齐与过期引用清理**：
  - 全面清除站点导航、首页、指南、API、工程文档、项目说明中的 `1.0.0-alpha.0` / Alpha 未冻结描述，移除指向 SDK 已删除内部文档（`docs/zh/stable-release-plan.md`、`docs/zh/standards/`）的失效引用，统一指向 SDK 1.0.0 公开权威文档（`RELEASE_NOTES.md`、`docs/api/compatibility-contract.md`、`docs/api/runtime-providers.md`、`docs/zh/stable-migration-guide.md`、`LICENSE`）。
  - 补齐 1.0.0 关键权威契约：3MF ZIP32/DEFLATE 安全守卫限额（64 MiB 压缩 / 256 MiB 展开 / 4096 条目）与 `userData.__cerebroModelCacheUrl` 内部边界、`assets.clear()` 在途请求失效契约、完整 `C3D-*` 错误码速查表、`EngineRuntimeState` 五态与容器独占 `C3D-CORE-005`、部分清理容错、Scene JSON revision 1 键名安全（`__proto__`/`constructor`/`prototype`）与排序约定、PostFX 原生 blend/depth 映射、TSL `three@^0.183.2` 与 `afterRender` 采样时机，以及 1.0.0 硬件与浏览器覆盖边界。
- **构建与无头 Chrome 生产预览复验**：
  - `pnpm build`（含 `docs:check`、`lessons:check`、`assets:check`、`vue-tsc --noEmit` 与 VitePress 全站 133 页静态构建与链接检查）零错误通过。
  - 在 Windows 本地无头 Chrome 上访问生产预览（`http://127.0.0.1:4174/`）：首页版本徽章与封版提示均为 `1.0.0` 且无 `alpha` 字样；模型查看器画布 `data-engine="Cerebro3D Engine"`、诊断快照显示 `"sdkVersion": "1.0.0"` 且运行中；Draco / Meshopt / KTX2 三类压缩教学样本均加载成功且模型数为 1；错误码速查表、能力边界、封版状态页与 `SDK_VERSION = "1.0.0"` 常量参考均正常渲染；全过程控制台与未捕获页面异常数为 `0`。

---

## 早期增量补齐与深度设备验证（2026-10-22，1.0.0-alpha.0）

下方记录保留 2026-10-22 对原生 WebGPU、动态媒体、React StrictMode 与子路径部署的实机深度验证，不将其扩张为未实测硬件（第二物理 GPU、物理 XR 头显、物理 Apple 真机 Safari）的认证。

- 新增真实设备获取/丢失处理、Compute 平方读回、原生 PostFX 青色输出及像素读回、Draco/Meshopt/KTX2 本地完整配置、Data/Canvas/视频资源生命周期、React TSX 组件与原生 XR 控件源码。
- XR 教程补充 WebGL 要求、原生 WebGPU 拒绝、5 秒首帧时限、逐眼渲染、XR 期间后处理绕过、迟到权限会话清理与终止故障重建。
- API 检查仍为 445 个导出、31 个门面、211 项方法/属性和 26 个事件。新增 35 处源码片段引用校验、113 个运行源码文件指纹和 11 项本地模型/解码器/许可证检查。
- 负向验证：临时改变运行源码基线、临时移除 readback region，均被 `lessons:check` 拒绝；使用 finally 恢复后检查通过。没有改动 SDK 源码。
- 最终 `pnpm build` 通过 API、片段/运行源码、资产、TS/TSX/Vue 类型及静态构建检查；仍存在已知的大分块体积提示。重启生产预览后，最终产物中的纹理视频注册/清理与 Draco 加载再次通过。

浏览器：Windows、Headless Chrome 155。WebGPU 使用 `agent-browser --webgpu`，实际 adapter 为 Intel / gen-12lp，`isFallbackAdapter: false`；没有用 Basic provider 替代 GPU 结果。

| 操作 | 实际结果 |
| --- | --- |
| Compute 执行、重复执行、释放后重建 | 实际读回 `[1,4,9,16]` |
| PostFX 渲染、重复渲染、释放后重建 | 可见青色；中心 RGBA `[0,255,255,255]` |
| Draco、Meshopt、KTX2 依次加载 | 三种均成功，模型数始终为 1 |
| Data/Canvas 创建及重复替换 | 注册数量保持 2 |
| 本地有效 WebM 视频 | 64×64，注册后总数 3 |
| 损坏视频及有效视频重试 | 报解码错误，注册数回落 2；重试恢复 3 |
| 清理本示例资源 | 注册数 0，无视频预览残留 |
| React 开发 StrictMode，快速重挂载 12 次 | 最终就绪、可见画布 1；卸载为 0；再次挂载恢复 |
| 390px React 与纹理示例 | 无整页横向溢出，视频及按钮可操作 |
| `/tutorial/` 深层页面直接打开 | 文档与组件正常加载 |
| 子路径 Draco、Meshopt、KTX2 | 三种加载成功，模型与解码器请求均带 `/tutorial/` |
| 子路径图标、搜索“平方” | 图标为 `/tutorial/logo.svg`，搜索进入正确锚点并实际完成 Compute |

以上最终成功会话没有未捕获页面异常。生成测试视频时，首个录制只有容器头、无有效帧，示例正确拒绝；改为录制实际帧后成功。子路径初次验证发现 VitePress preview 忽略 CLI outDir、服务了根路径旧产物；已增加构建/预览共用的 `DOCS_OUT_DIR` 配置并使用独立子路径产物重新验证，根路径产物未被覆盖。

截图：`.impeccable/review/completion-postfx.png`、`completion-media-mobile.png`。本轮浏览器操作由主代理执行，未声称新增独立审查。

尚未验证真实头显、其他 GPU、全部模型格式及变体、多 pass 混合/深度、线上托管和长期 GPU 内存稳定性。原生 PostFX 示例输出到独立目标，不表示已自动接入 SDK 场景最终合成；动态纹理门面没有公开注册 ID 的模型绑定或 Data/Canvas 增量更新接口。

## 全面覆盖扩充后的验证

该次扩充时的 132 个 Markdown 页面涵盖 31 个公开门面、211 项门面方法/属性、445 个包根导出和 26 个事件。原有独立视觉审查记录适用于初版页面。

- 从当前 SDK 源码在内存中生成声明，完整同步 85 项生成文件，并通过 `pnpm docs:check`。
- 临时修改生成参考后，覆盖检查按预期拒绝漂移；已恢复文件，再次检查通过。
- `pnpm build` 通过覆盖检查、包含全部课程与真实 TSL 工厂的类型检查，以及全站链接和静态构建。
- 真实浏览器从覆盖表进入 `engine.compute`，再跳转到 `ComputeTaskDefinition` 类型锚点。
- 搜索 `createRapierPhysicsProvider`，得到对应工厂参考，回车可进入正确锚点。
- 自带动画模型成功播放 `Lift`，过渡到 `Turn`，暂停与恢复均返回正确状态；该会话未产生未捕获页面异常。
- 390 像素宽度下类型索引无整页横向溢出，文档导航可以展开；桌面覆盖表和动画页面已检查截图。
- 补齐 `renderLoopFailed` 恢复说明，并核对标注、覆盖层和测量的记录能力，不声称 SDK 自动提供完整 DOM 显示层。

新增截图位于 `.impeccable/review/full-coverage.png`、`full-animation-desktop.png`、`full-reference-mobile.png`。

WebGPU、Compute、真实 TSL shader、原生 PostFX、Rapier 完整碰撞与 XR 头显没有在本次任务中完成所有目标设备的运行认证。相应章节提供完整契约、接入步骤、可编译示例与验收要求，明确区分文档覆盖和设备验证。

## 构建

- SDK 的 `pnpm build:core` 通过。
- 教程的 `pnpm build` 通过，包含 `vue-tsc --noEmit` 与 VitePress 静态构建、文档链接检查。
- 已生成 `docs/.vitepress/dist/`。
- SDK 动态分块约 4.2 MB，构建提示体积较大；未将提示当作构建失败。

## 真实浏览器操作

使用 Windows 上的 Headless Chrome 155，通过本地开发服务与生产预览服务操作页面。

| 场景 | 结果 |
| --- | --- |
| 首页“快速上手”跳转 | 到达 `/guide/quick-start.html` |
| 中文搜索“尺寸” | 返回“相机与视口 > 容器尺寸变化”，回车能导航到对应锚点 |
| 搜索 `selectionChanged` | 返回事件、选择与组件源码相关章节 |
| 1440×1000 桌面与 390×844 手机视口 | 首页、正文和示例可读，无整页横向溢出 |
| 手机主菜单与文档导航 | 可展开并导航 |
| 明暗主题 | 文档和工具栏切换正常 |
| 默认 glTF 模型 | WebGL 加载完成，诊断显示引擎运行中、模型加载成功 |
| 点击 `Housing` 后改色 | 更新部件颜色并显示成功状态 |
| 未选中时点击改色 | 提示先选择部件 |
| 切换网格、坐标轴 | 控件可操作 |
| 打开本地 `part.gltf` | 加载成功 |
| 打开损坏的 `.glb` | 显示加载失败，恢复示例后重新加载成功 |
| 诊断面板 | 显示真实运行快照 |
| 390 与 1440 宽度间调整 | 当前查看器继续显示模型 |
| 离开查看器页面 | 新页面中画布数量为零 |
| 新浏览器会话运行生产示例 | 无未捕获页面异常 |

## 视觉检查

主题和示例的检测器扫描结果为零项。独立审查者查看了首页、正文、模型查看器、深色模式和搜索的八张截图，结论为 `ship`，范围限于实际截图与抽查源码。

本机截图与审查记录保存在 `.impeccable/review/`，该目录不纳入版本控制。

## 初版验证范围

手机布局通过浏览器视口模拟检查，未使用真实手机。没有验证 WebGPU、XR 头显或全部模型格式，也未部署到线上或子路径环境。

仅通过 DOM 检查确认离开页面后画布移除，不将其当作完整 GPU 内存释放或长期运行稳定性的证明。生命周期处理另外通过示例源码检查与类型检查核对。
