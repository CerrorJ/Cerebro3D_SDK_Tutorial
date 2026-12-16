# 纹理、Canvas 与视频资源

纹理覆盖按颜色、法线、粗糙度、金属度四种通道组织。先确认节点和材质支持目标通道，再加载资源。

## 从 URL 应用纹理

<<< ../../examples/full-course.ts#textures

`applyTexture()` 的 URL 必须由应用提供；教程并未附带每一种 PBR 贴图。颜色贴图通常还要求模型包含正确的 UV。没有 UV 时，成功下载图片也不保证显示符合预期。

`applyNormalMap...`、`applyRoughnessMap...`、`applyMetalnessMap...` 同样提供按名与当前选择两种形式。所有异步方法都要处理异常和 `false` 返回。

## 注册动态媒体资源

`registerDataTexture()` 接受缓冲数据及宽高；`registerCanvasTexture()` 接受 Canvas / OffscreenCanvas；`registerVideoTexture()` 接受 HTMLVideoElement。返回的注册快照记录 ID、类型、宽高与颜色空间等。

注册入口负责资源登记，不要把它理解为“已自动绑定到选中模型”。视频还需要业务负责用户播放授权、加载状态与媒体源的生命周期。跨域资源需要正确的 CORS 配置。

### DataTexture：创建、替换与释放

以下三段位于同一个 `examples/media-textures.ts` 文件，顶部共用类型导入：

<<< ../../examples/media-textures.ts#media-imports

<<< ../../examples/media-textures.ts#data-texture

示例为 2×2、默认 RGBA 的 8 位颜色数据，需要 16 字节；数值贴图应根据用途设置颜色空间，不能对法线等非颜色数据做 sRGB 解码。当前公开门面没有 DataTexture 的增量上传入口；仅修改原始数组不能保证 GPU 重新上传。同一个 ID 重新注册会释放旧资源，因此只适合确认没有外部绑定引用的登记资源。

### Canvas：重绘后重新登记

<<< ../../examples/media-textures.ts#canvas-texture

当前门面没有公开 `needsUpdate`。本例重绘 Canvas 后重新登记同 ID；它不承诺对已绑定材质做无缝逐帧更新。Canvas 和绘图循环仍由业务持有。

### 视频：播放授权、取消与失败清理

<<< ../../examples/media-textures.ts#video-texture

从用户文件选择/点击入口直接调用，不要先等待其他网络或异步导入。处理播放拒绝、媒体错误、12 秒超时和页面卸载取消；成功后返回的视频可插入业务预览容器，播放中断通过回调报告并清理，退出时调用 `dispose()`。预览只是 HTML 视频元素。远程视频应在设置 `src` 前设置适当的 `crossOrigin`，同时要求资源服务器提供 CORS；停止播放和释放 Blob URL 由应用负责。

### 在线操作与验收

<ClientOnly><MediaTextureDemo /></ClientOnly>

初始化后创建 DataTexture、Canvas、选择一段本地视频。注册数应依次为 1、2、3；重复替换同类资源不应继续增加。清理本示例资源后应回到 0。损坏视频应显示错误并释放预览资源；加载期间离开页面应取消等待。

当前 SDK 公开门面没有接受“注册纹理 ID”的模型绑定入口，也没有公开 Data/Canvas 的增量更新方法。上面的完整流程覆盖登记、替换、媒体播放和释放；模型上的四通道覆盖继续使用 URL API。需要把动态媒体绑定到模型时，应先设计正式的 SDK 能力或 provider 扩展，不依赖内部 manager，也不能把注册成功当成绑定成功。

## 通道清理与缓存

`clearChannelByName(name, 'color-map')` 只清理指定通道；`clearByName()`、`clearSelection()`、`clearAll()` 清理覆盖。`clearRegisteredTexture()` 与 `clearRegisteredTextures()` 清理注册媒体资源。

`textures.state` 中的覆盖数量、缓存数量和注册数量含义不同。复用查看器反复切换模型时，观察它们是否持续增长，并在退出功能时释放业务自己持有的 Canvas、视频与对象 URL。

## 压缩纹理

KTX2 transcoder 路径与 Meshopt 解码器属于应用配置；Draco 用于模型几何压缩。它们不是同一个解码过程。安装与路径问题见[加载模型](/guide/models)，全部类型见 [textures API](/api/facades/textures)。
