// #region react-viewer
import { StrictMode, useEffect, useRef, useState } from 'react'
import type { CerebroEngine } from '@cerebro3d/core'

export function ReactViewer({ modelURL }: { modelURL: string }) {
  const container = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState('等待初始化')
  useEffect(() => {
    if (!container.current) return
    // 每次 effect 创建独立宿主，旧实例异步释放时不占用新实例的 DOM。
    const host = document.createElement('div')
    host.style.cssText = 'width:100%;height:320px'
    container.current.append(host)
    let cancelled = false
    let engine: CerebroEngine | undefined
    let observer: ResizeObserver | undefined
    const offs: Array<() => void> = []
    let disposal: Promise<void> | undefined
    const dispose = () => disposal ??= (async () => {
      observer?.disconnect()
      offs.splice(0).forEach(off => off())
      await engine?.dispose()
    })()
    const report = (error: unknown) => {
      if (!cancelled) setStatus(`运行失败：${error instanceof Error ? error.message : String(error)}`)
    }
    const initialization = (async () => {
      const { CerebroEngine } = await import('@cerebro3d/core')
      if (cancelled) return
      setStatus('加载中')
      engine = await CerebroEngine.create(host, { renderer: { backend: 'webgl' } })
      if (cancelled) return
      const terminal = (message: string) => {
        if (!cancelled) setStatus(`${message}，请重新挂载查看器。`)
        void dispose().catch(report)
      }
      offs.push(engine.events.on('renderContextLost', value => terminal(value.message)),
        engine.events.on('renderLoopFailed', value => terminal(value.message)))
      observer = new ResizeObserver(() => { if (engine?.state === 'running') engine.render.resize() })
      observer.observe(host)
      await engine.assets.loadModelFromURL(modelURL)
      if (!cancelled) setStatus('模型已就绪')
    })().catch(async error => {
      report(error)
      try { await dispose() } catch (cleanupError) { console.error('初始化回滚失败', cleanupError) }
    })
    return () => {
      cancelled = true
      host.remove()
      // cleanup 不能返回 Promise；让创建/加载收尾后再释放，接住所有拒绝。
      void initialization.then(dispose).catch(error => console.error('React 查看器释放失败', error))
    }
  }, [modelURL])
  return <section data-react-viewer="true"><p role="status">{status}</p><div ref={container} /></section>
}
// #endregion react-viewer

export function ReactStrictModeLab({ modelURL }: { modelURL: string }) {
  const [generation, setGeneration] = useState(0)
  const [visible, setVisible] = useState(true)
  return <StrictMode>
    <button onClick={() => setGeneration(value => value + 1)}>重新挂载 React 查看器</button>{' '}
    <button onClick={() => setVisible(value => !value)}>{visible ? '卸载 React 查看器' : '挂载 React 查看器'}</button>
    {visible && <ReactViewer key={generation} modelURL={modelURL} />}
  </StrictMode>
}
