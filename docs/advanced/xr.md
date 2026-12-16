# XR：能力、会话与运行绑定

XR 将 capability、session 和 runtime binding 分开管理。启动 immersive 会话需要真实运行时、浏览器许可和用户激活，类型存在并不表示当前设备可进入 VR/AR。

## 注册会话

<<< ../../examples/full-course.ts#xr

先调用 `registerXR()` 得到会话控制器，再在用户点击处理器中直接调用 `controller.start()`，并捕获拒绝。退出页面时等待 `controller.dispose()`。

不传运行时时使用 Basic provider，模拟的是协调和清理契约，不会打开头显。真实路径传入兼容的 WebXR runtime，或使用公开的原生 runtime 类型；应用应在自己的浏览器入口取得并验证运行时。

## Capability 与 RuntimeBinding

Capability 种类包括 reference-space、input-source、hit-test、anchor、layer。会话通过 capabilityBindings 声明 required/optional，通过 runtimeBindings 解析空间、输入与 hit-test 等具体对象。

声明种类不等于所有种类都被当前 provider 实现。reference-space 类型、左右手、target ray、profile 和 hit-test entityTypes 必须与设备能力匹配。optional 能力缺失时的业务降级和 required 能力失败应分别处理。

## 会话权限与渲染

真实 WebXR 场景渲染要求创建 **WebGL** 引擎：

<<< ../../examples/native-xr.ts#native-xr

这段从同目录 `full-course.ts` 导入本页的 `registerXR()`，返回引擎和释放函数。在页面挂载时安装，加载业务模型后开放进入按钮；卸载时调用返回对象的 `dispose()`。调用安装函数期间若页面已卸载，也应等待安装结束后立即释放返回对象。应用先检查 `navigator.xr`；缺少原生 runtime 时禁用进入按钮，不能落入 Basic provider 后报告头显成功。原生 WebGPU 后端目前不支持 XR 场景渲染，会在请求用户权限前拒绝启动。

在安全上下文中验证会话权限。用户激活会过期，不要在点击后先执行一串无关的 await 再请求 immersive 会话。退出按钮、系统结束和上下文丢失都需要停止与清理。

原生会话接入 Three 的 WebXR manager，建立 projection layer 或兼容的 WebGL layer，使用逐眼相机渲染 SDK 场景。XR RAF 推进与普通页面相同的时间和事件链路。进入 XR 时绕过屏幕后处理并记录诊断；会话结束后恢复普通 RAF 和视口尺寸更新。

启动最多等待 **5 秒**，确认收到带 viewer cameras 的场景首帧。`lastStartResult.metrics.renderFrameCount` 是首帧计数，`renderedViewCount` 是该帧的相机数；它们不能证明整段会话持续稳定，也不能代替头显中的视觉检查。`renderLoopProbe` 是额外的运行证据，不是持续渲染认证。

## 权限等待、退出与异常恢复

页面退出时先移除进入/退出按钮的监听，再等待 `controller.dispose()` 和引擎 `dispose()`，捕获释放失败。引擎释放会使未完成的权限请求失效；迟到的原生会话会被结束，不应再次更新已卸载页面。

取消尚未完成的 Three 原生渲染设置，或原生清理失败，可能通过 `renderLoopFailed` 终止当前引擎。此时禁用操作、等待释放并重新创建引擎，不要仅重试旧会话。SDK 已处理原生设置期间的结束回调隔离，使用方无需修改 `node_modules`。

## 验收记录

记录浏览器、设备、会话模式、输入设备、参考空间、权限操作、进入/退出结果。Basic/fixture 通过不能替代真实头显验证。示例不承诺没有设备时也可执行沉浸会话。

至少验证：拒绝权限、进入/退出两次、权限等待时离开页面、首帧超时、头显系统主动结束、桌面渲染恢复。真实设备接入后，可在 **SDK 仓库根目录**执行：

```sh
pnpm build:core
pnpm -C apps/playground run smoke:xr-hardening-browser --serve --headed --backend webgl --xr-runtime webxr --user-activation click --require-real-device-coverage --timeout-ms 120000 --output ../../artifacts/release/xr-device.report.json --summary-output ../../artifacts/release/xr-device.summary.json
```

需要在浏览器中亲自操作许可。无设备、拒绝权限或没有 XR 帧时检查应失败；不能改用 Basic provider 来通过真实设备验收。

完整 API：[xr](/api/facades/xr)，全部会话、能力、回调与原生类型见 [XR 类型](/reference/xr-types)及 [runtime provider](/reference/xr-web-xrruntime-provider)。
