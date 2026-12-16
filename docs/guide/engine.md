# 创建引擎

`CerebroEngine` 是业务接入入口。它把内部场景、渲染、相机、事件和资源管理组织为一个实例。

## 准备一个容器

容器必须已经挂载到 DOM，并拥有非零宽高。仅给容器设置 `height: 100%`，但父元素没有高度，可能得到一个高度为零的画布。

```html
<div id="viewer" style="width: 100%; height: 480px"></div>
```

## 异步创建实例

```ts
import { CerebroEngine } from '@cerebro3d/core'

const container = document.querySelector<HTMLElement>('#viewer')
if (!container) throw new Error('找不到查看器容器')

const engine = await CerebroEngine.create(container, {
  renderer: {
    backend: 'webgl',
    antialias: true,
    clearColor: 0xeef3f1,
  },
  controls: { enableDamping: true },
})

console.log(engine.state, engine.version)
```

`create()` 在初始化完成后返回实例。成功返回时引擎已经进入运行状态，不需要再调用 `init()` 或自行启动渲染循环。

## 配置只覆盖需要的部分

`EngineOptions` 的配置分区允许局部传入。下面只调整像素比和诊断等级，其余配置继续使用默认值：

```ts
const engine = await CerebroEngine.create(container, {
  renderer: { pixelRatio: Math.min(window.devicePixelRatio, 2) },
  diagnostics: { logLevel: 'warn' },
})
```

高像素比会增加渲染负担。根据设备与场景复杂度选择合适的值，具体配置见 [EngineOptions](/api/options)。

## 通过门面使用能力

```ts
engine.helpers.setGridVisible(true)
engine.helpers.setAxesVisible(false)
await engine.assets.loadModelFromURL('/models/part.gltf')
console.log(engine.scene.summary)
```

通过公开门面组织业务代码，避免依赖内部 kernel 或 manager。

## 释放引擎

```ts
await engine.dispose()
```

离开页面、移除容器、替换实例时都要释放资源。释放是异步过程；重新创建同一容器内的实例时，应先等待旧实例释放完成。

在 Vue 中还需要处理“初始化尚未完成，组件已经卸载”的情况，见 [Vue 与生命周期](/guide/vue)。
