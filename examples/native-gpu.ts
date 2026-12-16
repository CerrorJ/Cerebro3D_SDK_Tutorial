// #region gpu-imports
import { CerebroEngine, createWebGPUComputeProvider, createWebGPUPostFXProvider } from '@cerebro3d/core'
// #endregion gpu-imports

// #region device
export async function createGPUWorkspace(host: HTMLElement, onLost: (message: string) => void) {
  if (!isSecureContext || !navigator.gpu) throw new Error('需要 HTTPS/localhost 和支持 WebGPU 的浏览器')
  const adapter = await navigator.gpu.requestAdapter()
  if (!adapter) throw new Error('浏览器没有提供 WebGPU adapter')
  const device = await adapter.requestDevice()
  let closing = false
  let lostMessage = ''
  // 设备由应用持有，不能把失效设备的 provider 静默切换到另一台设备。
  void device.lost.then(info => {
    lostMessage = `GPU 设备丢失：${info.message || info.reason}`
    if (!closing) onLost(lostMessage)
  })
  let engine: CerebroEngine
  try {
    engine = await CerebroEngine.create(host, { renderer: { backend: 'webgpu' } })
    if (engine.capabilities.state.backend !== 'webgpu' || lostMessage) {
      try { await engine.dispose() } catch (error) { console.error('初始化回滚失败', error) }
      throw new Error(lostMessage || '当前引擎没有使用 WebGPU')
    }
  } catch (error) {
    closing = true
    device.destroy()
    throw error
  }
  let disposal: Promise<void> | undefined
  const offs = [
    engine.events.on('renderContextLost', value => { lostMessage = value.message; if (!closing) onLost(lostMessage) }),
    engine.events.on('renderLoopFailed', value => { lostMessage = value.message; if (!closing) onLost(lostMessage) }),
  ]
  return {
    engine, device,
    assertAvailable() { if (closing || lostMessage) throw new Error(lostMessage || '工作区已关闭') },
    dispose() {
      return disposal ??= (async () => {
        closing = true
        offs.forEach(off => off())
        // 引擎先清理 provider，最后再销毁应用设备。
        try { await engine.dispose() } finally { device.destroy() }
      })()
    },
  }
}
// #endregion device

// #region readback
export async function computeSquares(engine: CerebroEngine, device: GPUDevice) {
  const resourceId = 'tutorial-square-data'
  const taskId = 'tutorial-square-task'
  const readback = device.createBuffer({ size: 16, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ })
  let ownsResource = false
  let ownsTask = false
  let output: number[] = []
  const provider = createWebGPUComputeProvider({
    device, autoDispatch: true, awaitSubmittedWorkDone: true,
    errorScope: 'validation', awaitErrorScope: true,
    storageBufferUsage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC,
    async dispatch(_context, runtime) {
      // 本函数明确传入原生 GPUDevice，因此这个 adapter handle 是原生 GPUBuffer。
      const buffer = runtime.resources[0]!.handle as GPUBuffer
      const encoder = device.createCommandEncoder()
      encoder.copyBufferToBuffer(buffer, 0, readback, 0, 16)
      device.queue.submit([encoder.finish()])
      await readback.mapAsync(GPUMapMode.READ)
      try { output = Array.from(new Uint32Array(readback.getMappedRange().slice(0))) }
      finally { readback.unmap() }
    },
  })
  try {
    ownsResource = engine.compute.registerResource({ id: resourceId, kind: 'storage-buffer', size: 16 })
    if (!ownsResource) throw new Error('计算资源 ID 已占用')
    ownsTask = engine.compute.registerTask({
      id: taskId, provider,
      resourceBindings: [{ resourceId, alias: 'data', access: 'read-write' }],
      runtimeBindings: [{ id: 'range', kind: 'buffer-range', resourceAlias: 'data', byteLength: 16 }],
      dispatch: {
        shaderCode: `
          @group(0) @binding(0) var<storage, read_write> data: array<u32>;
          @compute @workgroup_size(1)
          fn main(@builtin(global_invocation_id) id: vec3<u32>) {
            data[id.x] = (id.x + 1u) * (id.x + 1u);
          }`,
        workgroups: [4, 1, 1], bindings: [{ binding: 0, runtimeBindingId: 'range' }],
      },
      run() {}, // 业务生命周期回调；WGSL 由 provider 执行。
    })
    if (!ownsTask) throw new Error('计算任务 ID 已占用')
    await engine.compute.runTask(taskId)
    if (output.join(',') !== '1,4,9,16') throw new Error(`GPU 计算结果不符合预期：${output}`)
    return output
  } finally {
    if (ownsTask) engine.compute.unregisterTask(taskId)
    if (ownsResource) engine.compute.unregisterResource(resourceId)
    readback.destroy()
  }
}
// #endregion readback

// #region solid-pass
export async function drawCyanPass(engine: CerebroEngine, device: GPUDevice, canvas: HTMLCanvasElement) {
  const target = canvas.getContext('webgpu')
  if (!target) throw new Error('无法创建 WebGPU canvas context')
  const format = navigator.gpu.getPreferredCanvasFormat()
  // 同一份输出同时用于 canvas 呈现和像素读回，避免只核对状态标志。
  const texture = device.createTexture({ size: [canvas.width, canvas.height], format,
    usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC })
  const readback = device.createBuffer({ size: 256, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ })
  let ownsPipeline = false
  let ownsEffect = false
  let primaryError: unknown
  let failed = false
  try {
    target.configure({ device, format, alphaMode: 'opaque', usage: GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT })
    const provider = createWebGPUPostFXProvider({
      device, autoRender: true, awaitSubmittedWorkDone: true,
      errorScope: 'validation', awaitErrorScope: true,
      renderPassDescriptor: () => ({ colorAttachments: [{ view: texture.createView(),
        loadOp: 'clear', storeOp: 'store', clearValue: [0, 0, 0, 1] }] }),
    })
    ownsPipeline = engine.webgpuPostfx.registerPipeline({
      id: 'tutorial-cyan-pass', kind: 'render', stage: 'composite',
      providerDescriptor: { colorFormat: format, entryPoint: 'main', blendMode: 'replace',
        shaderCode: '@fragment fn main() -> @location(0) vec4<f32> { return vec4<f32>(0.0, 1.0, 1.0, 1.0); }' },
    })
    if (!ownsPipeline) throw new Error('PostFX 管线 ID 已占用')
    ownsEffect = engine.webgpuPostfx.registerEffect({ id: 'tutorial-cyan', provider,
      pipelineBindings: [{ pipelineId: 'tutorial-cyan-pass' }], enable() {} })
    if (!ownsEffect) throw new Error('PostFX 效果 ID 已占用')
    await engine.webgpuPostfx.enableEffect('tutorial-cyan')
    const encoder = device.createCommandEncoder()
    encoder.copyTextureToBuffer({ texture, origin: [canvas.width >> 1, canvas.height >> 1] },
      { buffer: readback, bytesPerRow: 256 }, [1, 1])
    encoder.copyTextureToTexture({ texture }, { texture: target.getCurrentTexture() }, [canvas.width, canvas.height])
    device.queue.submit([encoder.finish()])
    await readback.mapAsync(GPUMapMode.READ)
    let pixel: number[]
    try { pixel = Array.from(new Uint8Array(readback.getMappedRange().slice(0, 4))) }
    finally { readback.unmap() }
    if (format === 'bgra8unorm') [pixel[0], pixel[2]] = [pixel[2]!, pixel[0]!]
    if (pixel.join(',') !== '0,255,255,255') throw new Error(`PostFX 像素错误：${pixel}`)
    // 这是一帧独立目标渲染，不接入 SDK 场景主输出。调用方退出时解除 canvas 配置。
    return { pixel, dispose: () => target.unconfigure() }
  } catch (error) {
    failed = true
    primaryError = error
    throw error
  } finally {
    try {
      if (ownsEffect) await engine.webgpuPostfx.disableEffect('tutorial-cyan')
    } catch (error) {
      if (!failed) { failed = true; throw error }
      console.error('PostFX 回滚失败，保留原始错误', primaryError, error)
    } finally {
      if (ownsEffect) engine.webgpuPostfx.unregisterEffect('tutorial-cyan')
      if (ownsPipeline) engine.webgpuPostfx.unregisterPipeline('tutorial-cyan-pass')
      readback.destroy()
      texture.destroy()
      if (failed) target.unconfigure()
    }
  }
}
// #endregion solid-pass
