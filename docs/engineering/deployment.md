# 部署、资产与发布验收

部署需要同时交付客户端代码、模型资源、外部纹理和压缩解码器。页面 HTML 能打开，只说明静态入口可用。

## 构建与静态托管

```sh
pnpm docs:check
pnpm build
pnpm preview
```

教程产物位于 `docs/.vitepress/dist/`。部署到子路径时配置 `base`，然后重新构建，确认自定义组件链接与模型地址都带基础路径。直接刷新 `.html` 深层页面也应可访问。

本项目可以使用环境变量 `DOCS_BASE` 指定基础路径，必须以 `/` 开头和结尾。PowerShell 示例：

```powershell
$env:DOCS_BASE = '/tutorial/'
pnpm build
pnpm preview
# 结束子路径预览后，恢复默认配置再构建根路径版本。
Remove-Item Env:DOCS_BASE
```

访问 `/tutorial/` 下的页面；同时检查站点图标、模型、Draco / KTX2 解码器、搜索与深层页面刷新。本项目的模型和解码器地址经过 `withBase()`，自定义站点图标也带部署基础路径。

## 资产清单

核对 glTF 外部 `.bin`、贴图、HDR、Draco、KTX2 和 Meshopt 依赖。压缩资源路径的配置与实际部署文件需要一致；设置路径不等于服务器存在这些文件。

静态服务器应提供正确 MIME、跨域和缓存策略。资源带鉴权时确认获取方式和 URL 生命周期；不要把登录页的 HTML 响应误判为模型下载成功。

## SDK 包交付

业务交付优先验证真实 `cerebro3d-core-1.0.0.tgz` 安装包（由 SDK 根目录 `pnpm -C packages/core pack` 生成，MIT 许可证），而不是只运行 workspace 链接。SDK 1.0.0 仓库提供以下验证命令：

- `pnpm check:api`：核对 445 项包根公开 API 声明与冻结基线。
- `pnpm check:package --browser` / `--webgpu`：在隔离的原生 TS 与 Vue 消费者中安装真实 `.tgz` 并完成类型检查、构建与浏览器验收。
- `pnpm check:models` / `pnpm check:lifecycle`：验证全格式模型加载（含 3MF 守卫）与引擎生命周期/恢复路径。
- `pnpm check:release --full`：运行完整发布验收套件。

已有 smoke 允许部分预期硬件能力阻塞，不能把脚本最终通过当成未实测 GPU 或物理 XR 头显的认证。

## 生产验收矩阵

至少包含真实模型、压缩资产、长期切换、重复挂载、资源故障、上下文丢失、目标浏览器与设备。记录每一项环境与结果，见[实践与验收](/examples/recipes)。

当前 SDK 与本指南已同步在 `1.0.0` 封版。若后续推出新的主/次版本，升级后应重新生成公开参考，并核对破坏性签名、事件、错误码与快照 schema 变化。
