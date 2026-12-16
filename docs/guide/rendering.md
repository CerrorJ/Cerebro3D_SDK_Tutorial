# 渲染后端

SDK 支持通过 `renderer.backend` 选择后端策略。教程基础示例显式使用 WebGL，便于先确认常规模型接入流程。

## 可用策略

| 值 | 当前含义 |
| --- | --- |
| `'webgl'` | 显式请求 WebGL |
| `'webgpu'` | 显式请求 WebGPU，需要浏览器与适配器支持 |
| `'auto'` | 自动选择；当前优先使用 WebGL |

```ts
const engine = await CerebroEngine.create(container, {
  renderer: { backend: 'webgl' },
})
```

不要将 `'auto'` 理解成“优先选择 WebGPU”。实际结果应从运行状态读取。

## 查询实际后端

```ts
console.log(engine.capabilities.state.backend)
console.log(engine.capabilities.hasFeature('backend:webgl'))
console.log(engine.diagnostics.getSnapshot().recentDegradations)
```

请求策略与实际运行能力是两件事。业务按钮是否可用，应结合运行状态和具体能力检查。

## 尝试 WebGPU

```ts
const engine = await CerebroEngine.create(container, {
  renderer: { backend: 'webgpu' },
})
```

需要在安全上下文及支持的浏览器、GPU 环境中验证。显式请求不能被视为必然成功，也不能被视为完整功能兼容承诺。

## 高级能力分开验证

WebGPU 渲染可用，不表示 Compute、TSL、WebGPU PostFX 或 XR 已经可用。这些模块有各自的 provider、状态与设备要求。

在集成前阅读[高级能力边界](/advanced/capabilities)，并针对实际目标硬件验证。
