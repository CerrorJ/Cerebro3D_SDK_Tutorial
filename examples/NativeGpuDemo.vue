<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

const props = defineProps<{ mode: 'compute' | 'postfx' }>()
const host = ref<HTMLDivElement>()
const output = ref<HTMLCanvasElement>()
const busy = ref(false)
const message = ref('点击运行，在当前浏览器执行真实 WebGPU 任务。')
const state = ref('idle')
let stopped = false
let workspace: Awaited<ReturnType<typeof import('./native-gpu').createGPUWorkspace>> | undefined
let releaseOutput: (() => void) | undefined
let inFlight: Promise<void> = Promise.resolve()
const describe = (error: unknown) => error instanceof Error ? error.message : String(error)

async function release() {
  releaseOutput?.()
  releaseOutput = undefined
  const previous = workspace
  workspace = undefined
  await previous?.dispose()
}

function run() {
  if (busy.value || stopped) return
  busy.value = true
  state.value = 'running'
  inFlight = (async () => {
    try {
      const api = await import('./native-gpu')
      if (stopped || !host.value) return
      workspace ??= await api.createGPUWorkspace(host.value, value => {
        if (!stopped) { state.value = 'error'; message.value = `${value}。请释放后重试。` }
      })
      if (stopped) return
      workspace.assertAvailable()
      if (props.mode === 'compute') {
        const values = await api.computeSquares(workspace.engine, workspace.device)
        if (!stopped) message.value = `GPU 读回：[${values.join(', ')}]；任务与资源已注销。`
      } else {
        releaseOutput?.()
        releaseOutput = undefined
        if (!output.value) throw new Error('缺少输出画布')
        const result = await api.drawCyanPass(workspace.engine, workspace.device, output.value)
        releaseOutput = result.dispose
        if (!stopped) message.value = `中心像素 RGBA：[${result.pixel.join(', ')}]；应显示青色。`
      }
      if (!stopped) state.value = 'success'
    } catch (error) {
      if (!stopped) { state.value = 'error'; message.value = `运行失败：${describe(error)}` }
      try { await release() } catch (cleanupError) { console.error('GPU 清理失败', cleanupError) }
    } finally { if (!stopped) busy.value = false }
  })()
}

async function reset() {
  if (busy.value) return
  busy.value = true
  try { await release(); state.value = 'idle'; message.value = '已释放引擎与应用设备，可以再次运行。' }
  catch (error) { state.value = 'error'; message.value = describe(error) }
  finally { busy.value = false }
}

onBeforeUnmount(() => {
  stopped = true
  // 等待当前 GPU 操作结束，避免销毁仍在读回的设备。
  void inFlight.then(release).catch(error => console.error('GPU 页面退出清理失败', error))
})
</script>

<template>
  <section class="native-demo" :data-gpu-state="state">
    <div class="actions">
      <button :disabled="busy" @click="run">{{ busy ? '执行中…' : mode === 'compute' ? '运行平方计算' : '渲染青色通道' }}</button>
      <button :disabled="busy" @click="reset">释放设备</button>
    </div>
    <p role="status" aria-live="polite">{{ message }}</p>
    <div ref="host" class="engine-host" aria-label="WebGPU 引擎画布" />
    <canvas v-if="mode === 'postfx'" ref="output" width="320" height="160" aria-label="原生 PostFX 输出" />
  </section>
</template>

<style scoped>
.native-demo { margin: 24px 0; padding: 20px; border: 1px solid var(--vp-c-divider); border-radius: 12px; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; }
button { padding: 7px 14px; border: 1px solid var(--vp-c-divider); border-radius: 6px; color: var(--vp-c-brand-1); }
button:disabled { opacity: .55; cursor: wait; }
.engine-host { width: 100%; height: 80px; overflow: hidden; }
canvas { display: block; max-width: 100%; margin-top: 12px; border: 1px solid var(--vp-c-divider); }
</style>
