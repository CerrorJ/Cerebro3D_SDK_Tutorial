# 加载模型

模型加载统一通过 `engine.assets` 完成。首次接入推荐使用未压缩、自包含的 `.glb`，或教程附带的内嵌数据 `.gltf`。

## 从 URL 加载

```ts
await engine.assets.loadModelFromURL('/models/part.gltf')
```

加载成功后，SDK 把模型加入场景并进行自动聚焦与调光。`Promise<void>` 表示加载完成，不直接返回 Three.js 对象。

当 URL 不包含有效文件扩展名时，显式传入格式：

```ts
await engine.assets.loadModelFromURL('/api/model/download?id=123', 'glb')
```

可用格式为 `gltf`、`glb`、`fbx`、`obj`、`stl`、`ply`、`dae`、`3mf`、`vtk`。扩展名支持不等同于每种格式的所有外部依赖和变体都已验证。

## 打开本地文件

从文件输入元素中取得 `File` 后加载：

```ts
async function openModel(file: File) {
  await engine.assets.loadLocalModel(file)
}
```

浏览器中的单个 `File` 不会自动提供旁边的 `.bin`、贴图或 `.mtl`。本地演示优先使用自包含 `.glb`，或内嵌数据的 `.gltf`。带外部依赖的模型建议通过保留目录结构的 HTTP URL 加载。

## 更新加载状态

```ts
const off = engine.events.on('modelLoadProgress', payload => {
  console.log(payload.url, payload.itemsLoaded, payload.itemsTotal, payload.progress)
})

try {
  await engine.assets.loadModelFromURL('/models/part.gltf')
} catch (error) {
  console.error('模型加载失败', error)
} finally {
  off()
}
```

进度由资源管理器统计，不应当作整个模型的精确字节下载进度。最终成功状态以加载 Promise 完成为准。

## 替换当前模型

```ts
engine.assets.clear()
await engine.assets.loadModelFromURL('/models/another.glb')
```

示例先清理再加载。`assets.clear()` 同时会使此前发起、尚未返回的异步加载请求失效（包括空场景中的在途请求）：晚到的结果会被释放而不再加入场景，但其加载 Promise 会正常结束（不会强行中止底层网络或解码）。如果加载新模型失败，场景将保持空白，业务 UI 应提供重试或恢复默认模型的入口；需要区分被取代的请求时，按[并发加载与生命周期](/engineering/lifecycle)维护请求序号。

## 3MF 安全守卫与缓存边界

- **3MF 归档限制**：SDK 在把 `.3mf` 交给 Three.js 解压前会校验 ZIP32 目录与实际 DEFLATE 输出。当前上限为压缩包不超过 **64 MiB**、声明及实际展开总量不超过 **256 MiB**、最多 **4096 个条目**；拒绝 ZIP64、加密包、多磁盘分卷、非法结构及不支持的压缩方法。符合预算的较大模型仍可能占用主线程时间，这些限额不是面向任意不可信 3D 内容的通用沙箱；超出限额的资产应离线转换或精简，不要在业务中绕过守卫。
- **URL 模型缓存归属**：SDK 按内部源对象身份维护 URL 模型缓存引用计数。对象上的 `userData.__cerebroModelCacheUrl` 属于内部实现细节，不是公开 API；不要通过修改该字段或持有旧 clone 来控制缓存归属或释放。

## 部署路径

`public/models/part.gltf` 通常通过 `/models/part.gltf` 访问。部署到子路径时，使用应用的基础路径构造 URL：

```ts
// Vite 应用中
const modelURL = `${import.meta.env.BASE_URL}models/part.gltf`
await engine.assets.loadModelFromURL(modelURL)
```

VitePress 组件则使用 `withBase('/models/part.gltf')`。远程服务器需要允许跨域访问；先检查网络面板中的 404、CORS 与资源相对路径，再排查渲染问题。

## 压缩资源

Draco 使用 `dracoPath` 配置解码资源路径。KTX2 使用 `ktx2TranscoderPath`，Meshopt 需要应用提供 `meshoptDecoder`。教程默认模型没有使用压缩扩展，因此不需要这些资源。

### 本地配套资源

本项目提供三种压缩教学模型和本地解码器。安装依赖后执行 `pnpm assets:sync`，从已安装的 Three 包和同级 SDK 教学 fixtures 复制资源，并保留许可证；`pnpm assets:check` 检查资源是否一致。升级 Three 后重新同步并验证模型。

```text
docs/public/
├─ decoders/
│  ├─ draco/  draco_decoder.js、draco_decoder.wasm、draco_wasm_wrapper.js
│  ├─ basis/  basis_transcoder.js、basis_transcoder.wasm
│  └─ THREE-LICENSE.txt
└─ models/compressed/
   ├─ triangle-draco.gltf
   ├─ triangle-meshopt.gltf
   ├─ triangle-ktx2.gltf
   ├─ sample-etc1s.ktx2
   └─ THREE-LICENSE.txt
```

Draco 用于几何解码；KTX2 用于纹理转码；Meshopt decoder 作为代码导入。路径需要保留结尾的 `/`，且经过与模型相同的部署基础路径处理：

<<< ../../examples/compressed-models.ts#compressed-config

Vite 应用传 `import.meta.env.BASE_URL`；VitePress 传 `withBase('/')`。实际加载：

<<< ../../examples/compressed-models.ts#compressed-load

### 在线验证

<ClientOnly><CompressedModels /></ClientOnly>

依次选择 Draco、Meshopt、KTX2，应加载一个三角形，模型数始终为 1。KTX2 教学模型依赖同目录的 `sample-etc1s.ktx2`，必须一起发布。检查网络面板中的解码器 JS、WASM、纹理均返回正确内容；缺文件时不能用 HTML fallback 页面替代。生产服务器应提供正确 MIME，WASM 推荐 `application/wasm`，并正确设置跨域策略。

解码成功只证明这些教学资产可用；其他导出工具、扩展组合及大模型仍需自己的样本验收。故障定位：Draco 检查解码器目录；Meshopt 检查 decoder 导入和 `ready`；KTX2 检查转码器、外部纹理路径与当前 renderer 能力检测。
