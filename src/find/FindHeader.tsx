import { useEffect, useState } from 'react'

const NAV: { label: string; chevron?: boolean }[] = [
  { label: 'Search' },
  { label: 'Agents' },
  { label: 'Join' },
  { label: 'Paperwork', chevron: true },
  { label: 'Resources', chevron: true },
  { label: 'About', chevron: true },
]

export function FindHeader() {
  const [menu, setMenu] = useState(false)
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menu])

  useEffect(() => {
    const hero = document.querySelector('.fd-hero')
    if (!hero) return

    const onScroll = () => {
      const r = hero.getBoundingClientRect()
      setPastHero(r.bottom < 72)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fd-head${pastHero ? ' fd-head--solid' : ''}`}>
      <div className="fd-head__bar">
        <a className="fd-head__brand" href="https://findrealestate.com/">
          FIND
        </a>
        <nav className="fd-head__nav desktop-only-nav" aria-label="Primary">
          {NAV.map(({ label, chevron }) => (
            <a key={label} href="https://findrealestate.com/">
              {label}
              {chevron ? (
                <span className="fd-head__chev" aria-hidden>
                  ▾
                </span>
              ) : null}
            </a>
          ))}
        </nav>
        <div className="fd-head__aside">
          <a className="fd-head__sign desktop-only-nav" href="https://findrealestate.com/">
            Sign In
          </a>
          <button type="button" className="fd-head__burger mobile-only-nav" aria-expanded={menu} onClick={() => setMenu((x) => !x)}>
            <span /> <span /> <span />
          </button>
        </div>
      </div>
      {menu && (
        <div className="fd-head__draw mobile-only-nav">
          {NAV.map(({ label, chevron }) => (
            <a key={label} href="https://findrealestate.com/" onClick={() => setMenu(false)}>
              {label}
              {chevron ? ' ▾' : ''}
            </a>
          ))}
          <a className="fd-btn fd-btn-dark" href="https://findrealestate.com/">
            Sign In
          </a>
        </div>
      )}
    </header>
  )
}
