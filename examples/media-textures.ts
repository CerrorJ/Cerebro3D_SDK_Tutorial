// #region media-imports
import type { CerebroEngine, RegisteredTextureSnapshot } from '@cerebro3d/core'
// #endregion media-imports

// #region data-texture
export function createPixelResource(engine: CerebroEngine) {
  let snapshot = engine.textures.registerDataTexture(new Uint8Array([
    255, 0, 0, 255, 0, 255, 0, 255,
    0, 0, 255, 255, 255, 255, 255, 255,
  ]), { width: 2, height: 2, label: '2×2 RGBA 色块' })
  let disposed = false
  return {
    get snapshot() { return snapshot },
    replace(pixels: Uint8Array) {
      if (disposed) throw new Error('纹理资源已释放')
      if (pixels.byteLength !== 16) throw new Error('2×2 RGBA 需要 16 字节')
      // 公开门面没有 needsUpdate；同 ID 重新注册会释放旧纹理并创建新资源。
      snapshot = engine.textures.registerDataTexture(pixels.slice(), {
        id: snapshot.id, width: 2, height: 2, label: '已替换色块',
      })
      return snapshot
    },
    dispose() {
      if (disposed) return
      disposed = true
      if (engine.state === 'running') engine.textures.clearRegisteredTexture(snapshot.id)
    },
  }
}
// #endregion data-texture

// #region canvas-texture
export function createCanvasResource(engine: CerebroEngine, canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d')
  if (!context) throw new Error('无法创建 Canvas2D context')
  let snapshot: RegisteredTextureSnapshot | undefined
  let disposed = false
  const redraw = (text: string) => {
    if (disposed) throw new Error('纹理资源已释放')
    context.fillStyle = '#125f49'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.fillStyle = '#ffffff'
    context.font = '24px sans-serif'
    context.fillText(text, 16, 54)
    snapshot = engine.textures.registerCanvasTexture(canvas, { id: snapshot?.id, label: text })
    return snapshot
  }
  redraw('状态：正常')
  return {
    get snapshot() { return snapshot! }, redraw,
    dispose() {
      if (disposed) return
      disposed = true
      if (snapshot && engine.state === 'running') engine.textures.clearRegisteredTexture(snapshot.id)
      // Canvas 归业务所有；如使用动画定时器，也应在此取消。
    },
  }
}
// #endregion canvas-texture

// #region video-texture
export async function openVideoResource(
  engine: CerebroEngine, file: File, signal: AbortSignal,
  reportPlaybackError: (message: string) => void = console.error,
) {
  if (signal.aborted) throw new Error('视频加载已取消')
  const video = document.createElement('video')
  const url = URL.createObjectURL(file)
  video.muted = true
  video.loop = true
  video.playsInline = true
  video.preload = 'auto'
  video.src = url
  let snapshot: RegisteredTextureSnapshot | undefined
  let disposed = false
  const playbackError = () => {
    const message = `播放中断，媒体错误码 ${video.error?.code ?? '未知'}`
    dispose()
    reportPlaybackError(message)
  }
  const dispose = () => {
    if (disposed) return
    disposed = true
    signal.removeEventListener('abort', dispose)
    video.removeEventListener('error', playbackError)
    if (snapshot && engine.state === 'running') engine.textures.clearRegisteredTexture(snapshot.id)
    video.pause()
    video.removeAttribute('src')
    video.load()
    URL.revokeObjectURL(url)
  }
  let cancelWait = () => {}
  try {
    const failure = new Promise<never>((_resolve, reject) => {
      const abort = () => reject(new Error('视频加载已取消'))
      const error = () => reject(new Error(`视频无法解码，媒体错误码 ${video.error?.code ?? '未知'}`))
      const timeout = setTimeout(() => reject(new Error('视频加载超过 12 秒')), 12000)
      signal.addEventListener('abort', abort, { once: true })
      video.addEventListener('error', error, { once: true })
      cancelWait = () => {
        clearTimeout(timeout)
        signal.removeEventListener('abort', abort)
        video.removeEventListener('error', error)
      }
    })
    // 由文件选择/点击直接触发，先请求播放，再等待结果；不依赖自动播放许可。
    await Promise.race([video.play(), failure])
    if (signal.aborted) throw new Error('视频加载已取消')
    if (!video.videoWidth || !video.videoHeight) throw new Error('视频元数据缺少有效尺寸')
    snapshot = engine.textures.registerVideoTexture(video, { label: file.name })
    signal.addEventListener('abort', dispose, { once: true })
    video.addEventListener('error', playbackError)
    return { video, snapshot, dispose }
  } catch (error) { dispose(); throw error }
  finally { cancelWait() }
}
// #endregion video-texture
