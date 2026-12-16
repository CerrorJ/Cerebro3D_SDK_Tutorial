import ts from 'typescript'
import { readFile, writeFile, mkdir, readdir, unlink } from 'node:fs/promises'
import { dirname, join, resolve, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import { curriculum, moduleNames } from './curriculum.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const sdkRoot = resolve(root, '../Cerebro3D-SDK')
const sdk = join(sdkRoot, 'packages/core')
const write = process.argv.includes('--write')
if (process.argv.slice(2).some(flag => flag !== '--write')) throw new Error('Usage: node scripts/sync-reference.mjs [--write]')
const { version: guideVersion } = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'))
const { version: sdkVersion } = JSON.parse(await readFile(join(sdk, 'package.json'), 'utf8'))
if (sdkVersion !== guideVersion) throw new Error(`Guide ${guideVersion} requires SDK ${guideVersion}; found ${sdkVersion}.`)

const config = ts.readConfigFile(join(sdk, 'tsconfig.build.json'), ts.sys.readFile)
if (config.error) throw new Error(ts.flattenDiagnosticMessageText(config.error.messageText, '\n'))
const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, sdk)
const out = join(sdk, '.tutorial-declarations-virtual')
const options = { ...parsed.options, noEmit: false, declaration: true, emitDeclarationOnly: true, declarationMap: false, outDir: out }
const emitted = new Map()
const program = ts.createProgram(parsed.fileNames, options)
const errors = [...ts.getPreEmitDiagnostics(program), ...program.emit(undefined, (file, source) => emitted.set(resolve(file), source)).diagnostics]
  .filter(item => item.category === ts.DiagnosticCategory.Error)
if (errors.length) throw new Error(ts.formatDiagnosticsWithColorAndContext(errors, {
  getCanonicalFileName: path => path, getCurrentDirectory: () => root, getNewLine: () => '\n',
}))
const host = ts.createCompilerHost(options)
const read = host.readFile.bind(host), exists = host.fileExists.bind(host), directoryExists = host.directoryExists.bind(host)
host.readFile = path => emitted.get(resolve(path)) ?? read(path)
host.fileExists = path => emitted.has(resolve(path)) || exists(path)
host.directoryExists = path => [...emitted.keys()].some(file => file.startsWith(resolve(path) + '/') || file.startsWith(resolve(path) + '\\')) || directoryExists(path)
const entryPath = join(out, 'index.d.ts')
const declarations = ts.createProgram([entryPath], { ...options, noEmit: true }, host)
const checker = declarations.getTypeChecker()
const entry = declarations.getSourceFile(entryPath)
const alias = symbol => symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
const symbols = checker.getExportsOfModule(checker.getSymbolAtLocation(entry))
const printer = ts.createPrinter({ removeComments: true, newLine: ts.NewLineKind.LineFeed })
const isPrivate = node => node.modifiers?.some(item => item.kind === ts.SyntaxKind.PrivateKeyword || item.kind === ts.SyntaxKind.ProtectedKeyword)
const publicNode = node => ts.isClassDeclaration(node)
  ? ts.factory.updateClassDeclaration(node, node.modifiers, node.name, node.typeParameters, node.heritageClauses, node.members.filter(member => !isPrivate(member)))
  : node
const records = symbols.map(exported => {
  const symbol = alias(exported)
  const nodes = symbol.getDeclarations()
  return {
    name: exported.name,
    source: relative(out, nodes[0].getSourceFile().fileName).replaceAll('\\', '/'),
    declaration: nodes.map(node => printer.printNode(ts.EmitHint.Unspecified, publicNode(node), node.getSourceFile()).trim()).join('\n'),
    description: ts.displayPartsToString(symbol.getDocumentationComment(checker)),
    symbol, nodes,
  }
}).sort((a, b) => a.name.localeCompare(b.name, 'en'))
const signatures = records.map(({ name, source, declaration }) => ({ name, source, declaration }))
const sdkContract = JSON.parse(await readFile(join(sdkRoot, 'docs/api/public-api.baseline.json'), 'utf8'))
if (sdkContract.formatVersion !== 1 || JSON.stringify(sdkContract.exports) !== JSON.stringify(signatures)) {
  throw new Error(`Emitted declarations differ from the SDK ${sdkVersion} public API baseline. Verify the SDK checkout before synchronizing the guide.`)
}
const byName = new Map(records.map(record => [record.name, record]))
const engine = byName.get('CerebroEngine')
const engineType = checker.getDeclaredTypeOfSymbol(engine.symbol)
const facades = checker.getPropertiesOfType(engineType).filter(property => !isPrivate(property.valueDeclaration ?? {})).flatMap(property => {
  const type = checker.getTypeOfSymbolAtLocation(property, property.valueDeclaration)
  const name = type.aliasSymbol?.name ?? type.getSymbol()?.name
  return name?.endsWith('Facade') ? [{ property: property.name, type: name, record: byName.get(name) }] : []
})
const documentedEngineMembers = new Set(['version', 'state', 'dispose', ...facades.map(item => item.property)])
for (const member of checker.getPropertiesOfType(engineType)) {
  if (!isPrivate(member.valueDeclaration ?? {}) && !documentedEngineMembers.has(member.name)) {
    throw new Error(`New public engine member requires an explicit tutorial mapping: ${member.name}`)
  }
}
for (const { property, record } of facades) {
  if (!curriculum[property] || !record) throw new Error(`Missing instructional coverage for engine.${property}`)
  await readFile(join(root, 'docs', curriculum[property][1] + '.md'), 'utf8')
}
for (const property of Object.keys(curriculum)) if (!facades.some(item => item.property === property)) throw new Error(`Stale curriculum key ${property}`)

const slug = source => source.replace(/\.d\.ts$/, '').replaceAll('/', '-').replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
const anchor = name => name.toLowerCase()
const referenceLink = record => `/reference/${slug(record.source)}#${anchor(record.name)}`
const linkTo = name => byName.has(name) ? `[\`${name}\`](${referenceLink(byName.get(name))})` : `\`${name}\``
const files = new Map()
const sourceGroups = Map.groupBy(records, record => record.source)
const intro = title => `---\noutline: [2, 2]\n---\n\n# ${title}\n\n本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 \`@cerebro3d/core\` 导入。源码更新后运行 \`pnpm docs:sync\`。\n\n`
for (const [source, items] of sourceGroups) {
  const module = source.split('/')[0]
  const sourcePath = source.replace(/\.d\.ts$/, '.ts')
  let body = intro(`${moduleNames[module] ?? module} · ${sourcePath.split('/').at(-1)}`)
  body += `源码位置：\`packages/core/src/${sourcePath}\`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 \`boolean\` / \`null\` 的方法必须检查实际结果。\n\n`
  for (const item of items) {
    body += `## ${item.name} {#${anchor(item.name)}}\n\n`
    if (item.description) body += item.description.replace(/\r/g, '').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '\n\n'
    body += '```ts\n' + item.declaration + '\n```\n\n'
    const names = new Set(item.declaration.match(/\b[A-Z][A-Za-z0-9_]*\b/g) ?? [])
    const related = [...names].filter(name => name !== item.name && byName.has(name)).sort()
    if (related.length) body += `关联类型：${related.map(linkTo).join('、')}。\n\n`
  }
  files.set(`docs/reference/${slug(source)}.md`, body)
}

let moduleIndex = '# 全部公开导出\n\n按源码模块查找所有包根导出，包括运行时工厂、完整门面、输入/输出、状态快照、provider 和原生设备适配类型。不是仅有教程示例的子集。\n\n'
const navigation = []
for (const [source, items] of [...sourceGroups].sort(([a], [b]) => a.localeCompare(b))) {
  const module = source.split('/')[0]
  const text = `${moduleNames[module] ?? module} / ${source.split('/').at(-1).replace('.d.ts', '')}`
  moduleIndex += `## ${text}\n\n${items.map(item => `[${item.name}](${referenceLink(item)})`).join(' · ')}\n\n`
  navigation.push({ text, link: `/reference/${slug(source)}` })
}
files.set('docs/reference/index.md', '---\nprev: false\nnext: false\n---\n\n' + moduleIndex)
files.set('docs/.vitepress/reference-sidebar.json', JSON.stringify(navigation, null, 2) + '\n')

let facadeIndex = '# 全部门面 API\n\n以业务任务查找 \`engine\` 的全部公开门面。每页列出该门面的每一个方法和只读属性，并连接完整输入/输出类型。\n\n| 门面 | 操作教程 | 完整 API |\n| --- | --- | --- |\n'
let memberCount = 0
for (const { property, type, record } of facades) {
  const [title, tutorial] = curriculum[property]
  facadeIndex += `| \`engine.${property}\` | [${title}](${tutorial}) | [${type}](/api/facades/${property}) |\n`
  let body = intro(`engine.${property}`)
  body += `先阅读[${title}操作教程](${tutorial})，再查阅下列签名。完整接口：${linkTo(type)}。\n\n`
  const facadeType = checker.getDeclaredTypeOfSymbol(record.symbol)
  for (const member of checker.getPropertiesOfType(facadeType)) {
    memberCount++
    const nodes = member.getDeclarations() ?? []
    const description = ts.displayPartsToString(member.getDocumentationComment(checker))
    body += `## ${member.name} {#${anchor(member.name)}}\n\n`
    if (description) body += description.replace(/\r/g, '') + '\n\n'
    body += '```ts\n' + nodes.map(node => printer.printNode(ts.EmitHint.Unspecified, node, node.getSourceFile()).trim()).join('\n') + '\n```\n\n'
    const declaration = nodes.map(node => node.getText()).join('\n')
    const related = [...new Set(declaration.match(/\b[A-Z][A-Za-z0-9_]*\b/g) ?? [])].filter(name => byName.has(name))
    if (related.length) body += `输入/输出类型：${related.map(linkTo).join('、')}。\n\n`
    if (member.name === 'state' || member.name === 'current' || member.name === 'summary') body += '这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。\n\n'
  }
  files.set(`docs/api/facades/${property}.md`, body)
}
files.set('docs/api/facades/index.md', '---\nprev: false\nnext: false\n---\n\n' + facadeIndex)

const events = checker.getPropertiesOfType(checker.getDeclaredTypeOfSymbol(byName.get('EngineEventMap').symbol))
const inventory = {
  sdkVersion,
  sourceHash: createHash('sha256').update(JSON.stringify(signatures)).digest('hex'),
  exports: records.map(item => ({ name: item.name, source: item.source, reference: referenceLink(item) })),
  facades: facades.map(({ property, type, record }) => ({
    property, type, tutorial: curriculum[property][1],
    members: checker.getPropertiesOfType(checker.getDeclaredTypeOfSymbol(record.symbol)).map(member => member.name),
  })),
  events: events.map(event => event.name),
}
files.set('scripts/public-api-inventory.json', JSON.stringify(inventory, null, 2) + '\n')
let coverage = `# 教程覆盖清单\n\n覆盖基准为 SDK **${sdkVersion}** 的包根公开 API，所有生成签名均与 [SDK 发布基线](/resources/status#权威参考来源)逐项比对。\n\n- 包根导出：**${records.length}** 个，全部具有原始类型/函数签名参考。\n- 引擎公开门面：**${facades.length}** 个，全部关联操作教程。\n- 门面方法与属性：**${memberCount}** 项，全部有逐项 API 签名。\n- 事件：**${events.length}** 个，全部包含在事件类型参考。\n\n设备验证范围见[实战覆盖与验证](/resources/validation)。\n\n## 按功能阅读\n\n| 功能入口 | 操作教程 | 逐项 API | 方法/属性数量 |\n| --- | --- | --- | --- |\n`
for (const item of inventory.facades) coverage += `| \`engine.${item.property}\` | [${curriculum[item.property][0]}](${item.tutorial}) | [完整参考](/api/facades/${item.property}) | ${item.members.length} |\n`
coverage += '\n## 完整类型与事件\n\n查看[全部公开导出](/reference/index)、[完整事件契约](/reference/events-event-map#engineeventmap)与[配置契约](/reference/config-types)。\n\n## 更新与检查\n\n```sh\npnpm docs:sync\npnpm docs:check\npnpm build\n```\n\n同步器从 SDK 源码在内存中重新生成声明，处理推导返回类型，不依赖旧 dist 或手写 API 清单。它会检查每个门面都存在对应的人工教程、逐项参考与索引；公开契约或参考文件发生变化时，检查失败，要求重新同步并审阅。\n\n覆盖基准指纹：`' + inventory.sourceHash + '`。\n'
coverage += '\n## 实战与行为变化\n\nAPI 声明完整不代表每项能力都有设备证据。查看[实战覆盖与验证](/resources/validation)获取真实 GPU 读回、压缩模型、动态媒体、React 与 XR 的操作入口和验证边界。\n\n`pnpm lessons:check` 另外校验源码 region 与 SDK 运行源码指纹；实现变更但声明不变时也要求人工复核。更新说明和相关例程后，才使用 `pnpm lessons:accept` 接受运行源码基线。该提醒不自动证明语义兼容或设备正确性。\n'
files.set('docs/resources/coverage.md', coverage)

const expectedFiles = new Set([...files.keys()].filter(file => file.startsWith('docs/reference/') || file.startsWith('docs/api/facades/')))
const actualFiles = []
for (const directory of ['docs/reference', 'docs/api/facades']) {
  for (const file of await readdir(join(root, directory)).catch(error => { if (error.code === 'ENOENT') return []; throw error })) actualFiles.push(`${directory}/${file}`)
}
const stale = actualFiles.filter(file => file.endsWith('.md') && !expectedFiles.has(file))
const differences = []
for (const [file, content] of files) {
  const old = await readFile(join(root, file), 'utf8').catch(error => { if (error.code === 'ENOENT') return null; throw error })
  if (old?.replaceAll('\r\n', '\n') !== content) {
    differences.push(file)
    if (write) { await mkdir(dirname(join(root, file)), { recursive: true }); await writeFile(join(root, file), content, 'utf8') }
  }
}
if (write) for (const file of stale) await unlink(join(root, file))
if (!write && (differences.length || stale.length)) throw new Error(`Documentation is stale. Run pnpm docs:sync and review:\n${[...differences, ...stale].join('\n')}`)
console.log(`${write ? 'Synchronized' : 'Verified'} ${records.length} exports, ${facades.length} facades, ${memberCount} facade members, ${events.length} events; ${files.size} generated files.`)
