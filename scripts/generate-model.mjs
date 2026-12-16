import { mkdir, writeFile } from 'node:fs/promises'

// 原创教学模型：用一个共享立方体网格组成装配件，无远程模型或解码器依赖。
const positions = []
const normals = []
const indices = []
const faces = [
  [[1, 0, 0], [[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]]],
  [[-1, 0, 0], [[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]]],
  [[0, 1, 0], [[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]]],
  [[0, -1, 0], [[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]]],
  [[0, 0, 1], [[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]],
  [[0, 0, -1], [[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]]],
]
for (const [normal, vertices] of faces) {
  const start = positions.length / 3
  for (const point of vertices) { positions.push(...point); normals.push(...normal) }
  indices.push(start, start + 1, start + 2, start, start + 2, start + 3)
}
const data = Buffer.concat([
  Buffer.from(new Float32Array(positions).buffer),
  Buffer.from(new Float32Array(normals).buffer),
  Buffer.from(new Uint16Array(indices).buffer),
])
const parts = [
  { name: 'Base', translation: [0, 0, 0], scale: [3.6, .35, 2.5], mesh: 0 },
  { name: 'Housing', translation: [0, .85, 0], scale: [1.9, 1.4, 1.65], mesh: 1 },
  { name: 'Top', translation: [0, 1.65, 0], scale: [2.3, .25, 2], mesh: 0 },
  { name: 'Shaft', translation: [0, 2.1, 0], scale: [.65, .65, .65], mesh: 2 },
  ...[[-1.4,-.85], [1.4,-.85], [-1.4,.85], [1.4,.85]].map(([x,z], i) => ({
    name: `Bolt-${i + 1}`, translation: [x, .28, z], scale: [.28, .2, .28], mesh: 2,
  })),
]
const primitive = material => ({ attributes: { POSITION: 0, NORMAL: 1 }, indices: 2, material })
const model = {
  asset: { version: '2.0', generator: 'Cerebro3D Tutorial / generate-model.mjs' },
  scene: 0, scenes: [{ nodes: [0] }],
  nodes: [{ name: 'Assembly', children: parts.map((_, i) => i + 1) }, ...parts],
  meshes: [0, 1, 2].map(material => ({ primitives: [primitive(material)] })),
  materials: [
    { name: 'Deep green', pbrMetallicRoughness: { baseColorFactor: [.055,.36,.26,1], metallicFactor: .15, roughnessFactor: .5 } },
    { name: 'Mint housing', pbrMetallicRoughness: { baseColorFactor: [.23,.64,.47,1], metallicFactor: .05, roughnessFactor: .6 } },
    { name: 'Steel', pbrMetallicRoughness: { baseColorFactor: [.4,.46,.48,1], metallicFactor: .55, roughnessFactor: .4 } },
  ],
  buffers: [{ uri: `data:application/octet-stream;base64,${data.toString('base64')}`, byteLength: data.length }],
  bufferViews: [
    { buffer: 0, byteOffset: 0, byteLength: 288, target: 34962 },
    { buffer: 0, byteOffset: 288, byteLength: 288, target: 34962 },
    { buffer: 0, byteOffset: 576, byteLength: 72, target: 34963 },
  ],
  accessors: [
    { bufferView: 0, componentType: 5126, count: 24, type: 'VEC3', min: [-.5,-.5,-.5], max: [.5,.5,.5] },
    { bufferView: 1, componentType: 5126, count: 24, type: 'VEC3' },
    { bufferView: 2, componentType: 5123, count: 36, type: 'SCALAR' },
  ],
}
const directory = new URL('../docs/public/models/', import.meta.url)
await mkdir(directory, { recursive: true })
await writeFile(new URL('part.gltf', directory), `${JSON.stringify(model, null, 2)}\n`)
const animated = structuredClone(model)
animated.scenes[0].name = 'AnimatedAssembly'
const tracks = new Float32Array([
  0, 1, 2,
  0, .85, 0, 0, 1.6, 0, 0, .85, 0,
  0, 0, 0, 1, 0, Math.SQRT1_2, 0, Math.SQRT1_2, 0, 0, 0, 1,
])
const trackData = Buffer.from(tracks.buffer)
animated.buffers.push({ uri: `data:application/octet-stream;base64,${trackData.toString('base64')}`, byteLength: trackData.length })
animated.bufferViews.push(
  { buffer: 1, byteOffset: 0, byteLength: 12 },
  { buffer: 1, byteOffset: 12, byteLength: 36 },
  { buffer: 1, byteOffset: 48, byteLength: 48 },
)
animated.accessors.push(
  { bufferView: 3, componentType: 5126, count: 3, type: 'SCALAR', min: [0], max: [2] },
  { bufferView: 4, componentType: 5126, count: 3, type: 'VEC3' },
  { bufferView: 5, componentType: 5126, count: 3, type: 'VEC4' },
)
animated.animations = [
  { name: 'Lift', samplers: [{ input: 3, output: 4, interpolation: 'LINEAR' }], channels: [{ sampler: 0, target: { node: 2, path: 'translation' } }] },
  { name: 'Turn', samplers: [{ input: 3, output: 5, interpolation: 'LINEAR' }], channels: [{ sampler: 0, target: { node: 2, path: 'rotation' } }] },
]
await writeFile(new URL('animated-part.gltf', directory), `${JSON.stringify(animated, null, 2)}\n`)
console.log('Generated static and animated tutorial models')
