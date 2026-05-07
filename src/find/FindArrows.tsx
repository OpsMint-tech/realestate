import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const BASE = '/find-assets'

export function FindArrows() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      tl.fromTo(
        el.querySelectorAll('.find-arrows__arrow:not(:first-child)'),
        { x: '-10%', scale: 0.8, opacity: 0.1 },
        { x: '0%', scale: 1, opacity: 1, stagger: 0.2 },
      )

      ScrollTrigger.create({
        trigger: el,
        animation: tl,
        start: 'top bottom',
        end: 'center center',
        scrub: 3,
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="find-arrows fd-section fd-section-muted">
      <div className="fd-wrap">
        <h2 className="find-arrows__title fd-serif">
          This isn’t just <span className="fd-em">about real estate.</span>
        </h2>
        <div className="find-arrows__row">
          <div className="find-arrows__arrow">
            <img src={`${BASE}/1.e7a1ff18.jpg`} alt="" width={346} height={440} decoding="async" />
          </div>
          <div className="find-arrows__arrow">
            <img src={`${BASE}/2.58bf2fb8.jpg`} alt="" width={346} height={440} decoding="async" />
          </div>
          <div className="find-arrows__arrow">
            <img src={`${BASE}/1.e7a1ff18.jpg`} alt="" width={346} height={440} decoding="async" />
          </div>
        </div>
      </div>
    </section>
  )
}
