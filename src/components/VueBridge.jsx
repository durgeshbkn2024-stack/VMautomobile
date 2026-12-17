import { useEffect, useRef } from 'react'
import { createApp, reactive } from 'vue'

/**
 * Mounts a Vue 3 Single File Component inside a React component tree
 * and keeps its props reactively synchronized without remounting.
 */
export default function VueBridge({ component, props = {}, listeners = {}, className = '' }) {
  const containerRef = useRef(null)
  const reactiveStateRef = useRef(null)
  const listenersRef = useRef(listeners)
  listenersRef.current = listeners

  useEffect(() => {
    const el = containerRef.current
    if (!el || !component) return

    const reactiveProps = reactive({ ...props })
    reactiveStateRef.current = reactiveProps

    const app = createApp(component, {
      ...reactiveProps,
      onBookPackage: (payload) => listenersRef.current?.onBookPackage?.(payload),
      onClose: () => listenersRef.current?.onClose?.(),
      onBookingConfirmed: (booking) => listenersRef.current?.onBookingConfirmed?.(booking)
    })

    // Expose reactiveProps via provide so Vue components read live updates cleanly
    app.provide('bridgeProps', reactiveProps)
    app.mount(el)

    return () => {
      app.unmount()
      reactiveStateRef.current = null
    }
  }, [component])

  useEffect(() => {
    if (!reactiveStateRef.current) return
    Object.keys(props).forEach((key) => {
      reactiveStateRef.current[key] = props[key]
    })
  }, [props])

  return <div ref={containerRef} className={className} />
}
