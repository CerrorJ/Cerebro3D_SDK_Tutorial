---
outline: [2, 2]
---

# 诊断与错误 · CerebroError.ts

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

源码位置：`packages/core/src/diagnostics/CerebroError.ts`。完整声明包含所有字段、可选参数、字面量与回调契约；返回 `boolean` / `null` 的方法必须检查实际结果。

## CerebroError {#cerebroerror}

SDK 标准错误对象。
业务侧捕获后可以直接读取 `payload` 获取结构化诊断信息。

```ts
export declare class CerebroError extends Error {
    readonly payload: CerebroErrorPayload;
    constructor(payload: Omit<CerebroErrorPayload, 'timestamp'>);
}
```

关联类型：[`CerebroErrorPayload`](/reference/diagnostics-types#cerebroerrorpayload)。

