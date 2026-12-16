<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import type { CerebroEngine } from '@cerebro3d/core'
import { createPixelResource, createCanvasResource, openVideoResource } from './media-textures'
const host = ref<HTMLDivElement>()
const canvas = ref<HTMLCanvasElement>()
const preview = ref<HTMLDivElement>()
const ready = ref(false)
const busy = ref(false)
const snapshot = ref('')
const message = ref('先初始化，再操作资源。视频只在本机解析。')
let stopped = false
let engine: CerebroEngine | undefined
let pixels: ReturnType<typeof createPixelResource> | undefined
let drawing: ReturnType<typeof createCanvasResource> | undefined
let movie: Awaited<ReturnType<typeof openVideoResource>> | undefined
let videoAbort: AbortController | undefined
let offs: Array<() => void> = []
let operation: Promise<void> = Promise.resolve()
const describe = (error: unknown) => error instanceof Error ? error.message : String(error)
const refresh = () => { if (engine?.state === 'running' && !stopped) snapshot.value = JSON.stringify(engine.textures.state, null, 2) }
function act(work: () => Promise<void> | void) {
  if (busy.value || stopped) return
  busy.value = true
  // work 立即执行，视频 play 请求保留在用户事件的调用链中。
  operation = (async () => { await work() })().catch(error => { if (!stopped) message.value = describe(error) })
    .finally(() => { if (!stopped) { busy.value = false; refresh() } })
}
function initialize() {
  act(async () => {
    if (engine) {
      clear()
      offs.splice(0).forEach(off => off())
      await engine.dispose()
      engine = undefined
    }
    const { CerebroEngine } = await import('@cerebro3d/core')
    if (stopped || !host.value) return
    engine = await CerebroEngine.create(host.value, { renderer: { backend: 'webgl' } })
    if (stopped) return
    const terminal = (reason: string) => {
      ready.value = false
      snapshot.value = ''
      videoAbort?.abort()
      message.value = `${reason}。请重新初始化。`
    }
    offs.push(engine.events.on('renderContextLost', value => terminal(value.message)),
      engine.events.on('renderLoopFailed', value => terminal(value.message)))
    ready.value = true
    message.value = '引擎已就绪。资源注册不会自动改变模型材质。'
  })
}
function createPixels() {
  act(() => {
    if (stopped || !engine) return
    if (!pixels) pixels = createPixelResource(engine)
    else pixels.replace(new Uint8Array(16).fill(255))
    message.value = 'DataTexture 已创建或替换；重复操作保持同一个注册 ID。'
  })
}
function draw() {
  act(() => {
    if (stopped || !engine || !canvas.value) return
    if (!drawing) drawing = createCanvasResource(engine, canvas.value)
    else drawing.redraw(`更新：${new Date().toLocaleTimeString()}`)
    message.value = 'Canvas 已重绘并重新注册。'
  })
}
function openFile(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file || !engine || busy.value) return
  act(async () => {
    movie?.dispose()
    movie = undefined
    preview.value?.replaceChildren()
    videoAbort = new AbortController()
    if (stopped || !engine) return
    movie = await openVideoResource(engine, file, videoAbort.signal, error => {
      if (!stopped) { message.value = error; preview.value?.replaceChildren(); refresh() }
    })
    if (stopped) { movie.dispose(); movie = undefined; return }
    movie.video.controls = true
    movie.video.style.cssText = 'max-width:100%;max-height:200px'
    preview.value?.append(movie.video)
    message.value = `视频已注册：${movie.snapshot.width}×${movie.snapshot.height}`
  })
}
function clear() {
  pixels?.dispose(); pixels = undefined
  drawing?.dispose(); drawing = undefined
  movie?.dispose(); movie = undefined
  preview.value?.replaceChildren()
  message.value = '本示例创建的资源已清理，注册数应回到 0。'
  refresh()
}
onBeforeUnmount(() => {
  stopped = true
  videoAbort?.abort()
  offs.splice(0).forEach(off => off())
  void operation.then(async () => { clear(); await engine?.dispose() }).catch(error => console.error('纹理示例清理失败', error))
})
</script>
<template>
  <section class="media-demo" :data-media-ready="ready">
    <div class="actions">
      <button v-if="!ready" :disabled="busy" @click="initialize">初始化纹理示例</button>
      <template v-else>
        <button :disabled="busy" @click="createPixels">创建 / 替换 DataTexture</button>
        <button :disabled="busy" @click="draw">绘制 / 更新 Canvas</button>
        <label>选择本地视频 <input type="file" accept="video/*" :disabled="busy" @change="openFile" /></label>
        <button :disabled="busy" @click="clear">清理本示例资源</button>
      </template>
    </div>
    <p role="status">{{ message }}</p>
    <div ref="host" class="engine-host" />
    <canvas ref="canvas" width="280" height="100" aria-label="业务画布预览" />
    <div ref="preview" />
    <details v-if="snapshot"><summary>纹理注册快照</summary><pre>{{ snapshot }}</pre></details>
  </section>
</template>
<style scoped>
.media-demo { margin: 24px 0; padding: 16px; border: 1px solid var(--vp-c-divider); border-radius: 12px; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
button { padding: 6px 10px; border: 1px solid var(--vp-c-divider); border-radius: 6px; }
label { display: grid; gap: 4px; max-width: 100%; }
input { max-width: 100%; }
.engine-host { height: 48px; overflow: hidden; }
canvas { max-width: 100%; }
pre { overflow: auto; font-size: 12px; }
</style>
