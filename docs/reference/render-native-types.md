---
outline: [2, 2]
---

# 渲染后端 · native-types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/render/native-types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## NativeWebGPUDevice {#nativewebgpudevice}

Native WebGPU device type supplied by the supported Three.js dependency.

```ts
export type NativeWebGPUDevice = NonNullable<NonNullable<ConstructorParameters<typeof WebGPURenderer>[0]>['device']>;
```

