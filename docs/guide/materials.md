# 材质与环境

材质决定对象的表面表现，环境决定背景与环境光照。SDK 分别通过 `materials`、`textures` 与 `environment` 门面承接这些操作。

## 调整模型颜色

按节点名称改色：

```ts
const applied = engine.materials.applyColorByName('Housing', '#168564')
if (!applied) console.log('未找到可改色的对象')
```

也可以对当前选中对象操作：

```ts
engine.materials.applyColorToSelection('#c78c42')
engine.materials.setWireframeOnSelection(true)
```

对象名称和可用材质由模型结构决定。返回 `false` 时，检查选择状态与目标节点。

## 清理材质覆盖

```ts
engine.materials.clearSelection()
engine.materials.clearByName('Housing')
engine.materials.clearAll()
```

材质覆盖适合表达业务选中、告警、分类等临时状态。需要恢复基础显示时清理对应覆盖。

## 设置背景

```ts
engine.environment.setBackgroundColor('#eef3f1')
```

要使用图片或 HDR 背景，传入应用能够访问的资源地址：

```ts
await engine.environment.setBackgroundMapFromURL('/environments/studio.hdr')
```

`studio.hdr` 是业务资源路径示例，教程没有附带该文件。应自行放置资源后再调用。

## 背景和环境光照

背景图片与环境贴图承担不同任务。背景决定用户看到什么，环境贴图影响支持相应光照模型的材质反射。

```ts
await engine.environment.setEnvironmentMapFromURL('/environments/studio.hdr')
engine.environment.setEnvironmentIntensity(1)
```

从低复杂度的纯色场景开始确认模型正常，再添加贴图、阴影和后处理，定位问题会更直接。

## 强度、旋转与清理

背景和环境分别提供强度与水平旋转设置，旋转值以度为单位：

```ts
engine.environment.setBackgroundIntensity(0.8)
engine.environment.setBackgroundRotationDegrees(30)
engine.environment.setEnvironmentIntensity(1)
engine.environment.setEnvironmentRotationDegrees(30)

// 退出这套环境时分别清理两层。
engine.environment.clearBackground()
engine.environment.clearEnvironment()
```

读取 `environment.state` 观察当前背景、环境及支持情况。纹理上传、跨域与资源失败需要独立处理，完整类型见 [environment API](/api/facades/environment)。

材质所有按名/选中操作与覆盖清理见 [materials API](/api/facades/materials)；纹理通道、媒体注册和缓存见[纹理教程](/guide/textures)。
