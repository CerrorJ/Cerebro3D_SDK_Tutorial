# 并发加载与生命周期

引擎创建、模型加载和资源释放都是异步过程。正确的业务状态不能仅由“最后完成的 Promise”决定。

## 同一容器只允许一个引擎

引擎生命周期状态序列为 `idle` → `initializing` → `running` → `disposing` → `disposed`。当前契约禁止在旧实例处于 `initializing`、`running` 或 `disposing` 期间，为同一容器创建第二个引擎——重复调用 `CerebroEngine.create()` 会抛出 `C3D-CORE-005`。

`dispose()` 调用后同步进入 `disposing` 并停止渲染；除允许的诊断与清理接口外，其他运行操作都会拒绝；并发销毁调用共享同一次清理。即使部分内部模块清理失败，引擎仍会继续清理其余模块、最终进入 `disposed` 并释放容器归属（调用方仍应捕获异常）。复用容器必须等待 `dispose()` 完成。

SDK 清理时移除自己拥有的画布（带 `data-engine="Cerebro3D Engine"` 属性），保留宿主 DOM。业务组件负责清理自己注册的监听、计时器、观察器和对象 URL。挂载期间取消与串行重建可直接参考[封版迁移指南的原生 TypeScript 示例](https://github.com/CerrorJ/Cerebro3D-SDK/blob/0809092717749b8931404555ac8809d8aa926d64/docs/zh/stable-migration-guide.md)。

## 用请求序号保护业务 UI

```ts
let generation = 0
async function replaceModel(url: string) {
  const current = ++generation
  engine.assets.clear()
  try {
    await engine.assets.loadModelFromURL(url)
    if (current !== generation) return
    // 只更新当前这次请求的业务 UI。
  } catch (error) {
    if (current !== generation) return
    // 展示当前请求错误，并保留恢复入口。
    console.error(error)
  }
}
```

清理模型会让在途旧模型失效。晚到的模型被释放而不加入场景，但对应 Promise 可以正常结算；业务如果需要区分取消，必须自行维护请求代次。

## 挂载与卸载竞态

组件卸载时设置标记。引擎创建完成后再次检查标记，必要时立刻释放刚创建的实例。Vue 不等待异步卸载钩子，不能把 async hook 当成阻止路由继续的事务边界。

## 终止故障与重建

`renderContextLost` 与 `renderLoopFailed` 使当前实例终止并开始释放。禁用操作、记录诊断、等待清理，再通过明确的重试操作创建实例。初始化失败则直接拒绝 create，并清理未完整创建的资源。

## 验收顺序

连续进入/离开页面、初始化中立即离开、快速切换模型、错误模型后重试，以及释放后复用容器，都应在实际业务框架中验证。画布节点消失只是必要证据之一，不等于完整内存稳定性证明。
