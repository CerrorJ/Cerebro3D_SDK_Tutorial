---
outline: [2, 2]
---

# 导出 · types.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/exporters/types.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## ExportArtifact {#exportartifact}

```ts
export interface ExportArtifact {
    kind: ExportArtifactKind;
    filename: string;
    mimeType: string;
    text: string;
    bytes: Uint8Array;
    createdAt: number;
}
```

关联类型：[`ExportArtifactKind`](/reference/exporters-types#exportartifactkind)。

## ExportArtifactKind {#exportartifactkind}

```ts
export type ExportArtifactKind = 'scene-json';
```

## ExporterState {#exporterstate}

```ts
export interface ExporterState {
    supportedKinds: ExportArtifactKind[];
    lastExport: {
        kind: ExportArtifactKind;
        filename: string;
        mimeType: string;
        byteLength: number;
        createdAt: number;
    } | null;
}
```

关联类型：[`ExportArtifactKind`](/reference/exporters-types#exportartifactkind)。

## SceneJsonExportOptions {#scenejsonexportoptions}

```ts
export interface SceneJsonExportOptions {
    filename?: string;
    pretty?: boolean;
    createdAt?: number;
}
```

