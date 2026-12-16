---
outline: [2, 3]
---

<script setup>
import { withBase } from 'vitepress'
</script>

# 模型查看器

下面运行的是当前本地 SDK。示例模型随教程提供，不依赖远程模型服务。

<ClientOnly>
  <ModelViewer />
  <template #fallback><p>正在加载交互式查看器…</p></template>
</ClientOnly>

## 试着操作

1. 在画布上拖动鼠标旋转，使用滚轮缩放。
2. 点击绿色装配件上的一个部件，观察当前选择名称。
3. 点击“选中改色”，再点击“恢复示例”重置模型。
4. 切换网格与坐标轴，观察辅助对象。
5. 展开“运行诊断快照”，查看真实后端和资源状态。

轨道操作使用鼠标或触摸；下方的工具栏与文档导航支持键盘操作。画布本身没有实现键盘旋转控制。

## 打开自己的模型

点击“打开本地模型”，选择自包含 `.glb` 或内嵌数据 `.gltf`。也支持 SDK 声明的其他扩展名，但格式变体与外部依赖仍需单独验证。

文件由浏览器交给 SDK 解析，本示例没有文件上传接口。若模型引用外部纹理、缓冲文件或压缩解码器，加载时仍可能发起相关网络请求。

::: tip 示例资源
教程附带 `docs/public/models/part.gltf`。它是一个用基础几何构造的教学装配件，并非工程精度的 CAD 模型。你可以 <a :href="withBase('/models/part.gltf')" download="part.gltf">下载示例模型</a>，或使用项目文件自行复制。
:::

## 对应的公开 API

| 操作 | API |
| --- | --- |
| 加载示例 | `engine.assets.loadModelFromURL()` |
| 打开文件 | `engine.assets.loadLocalModel()` |
| 选择变化 | `engine.events.on('selectionChanged', ...)` |
| 选中改色 | `engine.materials.applyColorToSelection()` |
| 网格与坐标轴 | `engine.helpers` |
| 查看诊断 | `engine.diagnostics.getSnapshot()` |

## 看不到场景？

先确认浏览器支持 WebGL 并开启硬件加速，再检查页面错误信息。图形上下文丢失时，使用“重试”重新创建引擎。

完整实现见 [Vue 组件源码](/examples/vue-component)，排查步骤见[诊断与错误处理](/guide/diagnostics)。
