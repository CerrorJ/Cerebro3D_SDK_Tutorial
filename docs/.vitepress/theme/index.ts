import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import HomePage from './components/HomePage.vue'
import ModelViewer from '../../../examples/ModelViewer.vue'
import NativeGpuDemo from '../../../examples/NativeGpuDemo.vue'
import ReactDemo from '../../../examples/ReactDemo.vue'
import MediaTextureDemo from '../../../examples/MediaTextureDemo.vue'
import CompressedModels from '../../../examples/CompressedModels.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomePage', HomePage)
    app.component('ModelViewer', ModelViewer)
    app.component('NativeGpuDemo', NativeGpuDemo)
    app.component('ReactDemo', ReactDemo)
    app.component('MediaTextureDemo', MediaTextureDemo)
    app.component('CompressedModels', CompressedModels)
  },
} satisfies Theme
