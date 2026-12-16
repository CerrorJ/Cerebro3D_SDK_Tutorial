import { readFile, readdir, writeFile } from 'node:fs/promises'
import { resolve, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
const root = fileURLToPath(new URL('../', import.meta.url))
const sdk = resolve(root, '../Cerebro3D-SDK/packages/core/src')
async function walk(directory) {
  const output = []
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) output.push(...await walk(path))
    else output.push(path)
  }
  return output.sort()
}
let count = 0
for (const path of (await walk(join(root, 'docs'))).filter(path => path.endsWith('.md') && !path.includes(`${join('docs', '.vitepress')}`))) {
  const body = await readFile(path, 'utf8')
  for (const match of body.matchAll(/^<<<\s+([^\s#]+)(?:#([^\s]+))?/gm)) {
    const file = resolve(path, '..', match[1])
    const source = await readFile(file, 'utf8')
    if (match[2]) {
      const region = match[2]
      if (!source.includes(`#region ${region}\n`) && !source.includes(`#region ${region}\r\n`)) throw new Error(`Missing region ${region}: ${file}`)
      const start = source.indexOf(`#region ${region}`)
      const end = source.indexOf(`#endregion ${region}`, start)
      if (end < 0 || !source.slice(start + region.length + 8, end).trim()) throw new Error(`Empty/unclosed region ${region}: ${file}`)
    }
    count++
  }
}
// 声明不变也可能改变运行行为。此基线只提醒人工复核，不自动判定语义兼容。
const current = Object.fromEntries(await Promise.all((await walk(sdk)).filter(path => path.endsWith('.ts')).map(async path => [
  relative(sdk, path).replaceAll('\\', '/'), createHash('sha256').update((await readFile(path, 'utf8')).replaceAll('\r\n', '\n')).digest('hex'),
])))
const baselinePath = join(root, 'scripts/runtime-source-baseline.json')
if (process.argv.includes('--accept-runtime-review')) {
  await writeFile(baselinePath, JSON.stringify({ description: 'Runtime source change reminder; not a device certification or semantic compatibility test.', files: current }, null, 2) + '\n')
} else {
  const baseline = JSON.parse(await readFile(baselinePath, 'utf8')).files
  const changed = [...new Set([...Object.keys(current), ...Object.keys(baseline)])].filter(path => current[path] !== baseline[path])
  if (changed.length) throw new Error(`SDK runtime source changed. Review lessons/examples, then run pnpm lessons:accept:\n${changed.join('\n')}`)
}
console.log(`Verified ${count} snippet references and ${Object.keys(current).length} SDK runtime source fingerprints.`)
