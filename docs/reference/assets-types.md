---
outline: [2, 2]
---

# 资源与缓存 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/assets/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## SUPPORTED_MODEL_EXTENSIONS {#supported_model_extensions}

当前支持的模型文件扩展名。

```ts
SUPPORTED_MODEL_EXTENSIONS: readonly [
    "gltf",
    "glb",
    "fbx",
    "obj",
    "stl",
    "ply",
    "dae",
    "3mf",
    "vtk"
]
```

## SupportedModelExtension {#supportedmodelextension}

```ts
export type SupportedModelExtension = (typeof SUPPORTED_MODEL_EXTENSIONS)[number];
```

关联类型：[`SUPPORTED_MODEL_EXTENSIONS`](/reference/assets-types#supported_model_extensions)。

