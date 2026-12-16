<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { CerebroEngine } from '@cerebro3d/core'

const container = ref<HTMLDivElement>()
const error = ref('')
let engine: CerebroEngine | undefined
let unmounted = false

onMounted(async () => {
  try {
    const { CerebroEngine } = await import('@cerebro3d/core')
    if (unmounted || !container.value) return
    const instance = await CerebroEngine.create(container.value, {
      renderer: { backend: 'webgl' },
    })
    if (unmounted) {
      await instance.dispose()
      return
    }
    engine = instance
    await instance.assets.loadModelFromURL('/models/part.gltf')
  } catch (cause) {
    if (!unmounted) error.value = cause instanceof Error ? cause.message : '场景创建失败'
    const failed = engine
    engine = undefined
    if (failed) await failed.dispose()
  }
})

onBeforeUnmount(() => {
  unmounted = true
  const previous = engine
  engine = undefined
  void previous?.dispose().catch(console.error)
})
</script>

<template>
  <div ref="container" class="model-viewer" />
  <p v-if="error" role="alert">{{ error }}</p>
</template>

<style scoped>
.model-viewer { width: 100%; height: 480px; }
</style>
