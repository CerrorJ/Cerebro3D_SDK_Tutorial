# Physics：后端、世界与刚体

物理集成分为后端 provider、模拟世界和模型刚体映射三层。注册定义只是建立契约，启动世界和执行 step 才进入运行过程。

## 前置条件

先确认 `features.physics.enabled` 和实际能力状态，加载含 `Housing` 的模型。对象 ID 从 inspector 获取，不要把节点名称填进 `objectId`。

## 最小模拟与释放

<<< ../../examples/full-course.ts#physics

默认采用 `createBasicPhysicsProvider()`，用于验证重力、映射和生命周期，不能代替完整的碰撞求解器。传入 `true` 使用 Rapier provider；仍需在目标浏览器验证 WASM 加载与运行。

此函数只显式推进一个 `1/60` 秒的 step，并随后清理，适合理解完整生命周期。持续模拟需要业务调度受控 step；不要误以为调用 start 就保证每帧自动推进物理。

## 世界与刚体定义

世界可配置重力、固定时间步与最大子步。刚体区分动态、固定和运动学等公开字面量，形状为 box、sphere 或 capsule；材质、过滤与激活字段在[物理完整类型](/reference/physics-types)中展开。

形状尺寸必须与模型坐标约定匹配。不会因为模型是复杂网格就自动得到精确网格碰撞体。固定步与最大子步用于约束模拟推进，不能补救任意大的帧间隔。

## 生命周期顺序

先注册 backend，再注册 world 和 body；启动、step 后读取 `physics.state`。退出先 stop，再注销 body、world、backend。业务如并行启动多个世界，应记录各自 ID 和资源归属，避免一项操作清理另一项工作。

Provider 的 create/destroy world、create/destroy body、同步、step、接触事件和调试数据契约均在类型参考中公开。自定义 provider 不应直接依赖内部 PhysicsManager。

## 验收与边界

分别检查 transform 回写、固定/动态行为、停止与重复启动、创建失败回滚。基础 provider 的结果不能证明真实碰撞、约束或高精度工程仿真通过。当前没有公开的通用关节编辑器 API；不要将规划中的 joint/sensor 功能写成现有方法。

完整 API：[physics](/api/facades/physics)，工厂：[Basic](/reference/physics-basic-physics-provider)、[Rapier](/reference/physics-rapier-physics-provider)。
