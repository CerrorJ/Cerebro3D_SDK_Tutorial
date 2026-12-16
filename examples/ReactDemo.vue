<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import type { Root } from 'react-dom/client'
const host = ref<HTMLDivElement>()
const error = ref('')
let root: Root | undefined
let stopped = false
onMounted(async () => {
  try {
    const [{ createRoot }, { createElement }, { ReactStrictModeLab }] = await Promise.all([
      import('react-dom/client'), import('react'), import('./ReactViewer'),
    ])
    if (stopped || !host.value) return
    root = createRoot(host.value)
    root.render(createElement(ReactStrictModeLab, { modelURL: withBase('/models/part.gltf') }))
  } catch (cause) { if (!stopped) error.value = String(cause) }
})
onBeforeUnmount(() => { stopped = true; root?.unmount() })
</script>
<template><div class="react-demo"><p v-if="error" role="alert">{{ error }}</p><div ref="host" /></div></template>
<style scoped>
.react-demo { margin: 24px 0; padding: 16px; border: 1px solid var(--vp-c-divider); border-radius: 12px; }
.react-demo :deep(button) { padding: 6px 10px; border: 1px solid var(--vp-c-divider); border-radius: 6px; }
</style>
