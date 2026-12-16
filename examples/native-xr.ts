// #region native-xr
import { CerebroEngine } from '@cerebro3d/core'
import { registerXR } from './full-course'

export async function installNativeXR(
  host: HTMLElement, enter: HTMLButtonElement, exit: HTMLButtonElement,
  report: (message: string) => void,
) {
  if (!isSecureContext || !navigator.xr) throw new Error('需要安全上下文和原生 WebXR runtime')
  enter.disabled = true
  exit.disabled = true
  const engine = await CerebroEngine.create(host, { renderer: { backend: 'webgl' } })
  let controller: ReturnType<typeof registerXR>
  try { controller = registerXR(engine, navigator.xr) }
  catch (error) {
    try { await engine.dispose() } catch (cleanupError) { console.error('XR 初始化回滚失败', cleanupError) }
    throw error
  }
  let closed = false
  const fail = (error: unknown) => { if (!closed) report(String(error)) }
  // startSession 从原始点击处理器立即发起，前面没有 await。
  const start = () => {
    if (closed) return
    void controller.start().then(() => {
      if (closed) return
      const session = engine.xr.state.sessions.find(item => item.id === 'tutorial-xr-session')
      report(JSON.stringify(session?.lastStartResult))
    }).catch(fail)
  }
  const stop = () => { if (!closed) void controller.stop().catch(fail) }
  const offs = [
    engine.events.on('renderLoopFailed', value => {
      enter.disabled = true; exit.disabled = true
      fail(`引擎终止：${value.message}；请释放并重建`)
    }),
    engine.events.on('renderContextLost', value => {
      enter.disabled = true; exit.disabled = true
      fail(`上下文丢失：${value.message}；请释放并重建`)
    }),
  ]
  enter.addEventListener('click', start)
  exit.addEventListener('click', stop)
  enter.disabled = false
  exit.disabled = false
  let disposal: Promise<void> | undefined
  return {
    engine, // 加载业务模型；在其完成前可由业务禁用进入按钮。
    dispose() {
      return disposal ??= (async () => {
        closed = true
        enter.disabled = true; exit.disabled = true
        enter.removeEventListener('click', start)
        exit.removeEventListener('click', stop)
        offs.forEach(off => off())
        const errors: unknown[] = []
        try { await controller.dispose() } catch (error) { errors.push(error) }
        try { await engine.dispose() } catch (error) { errors.push(error) }
        if (errors.length) throw new AggregateError(errors, 'XR 清理失败')
      })()
    },
  }
}
// #endregion native-xr
