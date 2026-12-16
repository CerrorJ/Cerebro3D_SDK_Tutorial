<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import type { CerebroEngine } from '@cerebro3d/core'

const props = defineProps<{ animated?: boolean }>()
const sampleURL = () => withBase(props.animated ? '/models/animated-part.gltf' : '/models/part.gltf')
const container = ref<HTMLDivElement>()
const fileInput = ref<HTMLInputElement>()
const loading = ref(true)
const error = ref('')
const message = ref('')
const grid = ref(false)
const axes = ref(false)
const backend = ref('')
const selection = ref('未选择对象')
const snapshot = ref('')
const animationPaused = ref(false)
let engine: CerebroEngine | undefined
let observer: ResizeObserver | undefined
let stopped = false
let unsubscribe: Array<() => void> = []

const describeError = (value: unknown) => value instanceof Error ? value.message : String(value)

async function release() {
  observer?.disconnect()
  observer = undefined
  unsubscribe.forEach(off => off())
  unsubscribe = []
  const previous = engine
  engine = undefined
  if (previous) await previous.dispose()
}

async function initialize() {
  loading.value = true
  error.value = ''
  message.value = ''
  animationPaused.value = false
  try {
    await release()
    // 只在浏览器挂载后加载 SDK，避免在静态站点构建期间访问 DOM。
    const { CerebroEngine } = await import('@cerebro3d/core')
    if (stopped || !container.value) return
    const instance = await CerebroEngine.create(container.value, {
      renderer: { backend: 'webgl', clearColor: 0xeef3f1, pixelRatio: Math.min(devicePixelRatio, 2) },
      diagnostics: { logLevel: 'warn' },
    })
    // 初始化结束前，用户可能已经切换到了另一个页面。
    if (stopped) {
      await instance.dispose()
      return
    }
    engine = instance
    instance.helpers.setGridVisible(grid.value)
    instance.helpers.setAxesVisible(axes.value)
    backend.value = instance.capabilities.state.backend
    unsubscribe.push(instance.events.on('selectionChanged', selected => {
      selection.value = selected?.name || (selected ? '未命名对象' : '未选择对象')
    }))
    unsubscribe.push(instance.events.on('renderContextLost', () => {
      error.value = '图形上下文已丢失，请点击重试重新创建引擎。'
    }))
    unsubscribe.push(instance.events.on('renderLoopFailed', payload => {
      error.value = `渲染循环已终止：${payload.message}。请点击重试重新创建引擎。`
    }))
    observer = new ResizeObserver(() => {
      if (instance.state === 'running') instance.render.resize()
    })
    observer.observe(container.value)
    await instance.assets.loadModelFromURL(sampleURL())
    if (!stopped) refreshSnapshot()
  } catch (cause) {
    if (!stopped) error.value = `场景初始化失败：${describeError(cause)}。请检查浏览器是否支持 WebGL。`
    await release()
  } finally {
    if (!stopped) loading.value = false
  }
}

async function loadModel(file?: File) {
  if (!engine || loading.value) return
  loading.value = true
  message.value = ''
  try {
    engine.assets.clear()
    if (file) await engine.assets.loadLocalModel(file)
    else await engine.assets.loadModelFromURL(sampleURL())
    animationPaused.value = false
    if (!stopped) message.value = file ? `已加载 ${file.name}` : '已恢复示例模型'
  } catch (cause) {
    if (!stopped) message.value = `加载失败：${describeError(cause)}。可以恢复示例后重试。`
  } finally {
    if (!stopped) { loading.value = false; refreshSnapshot() }
  }
}

function openFile(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (file) void loadModel(file)
  input.value = ''
}

function recolor() {
  if (!engine) return
  message.value = engine.materials.applyColorToSelection('#c78c42')
    ? '已将选中对象改为黄铜色；恢复示例可还原。'
    : '请先点击模型中的一个部件，再尝试改色。'
}

function refreshSnapshot() {
  if (engine) snapshot.value = JSON.stringify(engine.diagnostics.getSnapshot(), null, 2)
}

function playClip(clipName: 'Lift' | 'Turn') {
  if (!engine) return
  const played = clipName === 'Lift'
    ? engine.animation.playClipByName('AnimatedAssembly', clipName, { loop: 'repeat' })
    : engine.animation.transitionClipByName('AnimatedAssembly', clipName, { loop: 'repeat', transitionSeconds: 0.4 })
  if (played) animationPaused.value = false
  message.value = played ? `正在播放 ${clipName}` : '没有找到动画片段，请恢复动画示例模型。'
}

function toggleAnimation() {
  if (!engine) return
  if (!engine.animation.state.activeActionCount) {
    message.value = '请先播放动画片段。'
    return
  }
  if (animationPaused.value) engine.animation.resumeAll()
  else engine.animation.pauseAll()
  animationPaused.value = !animationPaused.value
  message.value = animationPaused.value ? '动画已暂停' : '动画已恢复'
}

onMounted(() => { void initialize() })
onBeforeUnmount(() => {
  stopped = true
  // Vue 不会等待异步卸载钩子；初始化完成后的分支也必须处理释放。
  void release().catch(cause => console.warn('Viewer cleanup failed', cause))
})
</script>

<template>
  <div class="viewer-shell" :data-viewer-state="error ? 'error' : loading ? 'loading' : 'ready'">
    <div class="viewer-toolbar">
      <strong>装配件 · 交互示例</strong>
      <div class="viewer-controls">
        <label><input v-model="grid" type="checkbox" :disabled="loading || !!error" @change="engine?.helpers.setGridVisible(grid)" />网格</label>
        <label><input v-model="axes" type="checkbox" :disabled="loading || !!error" @change="engine?.helpers.setAxesVisible(axes)" />坐标轴</label>
        <button type="button" :disabled="loading || !!error" @click="recolor">选中改色</button>
      </div>
    </div>
    <div ref="container" class="viewer-stage" role="group" aria-label="可交互的三维装配件。鼠标拖动旋转，滚轮缩放，点击选择部件。">
      <div v-if="loading || error" class="viewer-placeholder" role="status" aria-live="polite">
        <p>{{ error || '正在准备 3D 场景…' }}</p>
        <button v-if="error && !loading" type="button" @click="initialize">重试</button>
      </div>
    </div>
    <div class="viewer-bottom">
      <span>{{ backend ? backend.toUpperCase() : 'WEBGL' }} · {{ selection }}</span>
      <div class="viewer-controls">
        <button type="button" :disabled="loading || !!error" @click="fileInput?.click()">打开本地模型</button>
        <input ref="fileInput" type="file" accept=".glb,.gltf,.fbx,.obj,.stl,.ply,.dae,.3mf,.vtk" aria-label="选择本地模型" hidden @change="openFile" />
        <button type="button" :disabled="loading || !!error" @click="loadModel()">恢复示例</button>
      </div>
    </div>
    <div v-if="animated" class="viewer-toolbar">
      <span>动画片段：Lift / Turn</span>
      <div class="viewer-controls">
        <button type="button" :disabled="loading || !!error" @click="playClip('Lift')">播放升降</button>
        <button type="button" :disabled="loading || !!error" @click="playClip('Turn')">切换旋转</button>
        <button type="button" :disabled="loading || !!error" @click="toggleAnimation">{{ animationPaused ? '恢复动画' : '暂停动画' }}</button>
      </div>
    </div>
    <p v-if="message" class="viewer-message" role="status">{{ message }}</p>
    <details class="viewer-details" @toggle="refreshSnapshot">
      <summary>运行诊断快照</summary>
      <button type="button" :disabled="loading || !!error" @click="refreshSnapshot">刷新快照</button>
      <pre v-if="snapshot">{{ snapshot }}</pre>
      <p v-else>场景初始化后可以查看实际运行状态。</p>
    </details>
  </div>
</template>
