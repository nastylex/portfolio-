'use client'

import { useEffect, useRef } from 'react'
import { MousePointer2 } from 'lucide-react'

export function AgentCursors() {
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    const portfolio = stage?.closest<HTMLElement>('.agentic-portfolio')
    if (!stage || !portfolio) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const targets = Array.from(portfolio.querySelectorAll<HTMLElement>('[data-build]'))
    const cursors = Array.from(stage.querySelectorAll<HTMLElement>('.build-cursor'))
    let frame = 0

    const update = () => {
      frame = 0
      const viewportHeight = window.innerHeight
      const viewportWidth = window.innerWidth
      const candidates: { element: HTMLElement; progress: number; distance: number }[] = []

      targets.forEach((element) => {
        const rect = element.getBoundingClientRect()
        const progress = Math.max(0, Math.min(1, (viewportHeight * 0.9 - rect.top) / Math.min(viewportHeight * 0.48, Math.max(rect.height, 120))))
        element.style.setProperty('--build-progress', String(progress))
        if (rect.bottom > 0 && rect.top < viewportHeight && progress < 1) {
          candidates.push({ element, progress, distance: Math.abs(rect.top - viewportHeight * 0.55) })
        }
      })

      candidates.sort((a, b) => a.distance - b.distance)
      cursors.forEach((cursor, index) => {
        const target = candidates[index] ?? (index === 0 ? candidates[0] : undefined)
        if (!target) {
          cursor.style.opacity = '0'
          return
        }
        const rect = target.element.getBoundingClientRect()
        const x = Math.max(12, Math.min(viewportWidth - 76, rect.left + rect.width * target.progress))
        const y = Math.max(70, Math.min(viewportHeight - 50, rect.top + Math.min(rect.height * 0.2, 35)))
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`
        cursor.style.opacity = '1'
      })
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    const configure = () => {
      if (motion.matches) {
        portfolio.classList.remove('build-active')
        cursors.forEach((cursor) => { cursor.style.opacity = '0' })
      } else {
        portfolio.classList.add('build-active')
        schedule()
      }
    }

    configure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    motion.addEventListener('change', configure)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener('change', configure)
      if (frame) window.cancelAnimationFrame(frame)
      portfolio.classList.remove('build-active')
      targets.forEach((element) => element.style.removeProperty('--build-progress'))
    }
  }, [])

  return <div className="build-stage" ref={stageRef} aria-hidden="true">
    <div className="build-cursor build-cursor-ideas"><MousePointer2 fill="currentColor" /><span>ideas</span></div>
    <div className="build-cursor build-cursor-create"><MousePointer2 fill="currentColor" /><span>create</span></div>
    <div className="build-cursor build-cursor-learn"><MousePointer2 fill="currentColor" /><span>learn</span></div>
  </div>
}
