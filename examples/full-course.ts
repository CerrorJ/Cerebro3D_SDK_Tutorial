/** 教程中的真实源码片段。每段由 vue-tsc 校验，调用方需先创建引擎。 */
import {
  SCENE_SERIALIZATION_SCHEMA_VERSION,
  createBasicComputeProvider, createBasicPhysicsProvider, createBasicTSLProvider,
  createBasicWebGPUPostFXProvider, createBasicXRRuntimeProvider,
  createRapierPhysicsProvider, createWebGPUComputeProvider, createWebGPUPostFXProvider,
  createWebXRRuntimeProvider,
  type CerebroEngine, type NativeWebGPUDevice, type WebXRRuntime, type NativeWebXRRuntime,
} from '@cerebro3d/core'

// #region scene
export function inspectScene(engine: CerebroEngine) {
  const summary = engine.scene.summary
  const housing = engine.scene.findByName('Housing')
  const bounds = engine.scene.getBoundsByName('Housing')
  console.log(summary.loadedModelCount, housing?.type, bounds?.size)
  return engine.scene.serialize()
}
// #endregion scene

// #region transforms
export function editHousing(engine: CerebroEngine) {
  if (!engine.selection.selectByName('Housing')) return false
  engine.transform.setPositionOnSelection([0, 1.2, 0])
  engine.transform.setRotationOnSelection([0, Math.PI / 4, 0])
  engine.transform.setScaleOnSelection([1.2, 1.2, 1.2])
  engine.gizmo.setEnabled(true)
  engine.gizmo.setMode('translate')
  engine.gizmo.setSpace('local')
  return engine.gizmo.attachSelection()
}

export function stopEditing(engine: CerebroEngine) {
  engine.gizmo.detach()
  engine.gizmo.setEnabled(false)
  engine.transform.resetByName('Housing')
}
// #endregion transforms

// #region highlighting
export function highlightSelection(engine: CerebroEngine) {
  engine.highlight.setHoverEnabled(true)
  engine.highlight.setHoverColor('#64d9ad')
  engine.highlight.setSelectionEnabled(true)
  engine.highlight.setSelectionColor('#c78c42')
  engine.selection.selectByName('Housing')
  return () => engine.highlight.clear()
}
// #endregion highlighting

// #region textures
export async function applyTexture(engine: CerebroEngine, objectName: string, url: string) {
  const applied = await engine.textures.applyColorMapByName(objectName, url)
  if (!applied) throw new Error('目标对象不存在或不支持该纹理操作')
  return () => engine.textures.clearChannelByName(objectName, 'color-map')
}

export function registerCanvas(engine: CerebroEngine, canvas: HTMLCanvasElement) {
  const texture = engine.textures.registerCanvasTexture(canvas, { label: '业务画布' })
  // 注册资源并不等于已经将资源绑定到模型；应用贴图需使用相应门面。
  return () => engine.textures.clearRegisteredTexture(texture.id)
}
// #endregion textures

// #region measurement
export function measurePart(engine: CerebroEngine) {
  const distance = engine.measurements.measureDistanceBetweenPoints([0, 0, 0], [3, 0, 0], { label: '长度' })
  const angle = engine.measurements.measureAngleBetweenPoints([1, 0, 0], [0, 0, 0], [0, 1, 0])
  const area = engine.measurements.measureTriangleAreaBetweenPoints([0, 0, 0], [3, 0, 0], [0, 2, 0])
  console.log(distance, angle, area)
  return () => [distance, angle, area].forEach(item => engine.measurements.clear(item.id))
}
// #endregion measurement

// #region annotations
export function annotatePart(engine: CerebroEngine) {
  const worldLabel = engine.annotations.addWorldLabel('装配中心', [0, 2.5, 0])
  const objectLabel = engine.annotations.addObjectLabel('Housing', '壳体')
  if (objectLabel) engine.annotations.update(objectLabel.id, { text: '壳体 · 已检查' })
  engine.annotations.setVisible(worldLabel.id, true)
  return () => {
    engine.annotations.clear(worldLabel.id)
    if (objectLabel) engine.annotations.clear(objectLabel.id)
  }
}
// #endregion annotations

// #region overlays
export function addBusinessOverlays(engine: CerebroEngine) {
  const label = engine.overlays.addCss3DObject('Housing', '状态：正常')
  const hud = engine.overlays.addHudItem('装配件检查', [16, 16])
  engine.overlays.update(hud.id, { content: '装配件检查 · 进行中' })
  return () => {
    if (label) engine.overlays.clear(label.id)
    engine.overlays.clear(hud.id)
  }
}
// #endregion overlays

// #region shadows
export function configureShadow(engine: CerebroEngine) {
  engine.shadow.setEnabled(true)
  engine.shadow.setQuality('medium')
  engine.shadow.setBias(-0.0001)
  engine.shadow.setNormalBias(0.02)
  engine.shadow.setCoverage(10)
  engine.shadow.setMaxDistance(50)
  const cast = engine.shadow.setCastByName('Housing', true)
  const receive = engine.shadow.setReceiveByName('Base', true)
  return { cast, receive, state: engine.shadow.state }
}
// #endregion shadows

// #region postprocessing
export function configurePostProcessing(engine: CerebroEngine) {
  engine.postprocessing.setEnabled(true)
  engine.postprocessing.applyPreset('clarity')
  engine.postprocessing.applyQualityProfile('balanced')
  engine.postprocessing.applyViewMode('inspect')
  engine.postprocessing.setOutlineScope('selection-only')
  engine.postprocessing.applyBloomStyle('subtle')
  engine.postprocessing.setToneMapping('aces')
  engine.postprocessing.setToneMappingExposure(1)
  engine.postprocessing.setResolutionStrategy('auto-balanced')
  console.log(engine.postprocessing.state.support)
  return () => engine.postprocessing.restoreBaseSemantic()
}
// #endregion postprocessing

// #region animation
export function playAnimation(engine: CerebroEngine, objectName: string) {
  const clips = engine.animation.listClipsByName(objectName)
  if (!clips.length) return false
  const played = engine.animation.playClipByName(objectName, clips[0]!.name, {
    loop: 'repeat', speed: 1, fadeInSeconds: 0.2,
  })
  engine.time.setTimeScale(0.5)
  return played
}

export function sequenceAnimation(engine: CerebroEngine, objectName: string) {
  const clips = engine.animation.listClipsByName(objectName)
  if (clips.length < 2) return false
  return engine.animation.playSequenceByName(objectName, clips.map(clip => clip.name), {
    mode: 'repeat-sequence', iterationCount: 2, transitionSeconds: 0.3,
  })
}

export function transitionAnimation(engine: CerebroEngine, objectName: string, clipName: string) {
  return engine.animation.transitionClipByName(objectName, clipName, { transitionSeconds: 0.3 })
}
// #endregion animation

// #region exporting
export function downloadSnapshot(engine: CerebroEngine) {
  if (!engine.exporters.supports('scene-json')) throw new Error('不支持场景 JSON 导出')
  const artifact = engine.exporters.exportSceneJson({ filename: 'assembly.json', pretty: true })
  const parsed: unknown = JSON.parse(artifact.text)
  if (!parsed || typeof parsed !== 'object' || !('schemaVersion' in parsed)
    || parsed.schemaVersion !== SCENE_SERIALIZATION_SCHEMA_VERSION) throw new Error('快照版本不匹配')
  const url = URL.createObjectURL(new Blob([artifact.text], { type: artifact.mimeType }))
  const link = document.createElement('a')
  link.href = url
  link.download = artifact.filename
  document.body.append(link)
  link.click()
  link.remove()
  // 给浏览器一次使用下载 URL 的机会，再释放它。
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  return artifact
}
// #endregion exporting

// #region inspection
export function readRuntime(engine: CerebroEngine) {
  const objects = engine.inspector.state.objects
  const performance = engine.performance.state
  const debug = engine.debug.state
  console.table(objects.map(({ id, name, type }) => ({ id, name, type })))
  return { performance, cache: debug.assetCache, pipeline: debug.assetPipeline }
}
// #endregion inspection

// #region events
export function observeEngine(engine: CerebroEngine, report: (message: string) => void) {
  const offs = [
    engine.events.on('selectionChanged', selected => report(selected?.name ?? '未选择')),
    engine.events.on('modelLoadProgress', payload => report(`资源进度 ${payload.progress}%`)),
    engine.events.on('renderContextLost', payload => report(`需要重建：${payload.message}`)),
    engine.events.on('renderLoopFailed', payload => report(`渲染循环终止：${payload.message}`)),
  ]
  return () => offs.forEach(off => off())
}
// #endregion events

// #region physics
export async function simulateHousing(engine: CerebroEngine, useRapier = false) {
  const object = engine.inspector.state.objects.find(item => item.name === 'Housing')
  if (!object) throw new Error('请先加载含 Housing 节点的模型')
  const backendId = 'tutorial-physics-backend'
  const worldId = 'tutorial-physics-world'
  const bodyId = 'tutorial-housing-body'
  let ownsWorld = false
  let ownsBody = false
  if (!engine.physics.registerBackend({
    id: backendId, kind: 'rigid-body',
    provider: useRapier ? createRapierPhysicsProvider() : createBasicPhysicsProvider(),
  })) throw new Error('物理后端 ID 已存在')
  try {
    ownsWorld = engine.physics.registerWorld({
      id: worldId,
      simulation: { gravity: [0, -9.81, 0], fixedTimeStepSeconds: 1 / 60, maxSubSteps: 4 },
      backendBindings: [{ backendId, required: true }],
    })
    if (!ownsWorld) throw new Error('世界 ID 已存在')
    ownsBody = engine.physics.registerBody({
      id: bodyId, worldId, objectId: object.id, objectName: object.name,
      bodyType: 'dynamic', mass: 1, shape: { kind: 'box', size: [1.9, 1.4, 1.65] },
    })
    if (!ownsBody) throw new Error('刚体 ID 已存在')
    await engine.physics.startWorld(worldId)
    await engine.physics.stepWorld(worldId, 1 / 60)
    console.log(engine.physics.state)
  } finally {
    try {
      if (ownsWorld) await engine.physics.stopWorld(worldId)
    } finally {
      if (ownsBody) engine.physics.unregisterBody(bodyId)
      if (ownsWorld) engine.physics.unregisterWorld(worldId)
      engine.physics.unregisterBackend(backendId)
    }
  }
}
// #endregion physics

// #region compute
export async function runCompute(engine: CerebroEngine, device?: NativeWebGPUDevice) {
  const resourceId = 'tutorial-compute-buffer'
  const taskId = 'tutorial-compute-task'
  const provider = device ? createWebGPUComputeProvider({ device }) : createBasicComputeProvider()
  let ownsTask = false
  if (!engine.compute.registerResource({ id: resourceId, kind: 'storage-buffer', size: 16 })) throw new Error('资源 ID 已存在')
  try {
    ownsTask = engine.compute.registerTask({
      id: taskId, backend: 'webgpu', provider,
      resourceBindings: [{ resourceId, access: 'read-write', alias: 'values' }],
      dispatch: {
        shaderCode: '@compute @workgroup_size(1) fn main() {}',
        entryPoint: 'main', workgroups: [1, 1, 1],
      },
      run(context) { console.log('业务任务回调', context) },
    })
    if (!ownsTask) throw new Error('任务 ID 已存在')
    await engine.compute.runTask(taskId)
    console.log(engine.compute.state)
  } finally {
    if (ownsTask) engine.compute.unregisterTask(taskId)
    engine.compute.unregisterResource(resourceId)
  }
}
// #endregion compute

// #region tsl
export async function activateBasicTSL(engine: CerebroEngine) {
  const id = 'tutorial-tsl'
  const provider = createBasicTSLProvider()
  if (!engine.tsl.registerGraph({
    id, backend: 'webgpu', provider,
    nodes: [{ id: 'surface', kind: 'material', label: '教学材质' }],
    materialBindings: [{ objectName: 'Housing', color: '#c78c42' }],
    activate(context) { console.log('图激活', context) },
  })) throw new Error('图 ID 已存在')
  try {
    await engine.tsl.activateGraph(id)
    console.log(provider.getSnapshot())
  } finally {
    try { await engine.tsl.deactivateGraph(id) }
    finally { engine.tsl.unregisterGraph(id) }
  }
}
// #endregion tsl

// #region postfx
export async function runPostFX(engine: CerebroEngine, device?: NativeWebGPUDevice) {
  const pipelineId = 'tutorial-postfx-pipeline'
  const effectId = 'tutorial-postfx-effect'
  let ownsEffect = false
  if (!engine.webgpuPostfx.registerPipeline({
    id: pipelineId, kind: 'compute', stage: 'main',
    providerDescriptor: { shaderCode: '@compute @workgroup_size(1) fn main() {}', workgroups: [1, 1, 1] },
  })) throw new Error('管线 ID 已存在')
  try {
    ownsEffect = engine.webgpuPostfx.registerEffect({
      id: effectId, backend: 'webgpu',
      pipelineBindings: [{ pipelineId, stage: 'main' }],
      provider: device ? createWebGPUPostFXProvider({ device }) : createBasicWebGPUPostFXProvider(),
      enable(context) { console.log('效果启用', context) },
    })
    if (!ownsEffect) throw new Error('效果 ID 已存在')
    await engine.webgpuPostfx.enableEffect(effectId)
    console.log(engine.webgpuPostfx.state)
  } finally {
    try {
      if (ownsEffect) await engine.webgpuPostfx.disableEffect(effectId)
    } finally {
      if (ownsEffect) engine.webgpuPostfx.unregisterEffect(effectId)
      engine.webgpuPostfx.unregisterPipeline(pipelineId)
    }
  }
}
// #endregion postfx

// #region xr
export function registerXR(engine: CerebroEngine, xr?: WebXRRuntime | NativeWebXRRuntime) {
  const capabilityId = 'tutorial-xr-space'
  const sessionId = 'tutorial-xr-session'
  if (!engine.xr.registerCapability({ id: capabilityId, kind: 'reference-space' })) throw new Error('能力 ID 已存在')
  if (!engine.xr.registerSession({
    id: sessionId, mode: 'immersive-vr',
    capabilityBindings: [{ capabilityId, required: true }],
    runtimeBindings: [{ id: 'local-space', kind: 'reference-space', capabilityId, referenceSpaceType: 'local' }],
    provider: xr ? createWebXRRuntimeProvider({ xr }) : createBasicXRRuntimeProvider(),
    start(context) { console.log('会话启动', context) },
  })) {
    engine.xr.unregisterCapability(capabilityId)
    throw new Error('会话 ID 已存在')
  }
  return {
    // 必须从用户点击事件直接调用；不要先等待其他异步操作再启动沉浸会话。
    start: () => engine.xr.startSession(sessionId),
    stop: () => engine.xr.stopSession(sessionId),
    async dispose() {
      try { await engine.xr.stopSession(sessionId) }
      finally {
        engine.xr.unregisterSession(sessionId)
        engine.xr.unregisterCapability(capabilityId)
      }
    },
  }
}
// #endregion xr
