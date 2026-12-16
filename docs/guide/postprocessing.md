# 后处理与视觉语义

后处理门面同时提供高层组合语义和细项参数。先选择业务视图，再为它添加少量覆盖，后续更容易恢复。

## 配置检查视图

<<< ../../examples/full-course.ts#postprocessing

检查 `state.support.mode` 与 `reason`，确认当前路径是原生、降级还是不可用。设置成功不等于浏览器中已产生预期像素效果。

## 语义层怎样选择

| 入口 | 用途 | 可选值 |
| --- | --- | --- |
| `applyPreset` | 初始效果组合 | performance / clarity / cinematic |
| `applyQualityProfile` | 性能质量档位 | performance / balanced / quality |
| `applyViewMode` | 业务阅读场景 | browse / inspect / present |
| `applyVisualStyle` | 组合视觉风格 | technical / balanced / cinematic |

组合调用有先后顺序；后一次设置会影响当前基础语义与覆盖。不要把多个高层入口当成完全相互独立的布尔开关。

## 细项控制

Bloom、Outline 与 FXAA 可以独立开关。Bloom 提供强度、半径和阈值；Outline 提供风格与作用域；`setPassOrder()` 决定 outline 与 bloom 的先后关系。

输出控制包括 tone mapping、曝光和输出颜色空间。抗锯齿风格、输出风格、分辨率策略与手动缩放都是公开契约的一部分，全部字面量见 [postprocessing API](/api/facades/postprocessing)。

## 恢复基础语义

`restoreBaseSemantic()` 清空叠加覆盖并恢复当前基础语义。它不是恢复任意历史状态的撤销按钮。需要保存自己的预设时，记录业务选项，不要依赖写入只读 `state`。

原生 WebGPU provider 管线在独立的 [WebGPU PostFX](/advanced/postfx) 章节介绍，两类 API 不应混用。
