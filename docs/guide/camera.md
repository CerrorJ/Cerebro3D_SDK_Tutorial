# 相机与视口

引擎默认创建透视相机与轨道控制器。理解相机和容器尺寸的关系，比直接修改底层对象更适合作为接入起点。

## 配置初始相机

```ts
const engine = await CerebroEngine.create(container, {
  camera: {
    fov: 60,
    near: 0.1,
    far: 2000,
    position: [5, 5, 5],
  },
  controls: {
    enabled: true,
    enableDamping: true,
    dampingFactor: 0.05,
  },
})
```

`fov` 的单位是度。`near`、`far` 决定可见深度范围。初始位置会受到加载模型后的自动聚焦影响。

## 查看当前相机

```ts
const state = engine.camera.state
console.log(state.position, state.fov, state.aspect)
```

当前公开 `camera` 门面只提供状态读取，没有 `camera.setPosition()` 或 `camera.focus()` 方法。不要将 Three.js 相机 API 当成 SDK API 使用。

## 容器尺寸变化

浏览器窗口大小变化通常会触发 SDK 的尺寸同步。侧栏展开、标签页切换或布局拖拽等仅改变容器尺寸的操作，可以主动调用：

```ts
engine.render.resize()
```

也可以使用 `ResizeObserver`：

```ts
const observer = new ResizeObserver(() => {
  if (engine.state === 'running') engine.render.resize()
})
observer.observe(container)

// 销毁查看器前
observer.disconnect()
await engine.dispose()
```

容器隐藏时可能没有有效尺寸。再次显示后同步视口，避免画布拉伸或相机纵横比不正确。

## 查看运行视口

```ts
const { width, height, pixelRatio } = engine.render.viewport
console.log(width, height, pixelRatio)
```

像素比影响画布实际渲染分辨率。移动端或高分辨率设备上，可在创建引擎时限制 `renderer.pixelRatio`。
