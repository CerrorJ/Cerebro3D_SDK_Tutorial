# EngineOptions

创建引擎时可以按分区局部传入选项。下表记录当前 SDK 默认配置，升级后应重新核对包类型与 `config/defaults.ts`。

## renderer

| 选项 | 类型 | 默认值 |
| --- | --- | --- |
| `backend` | `'auto' \| 'webgl' \| 'webgpu'` | `'auto'` |
| `antialias` | `boolean` | `true` |
| `pixelRatio` | `number \| 'auto'` | `'auto'` |
| `clearColor` | `number` | `0x1a1a1a` |

## camera

| 选项 | 类型 | 默认值 |
| --- | --- | --- |
| `fov` | `number`，单位为度 | `75` |
| `near` | `number` | `0.1` |
| `far` | `number` | `2000` |
| `position` | `[number, number, number]` | `[5, 5, 5]` |

## controls

| 选项 | 类型 | 默认值 |
| --- | --- | --- |
| `enabled` | `boolean` | `true` |
| `enableDamping` | `boolean` | `true` |
| `dampingFactor` | `number` | `0.05` |
| `screenSpacePanning` | `boolean` | `true` |

## diagnostics

| 选项 | 类型 | 默认值 |
| --- | --- | --- |
| `enabled` | `boolean` | `true` |
| `logLevel` | `LogLevel` | `'info'` |
| `maxStoredEvents` | `number` | `100` |
| `maxStoredErrors` | `number` | `50` |

## 解码资源

| 选项 | 类型 | 默认值 |
| --- | --- | --- |
| `dracoPath` | `string` | `'/draco/gltf/'` |
| `ktx2TranscoderPath` | `string \| null` | `null` |
| `meshoptDecoder` | `unknown \| null` | `null` |

路径对应的解码资源需要由应用提供。默认路径的存在不代表文件已经部署。

## features

`environment`、`postprocessing`、`shadow`、`webgpuPostfx`、`xr`、`physics` 各接受 `{ enabled: boolean }`，当前默认均为启用。

```ts
const options: EngineOptions = {
  renderer: { backend: 'webgl' },
  features: { shadow: { enabled: false } },
}
```

配置启用只表示门控允许，不代表对应 provider、后端或设备已经就绪。实际能力要在运行时确认。
