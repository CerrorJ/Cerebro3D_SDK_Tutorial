// #region compressed-config
import { CerebroEngine } from '@cerebro3d/core'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'

export async function createCompressedViewer(host: HTMLElement, base: string) {
  const prefix = base.endsWith('/') ? base : `${base}/`
  await MeshoptDecoder.ready
  return CerebroEngine.create(host, {
    renderer: { backend: 'webgl' },
    dracoPath: `${prefix}decoders/draco/`,
    ktx2TranscoderPath: `${prefix}decoders/basis/`,
    meshoptDecoder: MeshoptDecoder,
  })
}
// #endregion compressed-config

// #region compressed-load
export const compressedSamples = {
  draco: 'triangle-draco.gltf', meshopt: 'triangle-meshopt.gltf', ktx2: 'triangle-ktx2.gltf',
} as const

export async function loadCompressedSample(engine: CerebroEngine, base: string, kind: keyof typeof compressedSamples) {
  const prefix = base.endsWith('/') ? base : `${base}/`
  engine.assets.clear()
  await engine.assets.loadModelFromURL(`${prefix}models/compressed/${compressedSamples[kind]}`)
  return engine.scene.summary
}
// #endregion compressed-load
