<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { withBase } from 'vitepress'
import type { CerebroEngine } from '@cerebro3d/core'
const host = ref<HTMLDivElement>()
const busy = ref(false)
const state = ref('idle')
const message = ref('选择压缩类型，加载本地教学三角形。')
let engine: CerebroEngine | undefined
let observer: ResizeObserver | undefined
let stopped = false
let offs: Array<() => void> = []
let operation: Promise<void> = Promise.resolve()
function load(kind: 'draco' | 'meshopt' | 'ktx2') {
  if (busy.value || stopped) return
  busy.value = true
  state.value = 'loading'
  operation = (async () => {
    const api = await import('./compressed-models')
    if (stopped || !host.value) return
    if (engine && engine.state !== 'running') {
      observer?.disconnect(); observer = undefined
      offs.splice(0).forEach(off => off())
      await engine.dispose()
      engine = undefined
    }
    if (!engine) {
      engine = await api.createCompressedViewer(host.value, withBase('/'))
      const terminal = (reason: string) => {
        if (!stopped) { state.value = 'error'; message.value = `${reason}。请选择模型重建查看器。` }
      }
      offs.push(engine.events.on('renderContextLost', value => terminal(value.message)),
        engine.events.on('renderLoopFailed', value => terminal(value.message)))
    }
    if (stopped) return
    if (!observer) {
      observer = new ResizeObserver(() => { if (engine?.state === 'running') engine.render.resize() })
      observer.observe(host.value)
    }
    const summary = await api.loadCompressedSample(engine, withBase('/'), kind)
    if (engine.state !== 'running') throw new Error('引擎已终止，请重新选择模型')
    if (!stopped) { state.value = 'success'; message.value = `${kind.toUpperCase()} 加载成功；模型数 ${summary.loadedModelCount}。` }
  })().catch(error => {
    if (!stopped) { state.value = 'error'; message.value = `加载失败：${String(error)}` }
  }).finally(() => { if (!stopped) busy.value = false })
}
onBeforeUnmount(() => {
  stopped = true
  observer?.disconnect()
  void operation.then(() => { offs.splice(0).forEach(off => off()); return engine?.dispose() }).catch(error => console.error('压缩模型示例清理失败', error))
})
</script>
<template>
  <section class="compressed-demo" :data-compressed-state="state">
    <div class="actions"><button v-for="kind in (['draco', 'meshopt', 'ktx2'] as const)" :key="kind" :disabled="busy" @click="load(kind)">{{ kind.toUpperCase() }}</button></div>
    <p role="status">{{ message }}</p>
    <div ref="host" class="host" aria-label="压缩模型查看器" />
  </section>
</template>
<style scoped>
.compressed-demo { margin: 24px 0; padding: 16px; border: 1px solid var(--vp-c-divider); border-radius: 12px; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; }
button { padding: 6px 12px; border: 1px solid var(--vp-c-divider); border-radius: 6px; }
.host { height: 280px; width: 100%; overflow: hidden; }
</style>
