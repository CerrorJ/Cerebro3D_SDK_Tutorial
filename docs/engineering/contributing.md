# 源码阅读、开发与文档维护

本教程覆盖公开接入能力，也为开发 SDK 的维护者提供入口。内部实现说明不能扩大为业务依赖承诺。

## 源码阅读顺序

1. `src/index.ts`：包根导出，判断什么是公开 API。
2. `core/CerebroEngine.ts` 与 `core/facades.ts`：业务门面及其协调入口。
3. `EngineKernel`、`EngineModules`、`EngineContext`：内部装配与共享上下文。
4. 目标模块的 manager、types、provider 和相应 tests。
5. 生命周期、错误处理与资源释放路径。

## 修改公开契约

SDK 的 `scripts/check-api-contract.mjs` 检查包根导出、推导返回类型和公共声明。新增 SDK 自有类型若出现在公开签名里，也应从包根导出。

兼容性审查后有意更新 API baseline；更新 baseline 是记录决定，不代表变更自动兼容。对于已封版的 `1.0.0` 稳定主版本，移除或重命名导出/成员、新增必填输入、收窄可接受输入、改变持久化字段语义均属于破坏性变更；新增输出联合类型分支同样需要兼容审查，以免破坏调用方的穷举判断。

## 更新教程

在本项目执行 `pnpm docs:sync`，审查自动生成的参考，再补人工操作章节。新增公开门面必须加入 `scripts/curriculum.mjs` 并提供真实教程文件；`docs:check` 会检查这些关联。

`pnpm build` 同时检查源码片段、API 参考漂移和文档链接。可执行片段放在 `examples/`，正文通过 region 引用展示，避免复制后两处失步。

运行行为变化可能不改变声明。`pnpm lessons:check` 比较 SDK 运行源码指纹并校验文档引用的 region；出现变化时，先检查相关教程、异常分支和设备限制，完成验收后再运行 `pnpm lessons:accept`。这是人工复核提醒，不是行为证明。`pnpm assets:sync` 更新解码器与压缩模型，`pnpm assets:check` 检查资源一致性。详细边界见[实战覆盖与验证](/resources/validation)。

## 测试的层次

类型检查验证调用契约；模块回归验证逻辑；真实浏览器验证 DOM、加载与图形上下文；真实 GPU/头显验证设备路径。它们不能互相替代。

公开契约、兼容策略与迁移说明以 SDK 1.0.0 仓库的 `docs/api/compatibility-contract.md`、`docs/zh/stable-migration-guide.md` 与 `RELEASE_NOTES.md` 为准。当前 SDK 与本教程均已同步封版在 `1.0.0`；在后续启动新版本迭代前，不建议对已封版契约做静默修改。
