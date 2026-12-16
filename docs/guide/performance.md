# 性能分析与资源预算

先明确瓶颈是模型解析、资源下载、主线程还是渲染，再选择优化项。平均 FPS 不能单独证明场景运行稳定。

## 读取性能快照

```ts
const state = engine.performance.state
console.log(state.estimatedFps, state.averageDeltaSeconds)
console.log(state.renderInfo)
```

性能快照包括帧数、实际渲染次数、帧间隔、时间与 renderInfo。数值可能暂时为 `null`，例如初始化阶段或尚未积累足够帧。

## 先控制成本

1. 根据设备限制 `renderer.pixelRatio`。
2. 给模型设置合适的面数、贴图尺寸与压缩资产方案。
3. 比较关闭阴影、后处理前后的表现，再选择质量档位。
4. 避免每帧全量读取 inspector/debug 或更新大型 Vue 树。
5. 反复切换模型与路由，检查资源和运行状态是否持续增长。

压缩资源减少网络成本，也会增加解码路径和部署资源要求。不要把文件体积下降当成所有设备上的解析性能提升。

## 建立可比较的测量

固定浏览器、硬件、窗口尺寸、模型版本和操作。记录首次加载、重复加载、交互与退出后状态。结合浏览器 Performance、Memory 和 GPU 工具检查，不仅依赖 SDK 的估计 FPS。

## 教程站自身的体积

当前 SDK 动态分块较大，交互查看器首次进入会有等待。普通文档不创建引擎；部署时仍应给静态资源启用压缩与缓存，并用生产构建测量。

完整状态字段见 [performance API](/api/facades/performance)。
