# Vue 与生命周期

3D 引擎持有画布、GPU 资源、事件监听与渲染循环。把引擎接入 Vue 时，组件挂载与卸载就是这些资源的管理边界。

## 在挂载后创建

使用模板引用获取容器。在 `onMounted` 中动态加载 SDK，避免 SSR 和静态构建时执行需要浏览器环境的代码。

<<< ../../examples/QuickStart.vue

这个组件还处理了初始化与卸载之间的竞态：如果 `create()` 结束时组件已离开页面，立刻释放刚创建的实例。

## 不要把引擎深度响应式化

引擎实例保存在普通变量中即可。业务界面只把“是否加载中”“当前对象名”“错误信息”等简单值放进 `ref`。

```ts
const selectedName = ref<string | null>(null)

const off = engine.events.on('selectionChanged', selected => {
  selectedName.value = selected?.name ?? null
})
```

不要期待 `engine.selection.current`、`engine.camera.state` 自动成为 Vue 响应式数据。

## 卸载时释放

Vue 不会等待异步生命周期回调完成，因此卸载时需要发起释放并处理可能的异常。同时，在异步初始化结束后再次检查卸载标记。

```ts
onBeforeUnmount(() => {
  unmounted = true
  off()
  observer.disconnect()
  const previous = engine
  engine = undefined
  void previous?.dispose().catch(console.error)
})
```

上面的 `off` 和 `observer` 代表组件自己创建的监听与尺寸观察器。最小组件未创建它们时，不需要添加这两行。

## KeepAlive 与反复切换

`KeepAlive` 的失活不等于卸载。需要自行决定保留实例还是退出时释放。重新进入查看器时先确认容器已可见，再调用 `render.resize()`。

如果通过 `v-if` 销毁组件，则按照普通卸载处理。重新创建同一容器上的引擎时，先等待上一实例释放。

## 看一个完整实现

[Vue 组件源码](/examples/vue-component)展示本教程实际运行的查看器，包括模型切换、错误恢复、尺寸观察与异步清理。
