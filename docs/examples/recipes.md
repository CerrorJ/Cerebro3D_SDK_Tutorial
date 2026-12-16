# 按任务实践与验收

下面按任务组织完整教程入口。代码片段来自参与类型检查的真实文件，高级设备任务仍需要在对应环境执行。

## 基础查看器

运行[模型查看器](/examples/viewer)。验证加载、选择、改色、本地文件、恢复、网格、坐标轴、诊断与页面退出。最小组件见[快速上手](/guide/quick-start)。

## 场景编辑

结合[对象变换](/guide/transforms)、[高亮](/guide/highlighting)、[材质](/guide/materials)与[纹理](/guide/textures)，构建部件编辑面板。

验收：无选择时不报告成功；选中后能修改；取消高亮不应丢失业务颜色；退出编辑断开 Gizmo；恢复模型后旧对象状态不继续写入。

## 工程信息展示

结合[测量](/guide/measurements)、[标注](/guide/annotations)和[覆盖层](/guide/overlays)。

验收：固定点计算得到距离 3、角度 90°、面积 3；标签记录绑定正确对象；锚点快照区分世界与屏幕位置；清理后数量回到预期值。可见测量线、标签和 CSS3D/HUD 显示层需要业务另外实现，再分别验收视觉行为。

## 动画与视觉质量

准备带 clips 的模型，完成[动画](/guide/animation)、[阴影](/guide/shadows)与[后处理](/guide/postprocessing)。

验收：空片段列表能处理；自然结束与手动停止分别处理；序列次数与过渡正确；暂停层次明确；记录当前后处理支持模式，并比较目标硬件成本。

## 保存工作记录

按[导出](/guide/exporting)下载场景 JSON，再检查 schemaVersion、时间、对象与平台状态。保留源资产和业务设置，实现自己的重新打开流程，而不是调用不存在的场景导入 API。

## 高级设备任务

| 任务 | 环境与验收证据 |
| --- | --- |
| [Physics](/advanced/physics) | 刚体映射、step 结果、碰撞/接触与重复启停，区分 Basic 与 Rapier |
| [Compute](/advanced/compute) | 真实 GPU dispatch、数据读回、资源与 pipeline 复用、失败清理 |
| [TSL](/advanced/tsl) | NodeMaterial 真实像素、覆盖优先级、停用后原材质恢复 |
| [PostFX](/advanced/postfx) | 实际目标纹理、混合/深度、输出像素与资源生命周期 |
| [XR](/advanced/xr) | 真实头显、用户激活、参考空间、输入与会话退出 |

## 可编译源码

`examples/full-course.ts` 包含基础与高级生命周期骨架，`examples/three-tsl.ts` 包含真实 TSL 工厂。`examples/native-gpu.ts` 包含设备初始化、计算读回和可见 PostFX；`media-textures.ts` 包含 Data/Canvas/视频登记与清理；`compressed-models.ts` 包含解码器配置与三种压缩模型加载；`ReactViewer.tsx` 包含可运行 React 接入。通过类型检查说明示例与当前声明一致，实际设备证据见[实战验证](/resources/validation)。

## 覆盖与缺项

[覆盖清单](/resources/coverage)列出当前所有门面与公开导出的文档位置。未来新增公开能力时，以这个清单和自动检查为维护入口。
