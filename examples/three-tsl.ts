import { createThreeTSLProvider, type CerebroEngine } from '@cerebro3d/core'
import { MeshBasicNodeMaterial } from 'three/webgpu'
import { color, float, mix } from 'three/tsl'

/** 在已验证的 WebGPU 引擎中运行，目标模型包含 Housing。 */
export async function applyNodeMaterial(engine: CerebroEngine) {
  const id = 'tutorial-node-material'
  const provider = createThreeTSLProvider({
    createMaterial() {
      // 每一次工厂调用返回新的模板，不在多个绑定间共享同一实例。
      const material = new MeshBasicNodeMaterial()
      material.colorNode = mix(color('#168564'), color('#c78c42'), float(0.5))
      return material
    },
  })
  if (!engine.tsl.registerGraph({
    id, backend: 'webgpu', provider,
    materialBindings: [{ objectName: 'Housing' }],
    activate() {},
  })) throw new Error('该图 ID 已注册')
  try {
    await engine.tsl.activateGraph(id)
    console.log('请同时检查实际渲染帧与 GPU 编译结果')
  } catch (error) {
    // 失败后清理已注册定义，并保留初始化的首要错误。
    try { await engine.tsl.deactivateGraph(id) } catch (cleanupError) { console.warn(cleanupError) }
    engine.tsl.unregisterGraph(id)
    throw error
  }
  // 保持图处于激活状态，让浏览器有机会真正渲染；功能退出时 await dispose()。
  return async function dispose() {
    try { await engine.tsl.deactivateGraph(id) }
    finally { engine.tsl.unregisterGraph(id) }
  }
}
