import { useEffect, useState } from 'react'

const NAV = ['Search', 'Agents', 'Join', 'Paperwork', 'Resources', 'About']

export function FindHeader() {
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menu])

  return (
    <header className="fd-head">
      <div className="fd-head__bar">
        <a className="fd-head__brand" href="https://findrealestate.com/">
          FIND
        </a>
        <nav className="fd-head__nav desktop-only-nav" aria-label="Primary">
          {NAV.map((l) => (
            <a key={l} href="https://findrealestate.com/">
              {l}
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
          {NAV.map((l) => (
            <a key={l} href="https://findrealestate.com/" onClick={() => setMenu(false)}>
              {l}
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
