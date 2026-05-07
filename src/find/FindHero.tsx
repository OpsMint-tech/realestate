import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FindOutlineLogo } from './FindOutlineLogo'
import './findHero.css'

gsap.registerPlugin(ScrollTrigger)

const BASE = '/find-assets'

export function FindHero() {
  const root = useRef<HTMLElement>(null)
  const backImg = useRef<HTMLDivElement>(null)
  const houseOuter = useRef<HTMLDivElement>(null)
  const houseMasked = useRef<HTMLDivElement>(null)
  const cloudLeft = useRef<HTMLDivElement>(null)
  const cloudRight = useRef<HTMLDivElement>(null)
  const composite = useRef<HTMLDivElement>(null)
  const logo = useRef<HTMLDivElement>(null)
  const smoke = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const titleInners = useRef<(HTMLSpanElement | null)[]>([])
  const textWrap = useRef<HTMLParagraphElement>(null)
  const actions = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el || !logo.current) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(el, { autoAlpha: 1 })
      if (composite.current) gsap.set(composite.current, { opacity: 1 })
      if (logo.current) gsap.set(logo.current, { opacity: 0 })
      return
    }

    const paths = logo.current.querySelectorAll<SVGPathElement>('path')
    paths.forEach((p) => {
      const len = p.getTotalLength()
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
    })

    const houseEls = [houseOuter.current, houseMasked.current].filter(Boolean) as HTMLDivElement[]
    const houseImgs = houseEls.map((n) => n.querySelector('img')).filter(Boolean) as HTMLImageElement[]

    const splits = titleInners.current.filter(Boolean) as HTMLSpanElement[]

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ paused: true })
      intro.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 0)
      intro.from(
        splits,
        { opacity: 0, yPercent: 105, duration: 2, stagger: 0.1, ease: 'expo.out' },
        0,
      )
      intro.from([textWrap.current, actions.current], { autoAlpha: 0, y: 40, duration: 1, stagger: 0.12 }, 0.4)
      intro.from(backImg.current, { scale: 1.1, duration: 5, ease: 'expo.out' }, 0)
      intro.from(cloudLeft.current, { yPercent: 50, duration: 3, ease: 'expo.out' }, 0)
      intro.from(cloudRight.current, { yPercent: 100, duration: 4, ease: 'expo.out' }, 0.1)
      intro.from(houseImgs, { opacity: 0, duration: 0.6 }, 0.2)
      intro.from(houseImgs, { yPercent: 10, duration: 3, ease: 'expo.out' }, 0.2)

      const nx = { duration: 1, ease: 'none' as const }

      const scrollTl = gsap.timeline({ paused: true })
      // Sky drifts down slightly so the building reads as moving up through the frame.
      scrollTl.to(backImg.current, { yPercent: 10, scale: 1.05, ...nx }, 0)
      // Building rises & scales with scroll (sticky hero parallax).
      scrollTl.to(houseEls, { yPercent: -52, scale: 1.34, ...nx }, 0)
      // Fog starts at translateY(70%) in CSS and eases up with the building.
      scrollTl.to(smoke.current, { y: '0%', ...nx }, 0)
      scrollTl.to(cloudLeft.current, { xPercent: -15, ...nx }, 0)
      scrollTl.to(cloudRight.current, { xPercent: 15, ...nx }, 0)
      scrollTl.to(content.current, { yPercent: 18, scale: 0.9, ...nx }, 0)
      scrollTl.to(content.current, { autoAlpha: 0, ease: 'none', duration: 0.2 }, 0)
      scrollTl.to(logo.current, { opacity: 1, duration: 0.01 }, 0.1)
      scrollTl.to(paths, { strokeDashoffset: 0, duration: 0.3 }, 0.1)
      scrollTl.to(logo.current, { opacity: 0, duration: 0.2 }, 0.28)
      scrollTl.to(composite.current, { opacity: 1, duration: 0.1 }, 0.3)
      scrollTl.to(houseOuter.current, { autoAlpha: 0, duration: 0.1 }, 0.3)

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.1,
        animation: scrollTl,
      })

      const onImg = () => {
        ScrollTrigger.refresh()
      }
      el.querySelectorAll('img').forEach((img) => {
        const h = img as HTMLImageElement
        if (h.complete) return
        h.addEventListener('load', onImg, { once: true })
      })

      requestAnimationFrame(() => {
        setTimeout(() => {
          intro.play(0)
          st.refresh()
        }, 200)
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section className="fd-hero" ref={root} aria-label="Hero">
      <div className="fd-hero__top">
        <div className="fd-hero__bg">
          <div className="fd-hero__back" ref={backImg}>
            <img src={`${BASE}/back.f53e9773.jpg`} alt="" draggable={false} decoding="async" />
          </div>

          <div className="fd-hero__house" ref={houseOuter}>
            <img src={`${BASE}/house.8ed9b3db.png`} alt="" loading="eager" fetchPriority="high" decoding="async" />
          </div>

          <div className="fd-hero__composite" ref={composite}>
            <div className="fd-hero__house" ref={houseMasked}>
              <img src={`${BASE}/house.8ed9b3db.png`} alt="" loading="eager" fetchPriority="high" decoding="async" />
            </div>
          </div>

          <div className="fd-hero__clouds" aria-hidden>
            <div className="fd-hero__cloud" ref={cloudLeft}>
              <img src={`${BASE}/cloud.c8800fa9.png`} alt="" decoding="async" />
            </div>
            <div className="fd-hero__cloud" ref={cloudRight}>
              <img src={`${BASE}/cloud.c8800fa9.png`} alt="" decoding="async" />
            </div>
          </div>

          <div className="fd-hero__logo" ref={logo}>
            <FindOutlineLogo />
          </div>

          <div className="fd-hero__overlap" aria-hidden />

          <div className="fd-hero__smoke-wrap" ref={smoke}>
            <img src={`${BASE}/smoke.9f683cb4.png`} alt="" loading="eager" fetchPriority="high" decoding="async" />
          </div>

          <div className="fd-hero__shade" />
        </div>

        <div className="fd-hero__content" ref={content}>
          <div className="fd-hero__title">
            <h1 id="hero-heading">
              {['Find', 'What', 'Moves', 'You'].map((word, wi) => (
                <span key={word}>
                  {wi ? ' ' : ''}
                  <span className="fd-split">
                    <span
                      className="fd-split-inner"
                      ref={(n) => {
                        titleInners.current[wi] = n
                      }}
                    >
                      {word}
                    </span>
                  </span>
                </span>
              ))}
            </h1>
          </div>
          <p className="fd-hero__text" ref={textWrap}>
            Expert agents. Real guidance.{' '}
            <span className="em">A clear path to find what’s next.</span>
          </p>
          <div className="fd-hero__actions" ref={actions}>
            <button type="button" className="fd-hero__cta">
              Find Properties
              <span className="fd-hero__cta-arrow" aria-hidden>
                →
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="fd-hero__bottom">
        <div className="fd-hero__bottom-overlap">
          <div className="fd-hero__bottom-smoke">
            <img src={`${BASE}/smoke.9f683cb4.png`} alt="" decoding="async" fetchPriority="low" />
          </div>
          <div className="fd-hero__shade" />
        </div>
      </div>
    </section>
  )
}
