# 网格与坐标轴

辅助对象用于确认模型方向、空间尺度和原点位置。它们帮助调试，但不能替代资产的单位规范。

## 显示与隐藏

```ts
engine.helpers.setGridVisible(true)
engine.helpers.setAxesVisible(true)

// 展示或截图阶段可以隐藏辅助对象。
engine.helpers.setGridVisible(false)
engine.helpers.setAxesVisible(false)
```

网格表示参考平面，坐标轴用于识别轴向。SDK 的辅助对象由引擎管理，业务组件不需要手动创建、添加或销毁它们。

## 与模型的关系

加载模型不会保证模型原点落在网格中心。若模型悬空或轴向不符合业务预期，先核对导出坐标、比例与节点变换，再决定是否使用[变换门面](/guide/transforms)调整。

## 接入表单控件

复选框使用业务自己的布尔状态，变化后调用门面。初始化与加载过程中禁用控件；引擎未就绪时不要发起操作。

在[模型查看器](/examples/viewer)中可直接验证这两个开关。完整签名见 [helpers API](/api/facades/helpers)。
