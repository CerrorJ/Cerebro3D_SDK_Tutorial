# 架构设计

SDK 将业务接入与内部模块装配分开：业务使用统一引擎和公开门面，内部由 kernel 协调模块、生命周期与共享上下文。

## 调用关系

```text
Vue / React / 原生页面
          │
          ▼
    CerebroEngine
          │
          ├─ assets / scene / selection / materials
          ├─ render / capabilities / environment
          └─ events / diagnostics / 其他公开门面
          │
          ▼
      EngineKernel
          │
          ├─ EngineModules       模块装配
          ├─ LifecycleManager    注册、初始化、启动与释放
          └─ EngineContext       共享运行上下文
          │
          ▼
   Three.js 与具体渲染、加载和 provider 实现
```

这张图强调接入边界，并不列出所有内部调用和 manager。源码入口位于 `packages/core/src/core/`。

## 统一门面

以模型加载为例，业务调用 `engine.assets.loadModelFromURL()`，引擎门面再交给 kernel 协调资源加载。业务无需负责创建 loader、添加灯光或组织默认渲染循环。

门面也限制了可以直接操作的范围。例如当前相机门面只读，场景查询返回快照。这些边界有助于降低业务对内部 Three.js 对象的耦合。

## 生命周期

内部生命周期类型定义了 `register`、`init`、`start`、`update`、`dispose` 阶段。`CerebroEngine.create()` 对业务暴露一个异步创建过程，而不是要求调用方逐个初始化模块。

相应地，`dispose()` 是实例资源释放的统一出口。业务组件卸载时不应尝试逐个销毁内部 manager。

## 能力与后端

`capabilities` 用于查询当前实际后端和已启用能力。feature gate、后端支持与 provider 就绪状态共同决定某个高级功能是否可用。

接口存在不等于能力已经在当前设备中实现。需要从运行状态和诊断信息确认这一点。

## 可观测性

事件用于把运行变化传给业务，诊断快照用于保留某个时刻的运行证据。两者都比直接读取内部对象更适合作为业务集成边界。

## 与教程站的关系

本项目是一个独立的 Vue + VitePress 应用，通过包入口连接同级 SDK。Markdown 负责正文和导航，Vue 组件负责可交互示例，静态构建阶段不创建图形引擎。
