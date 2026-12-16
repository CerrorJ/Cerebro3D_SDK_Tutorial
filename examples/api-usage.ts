// 编译校验教程中使用的公开门面；不在服务器或构建时执行。
import { CerebroEngine, CerebroError, type EngineOptions } from '@cerebro3d/core'

export const options: EngineOptions = {
  renderer: { backend: 'webgl', antialias: true, pixelRatio: 1.5, clearColor: 0xeef3f1 },
  camera: { fov: 60, near: 0.1, far: 2000, position: [5, 5, 5] },
  controls: { enabled: true, enableDamping: true },
  diagnostics: { enabled: true, logLevel: 'warn' },
}

export async function tutorialAPI(container: HTMLElement, file: File) {
  const engine = await CerebroEngine.create(container, options)
  try {
    await engine.assets.loadModelFromURL('/models/part.gltf')
    await engine.assets.loadLocalModel(file)
    engine.helpers.setGridVisible(true)
    engine.helpers.setAxesVisible(false)
    engine.render.resize()
    console.log(engine.camera.state, engine.scene.summary)
    engine.scene.findByName('Housing')
    engine.scene.getBoundsByName('Housing')
    engine.selection.selectByName('Housing')
    engine.materials.applyColorToSelection('#168564')
    engine.materials.setWireframeOnSelection(true)
    engine.materials.clearSelection()
    engine.environment.setBackgroundColor('#eef3f1')
    const off = engine.events.on('selectionChanged', selected => console.log(selected?.name))
    const progressOff = engine.events.on('modelLoadProgress', payload => console.log(payload.progress))
    engine.capabilities.hasFeature('backend:webgl')
    console.log(engine.diagnostics.getSnapshot().backend)
    engine.selection.clear()
    engine.assets.clear()
    off()
    progressOff()
  } catch (error) {
    if (error instanceof CerebroError) console.error(error.payload.code)
    throw error
  } finally {
    await engine.dispose()
  }
}
