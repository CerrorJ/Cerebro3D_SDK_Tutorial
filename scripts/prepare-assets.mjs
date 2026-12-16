import { copyFile, mkdir, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const three = join(dirname(require.resolve('three')), '..')
const sdk = new URL('../../Cerebro3D-SDK/packages/core/tests/fixtures/models/', import.meta.url)
const target = new URL('../docs/public/', import.meta.url)
const files = [
  ...['draco_decoder.js', 'draco_decoder.wasm', 'draco_wasm_wrapper.js'].map(name =>
    [join(three, 'examples/jsm/libs/draco/gltf', name), `decoders/draco/${name}`]),
  ...['basis_transcoder.js', 'basis_transcoder.wasm'].map(name =>
    [join(three, 'examples/jsm/libs/basis', name), `decoders/basis/${name}`]),
  ...['triangle-draco.gltf', 'triangle-meshopt.gltf', 'triangle-ktx2.gltf', 'sample-etc1s.ktx2'].map(name =>
    [new URL(name, sdk), `models/compressed/${name}`]),
  [join(three, 'LICENSE'), 'decoders/THREE-LICENSE.txt'],
  [new URL('THREE-LICENSE.txt', sdk), 'models/compressed/THREE-LICENSE.txt'],
]
const write = process.argv.includes('--write')
for (const [source, name] of files) {
  const output = new URL(name, target)
  if (write) { await mkdir(new URL('.', output), { recursive: true }); await copyFile(source, output) }
  else {
    const [expected, actual] = await Promise.all([readFile(source), readFile(output)])
    // Git may convert line endings for text fixtures when checking out on Windows.
    const matches = /\.(gltf|js|txt)$/.test(name)
      ? expected.toString('utf8').replaceAll('\r\n', '\n') === actual.toString('utf8').replaceAll('\r\n', '\n')
      : expected.equals(actual)
    if (!matches) throw new Error(`Asset differs: ${name}; run pnpm assets:sync`)
  }
}
console.log(`${write ? 'Prepared' : 'Verified'} ${files.length} local decoder/model/license assets.`)
