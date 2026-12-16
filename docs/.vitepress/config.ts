import { defineConfig } from 'vitepress'
import referenceSidebar from './reference-sidebar.json'

const referenceModules = new Map<string, typeof referenceSidebar>()
for (const item of referenceSidebar) {
  const module = item.text.split(' / ')[0]!
  const items = referenceModules.get(module) ?? []
  items.push(item)
  referenceModules.set(module, items)
}
const referenceGroups = [...referenceModules].map(([text, items]) => ({ text, collapsed: true, items }))
const facadeLinks = (names: string[]) => names.map(name => ({ text: `engine.${name}`, link: `/api/facades/${name}` }))
const docsBase = process.env.DOCS_BASE ?? '/'
if (!docsBase.startsWith('/') || !docsBase.endsWith('/') || /[?#]/.test(docsBase)) {
  throw new Error('DOCS_BASE 必须是以 / 开头和结尾的路径，例如 /tutorial/')
}

export default defineConfig({
  base: docsBase,
  // 验证子路径时可指定独立产物目录；构建与 preview 使用相同环境变量。
  outDir: process.env.DOCS_OUT_DIR,
  lang: 'zh-CN',
  title: 'Cerebro3D SDK 教程',
  description: 'Cerebro3D SDK 中文教程，从第一个模型到业务中的 3D 应用。',
  srcExclude: ['README.md'],
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${docsBase}logo.svg` }],
    ['meta', { name: 'theme-color', content: '#168564' }],
  ],
  vite: {
    build: { target: 'es2022', chunkSizeWarningLimit: 1800 },
    optimizeDeps: { exclude: ['@cerebro3d/core'] },
  },
  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' },
    lineNumbers: true,
    codeCopyButtonTitle: '复制代码',
  },
  themeConfig: {
    logo: { light: '/logo.svg', dark: '/logo-dark.svg', alt: 'Cerebro3D SDK 教程' },
    siteTitle: 'Cerebro3D SDK 教程',
    skipToContentLabel: '跳转到正文',
    nav: [
      { text: '指南', link: '/guide/introduction', activeMatch: '/guide/' },
      { text: 'API', link: '/api/engine', activeMatch: '/api/' },
      { text: '类型参考', link: '/reference/index', activeMatch: '/reference/' },
      { text: '示例', link: '/examples/viewer', activeMatch: '/examples/' },
      { text: '进阶', link: '/advanced/architecture', activeMatch: '/advanced/' },
      { text: '工程实践', link: '/engineering/lifecycle', activeMatch: '/engineering/' },
      { text: '1.0.0', items: [
        { text: '1.0.0 封版与学习路径', link: '/resources/status' },
        { text: '完整学习路径', link: '/resources/learning-paths' },
        { text: '教程覆盖清单', link: '/resources/coverage' },
        { text: '实战覆盖与验证', link: '/resources/validation' },
        { text: '常见问题', link: '/resources/faq' },
      ] },
    ],
    sidebar: {
      '/guide/': [
        { text: '开始', items: [
          { text: '简介', link: '/guide/introduction' },
          { text: '快速上手', link: '/guide/quick-start' },
          { text: '安装与项目结构', link: '/guide/installation' },
        ] },
        { text: '基础', items: [
          { text: '创建引擎', link: '/guide/engine' },
          { text: '加载模型', link: '/guide/models' },
          { text: '相机与视口', link: '/guide/camera' },
          { text: '交互与选择', link: '/guide/selection' },
          { text: '材质与环境', link: '/guide/materials' },
          { text: '场景查询与快照', link: '/guide/scene' },
          { text: '网格与坐标轴', link: '/guide/helpers' },
        ] },
        { text: '编辑与显示', collapsed: false, items: [
          { text: '对象变换与 Gizmo', link: '/guide/transforms' },
          { text: '悬停与选择高亮', link: '/guide/highlighting' },
          { text: '纹理、Canvas 与视频', link: '/guide/textures' },
          { text: '阴影', link: '/guide/shadows' },
          { text: '后处理与视觉语义', link: '/guide/postprocessing' },
          { text: '时间、动画与序列', link: '/guide/animation' },
        ] },
        { text: '业务工具', collapsed: false, items: [
          { text: '距离、角度与面积', link: '/guide/measurements' },
          { text: '世界标注与部件标注', link: '/guide/annotations' },
          { text: 'CSS3D 与 HUD', link: '/guide/overlays' },
          { text: '导出与业务持久化', link: '/guide/exporting' },
          { text: '检查器、缓存与调试', link: '/guide/inspection' },
          { text: '性能分析', link: '/guide/performance' },
        ] },
        { text: '接入业务', items: [
          { text: 'Vue 与生命周期', link: '/guide/vue' },
          { text: '诊断与错误处理', link: '/guide/diagnostics' },
          { text: '渲染后端', link: '/guide/rendering' },
          { text: '事件与业务联动', link: '/guide/events' },
        ] },
        { text: '继续探索', items: [
          { text: '在线模型查看器', link: '/examples/viewer' },
          { text: '架构设计', link: '/advanced/architecture' },
          { text: '完整学习路径', link: '/resources/learning-paths' },
          { text: '教程覆盖清单', link: '/resources/coverage' },
          { text: '常见问题', link: '/resources/faq' },
        ] },
      ],
      '/api/': [{ text: '公开 API 参考', items: [
        { text: 'CerebroEngine', link: '/api/engine' },
        { text: 'EngineOptions', link: '/api/options' },
        { text: '资源与场景', link: '/api/assets' },
        { text: '事件', link: '/api/events' },
        { text: '全部门面 API', link: '/api/facades/index' },
        { text: '全部导出与类型', link: '/reference/index' },
      ] },
      { text: '场景与交互', collapsed: true, items: facadeLinks(['assets', 'scene', 'camera', 'render', 'helpers', 'selection', 'transform', 'gizmo', 'highlight']) },
      { text: '显示与动画', collapsed: true, items: facadeLinks(['materials', 'textures', 'environment', 'shadow', 'postprocessing', 'animation', 'time']) },
      { text: '业务工具', collapsed: true, items: facadeLinks(['measurements', 'annotations', 'overlays', 'exporters']) },
      { text: '高级能力', collapsed: true, items: facadeLinks(['physics', 'compute', 'tsl', 'webgpuPostfx', 'xr']) },
      { text: '运行观察', collapsed: true, items: facadeLinks(['events', 'diagnostics', 'capabilities', 'inspector', 'performance', 'debug']) }],
      '/reference/': [
        { text: '完整类型参考', items: [
          { text: '全部公开导出', link: '/reference/index' },
          { text: '全部门面 API', link: '/api/facades/index' },
          { text: '覆盖清单', link: '/resources/coverage' },
        ] },
        ...referenceGroups,
      ],
      '/examples/': [{ text: '动手实践', items: [
        { text: '模型查看器', link: '/examples/viewer' },
        { text: 'Vue 组件源码', link: '/examples/vue-component' },
        { text: '按任务实践与验收', link: '/examples/recipes' },
      ] }],
      '/advanced/': [{ text: '深入理解', items: [
        { text: '架构设计', link: '/advanced/architecture' },
        { text: '高级能力边界', link: '/advanced/capabilities' },
        { text: 'Provider 共同契约', link: '/advanced/providers' },
        { text: 'Physics 物理模拟', link: '/advanced/physics' },
        { text: 'Compute 计算', link: '/advanced/compute' },
        { text: 'TSL 材质', link: '/advanced/tsl' },
        { text: 'WebGPU PostFX', link: '/advanced/postfx' },
        { text: 'XR 会话', link: '/advanced/xr' },
      ] }],
      '/engineering/': [{ text: '工程实践', items: [
        { text: '并发与生命周期', link: '/engineering/lifecycle' },
        { text: '框架、SSR 与业务接入', link: '/engineering/integration' },
        { text: '部署与发布验收', link: '/engineering/deployment' },
        { text: '源码阅读与文档维护', link: '/engineering/contributing' },
      ] }],
      '/resources/': [{ text: '参考资料', items: [
        { text: '常见问题', link: '/resources/faq' },
        { text: '版本与学习路径', link: '/resources/status' },
        { text: '完整学习路径', link: '/resources/learning-paths' },
        { text: '教程覆盖清单', link: '/resources/coverage' },
        { text: '实战覆盖与验证', link: '/resources/validation' },
      ] }],
    },
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一页', next: '下一页' },
    darkModeSwitchLabel: '外观',
    darkModeSwitchTitle: '切换为深色模式',
    lightModeSwitchTitle: '切换为浅色模式',
    sidebarMenuLabel: '文档导航',
    returnToTopLabel: '返回顶部',
    outlineTitle: '本页目录',
    notFound: {
      title: '页面未找到',
      quote: '这个地址还没有对应的教程，试试从指南开始。',
      linkLabel: '返回首页',
      linkText: '返回首页',
    },
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            tokenize: (text: string) => Array.from(
              new Intl.Segmenter('zh-CN', { granularity: 'word' }).segment(text),
            ).filter(part => part.isWordLike).map(part => part.segment),
          },
        },
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
              modal: {
                displayDetails: '显示详细内容',
                resetButtonTitle: '清除搜索',
                backButtonTitle: '关闭搜索',
                noResultsText: '没有找到相关内容',
                footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
              },
            },
          },
        },
      },
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/CerrorJ/Cerebro3D-SDK', ariaLabel: '查看 SDK GitHub 仓库' }],
    footer: { message: '面向业务开发者的 3D 权威学习手册 · MIT 许可协议（SDK）', copyright: 'Cerebro3D SDK 1.0.0 指南 · 与 SDK 1.0.0 同步封版' },
  },
})
