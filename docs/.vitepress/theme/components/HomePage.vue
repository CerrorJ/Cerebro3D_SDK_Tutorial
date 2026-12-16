<script setup lang="ts">
import { withBase } from 'vitepress'

const docLink = (path: string) => withBase(`${path}.html`)

const paths = [
  { title: '第一次接触 3D？', text: '从容器、引擎和模型开始，走通第一个场景。', label: '快速上手', link: '/guide/quick-start' },
  { title: '准备接入 Vue？', text: '将引擎封装为组件，处理加载状态与资源释放。', label: 'Vue 接入指南', link: '/guide/vue' },
  { title: '查找一个方法？', text: '按门面查阅完整 API、输入输出和 provider 类型。', label: '全部门面 API', link: '/api/facades/index' },
]
</script>

<template>
  <div class="tutorial-home">
    <section class="home-hero" aria-labelledby="hero-heading">
      <h1 id="hero-heading"><span>把 3D 能力</span><br />带进你的应用。</h1>
      <p class="hero-description">Cerebro3D SDK 中文教程。<br class="mobile-break" />从第一个模型开始，循序构建业务中的 3D 场景。</p>
      <div class="hero-actions">
        <a class="action primary" :href="docLink('/guide/quick-start')">快速上手 <span aria-hidden="true">→</span></a>
        <a class="action secondary" :href="docLink('/guide/introduction')">为什么选择 Cerebro3D SDK</a>
        <a class="action text-action" :href="docLink('/examples/viewer')">体验在线示例 <span aria-hidden="true">↗</span></a>
      </div>
      <p class="hero-note"><span class="status-dot" aria-hidden="true"></span> 对应 SDK 1.0.0（正式封版） <span class="note-divider">/</span> MIT <span class="note-divider">/</span> Vue 3 + TypeScript</p>
    </section>

    <section class="principles" aria-label="SDK 特点">
      <div><h2>专注你的业务</h2><p>通过一个引擎入口完成模型加载、选择和材质设置，把时间留给应用本身。</p></div>
      <div><h2>从简单开始</h2><p>先搭建可用的 WebGL 场景，再按需探索动画、标注和更高级的渲染能力。</p></div>
      <div><h2>知道发生了什么</h2><p>用类型、事件和诊断快照理解运行状态，让问题有迹可循。</p></div>
    </section>

    <section class="first-scene" aria-labelledby="first-scene-title">
      <div class="scene-intro">
        <h2 id="first-scene-title">一个入口，<br />你的第一个 3D 场景。</h2>
        <p>准备一个有尺寸的容器，创建引擎，再加载模型。相机、灯光和渲染循环交给 SDK。</p>
        <a class="inline-link" :href="docLink('/guide/engine')">理解这段代码 <span aria-hidden="true">→</span></a>
      </div>
      <div class="home-code" aria-label="初始化引擎的 TypeScript 示例">
        <div class="code-title"><span>first-scene.ts</span><span>TypeScript</span></div>
        <pre><code><span class="token-purple">import</span> { CerebroEngine } <span class="token-purple">from</span> <span class="token-green">'@cerebro3d/core'</span>

<span class="token-purple">const</span> engine = <span class="token-purple">await</span> CerebroEngine.<span class="token-blue">create</span>(container, {
  renderer: { backend: <span class="token-green">'webgl'</span> },
})

<span class="token-purple">await</span> engine.assets.<span class="token-blue">loadModelFromURL</span>(<span class="token-green">'/models/part.gltf'</span>)

<span class="token-comment">// 离开页面时，释放引擎资源</span>
<span class="token-purple">await</span> engine.<span class="token-blue">dispose</span>()</code></pre>
      </div>
    </section>

    <section class="learning-path" aria-labelledby="path-heading">
      <div class="section-heading"><h2 id="path-heading">找到你的起点</h2><a class="inline-link" :href="docLink('/resources/learning-paths')">查看完整学习路径 →</a></div>
      <div class="path-grid">
        <a v-for="path in paths" :key="path.link" class="path-item" :href="docLink(path.link)">
          <h3>{{ path.title }}</h3><p>{{ path.text }}</p><span class="inline-link">{{ path.label }} <span aria-hidden="true">→</span></span>
        </a>
      </div>
    </section>
    <div class="alpha-notice"><span>1.0.0 正式封版</span><p>SDK 1.0.0 已冻结 445 项包根公开契约与 revision 1 场景快照，本指南随同封版归档。接入前请核对 <a :href="docLink('/resources/status')">版本定位与硬件边界</a>。</p></div>
  </div>
</template>
