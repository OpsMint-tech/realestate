import './findSite.css'
import { FindArrows } from './FindArrows'
import { FindHeader } from './FindHeader'
import { FindHero } from './FindHero'

const BUY = '/find-assets/buy.fed72bc8.jpg'
const RENT = '/find-assets/rent.6736c732.jpg'
const SELL = '/find-assets/sell.90b8e66b.jpg'

const testimonials = [
  {
    quote: `"Michael was a great realtor. Such a hard worker, dedicated to helping us find the perfect neighborhood, price point and home."`,
    name: 'Bernadette Hogan',
  },
  {
    quote: `"Shirin was truly a blessing to work with. She helped us find our perfect condo in a great area."`,
    name: 'Tyleen',
  },
  {
    quote: `"Working with Mathew was an absolute pleasure, and I highly recommend him to any serious homebuyer."`,
    name: 'Johanna Nieto',
  },
]

const posts = [
  {
    date: '2026-04-13',
    title: 'Q1 2026 NYC Market Report',
    teaser: 'Q1 2026 saw strong rental demand, active sales, and shifting pricing across NYC.',
    href: 'https://findrealestate.com/blog/Q1-2026-NYC-Market-Report',
  },
  {
    date: '2026-04-01',
    title: 'Philly Real Estate: A Winter Chill or a Spring Opportunity?',
    teaser: 'Record-low listings and steady price growth in the Philadelphia Metro.',
    href: 'https://findrealestate.com/blog/blog-post-1',
  },
  {
    date: '2026-03-09',
    title: 'What $1M Buys in Different NYC Neighborhoods',
    teaser: 'A snapshot of listings across Manhattan at this price point.',
    href: 'https://findrealestate.com/blog/What-1M-Buys-in-Different-NYC-Neighborhoods',
  },
]

export function FindPage() {
  return (
    <>
      <FindHeader />
      <main>
        <FindHero />

        <section className="fd-section">
          <div className="fd-wrap">
            <h2 className="fd-lead fd-serif">
              Why <span style={{ letterSpacing: '0.06em', fontVariant: 'small-caps' }}>FIND</span>
            </h2>
            <div className="fd-why-grid">
              <p className="fd-why-body">
                Your life’s changing. Don’t just find a place — find what’s next. We help you move forward with clarity,
                confidence, and the right agent by your side.
              </p>
              <div>
                <p className="fd-why-quote">This isn’t just about real estate.</p>
                <p className="fd-why-body" style={{ marginTop: '1.25rem' }}>
                  It’s about identity. Progress. Getting unstuck. You’re not just looking for a place. You’re looking for
                  alignment. That’s what we help you find.
                </p>
              </div>
            </div>
          </div>
        </section>

        <FindArrows />

        <section className="fd-section fd-rewired">
          <div className="fd-wrap">
            <p className="fd-steps-head">Real Estate,</p>
            <h2 className="fd-rewired__line2">Rewired.</h2>
            <p className="fd-steps-head" style={{ marginTop: '2.5rem' }}>
              Steps:
            </p>
            <ul style={{ padding: 0, margin: 0, listStyle: 'none' }}>
              <li className="fd-steps-li fd-serif">
                <strong>Talk to a Real Human.</strong> We match you with an expert who actually listens.
              </li>
              <li className="fd-steps-li fd-serif">
                <strong>Get Clarity.</strong> We define what you really need, not just what’s available.
              </li>
              <li className="fd-steps-li fd-serif">
                <strong>Move Forward.</strong> We find what fits — and make it happen.
              </li>
            </ul>
            <div style={{ marginTop: '2rem' }}>
              <a className="fd-btn fd-btn-dark" href="https://findrealestate.com/">
                Start Your Search
              </a>
            </div>
          </div>
        </section>

        <section className="fd-agents">
          <div className="fd-wrap">
            <p style={{ fontSize: '0.7rem', letterSpacing: '0.28em', textTransform: 'uppercase', opacity: 0.55 }}>For Agents</p>
            <h2>Don’t Rent Your Career. Own It.</h2>
            <p>
              At FIND, our agents don’t just work for the brand—they own a part of it. We give top performers real equity,
              so they’re invested in more than just your transaction—they're invested in your outcome.
            </p>
            <p style={{ marginBottom: '1.75rem' }}>
              You’re not just here to close deals — you’re building a career, a life, a legacy.
            </p>
            <a className="fd-btn fd-btn-ghost-dark" href="https://findrealestate.com/">
              Join The Movement
            </a>
          </div>
        </section>

        <section className="fd-section">
          <div className="fd-wrap">
            <h2 className="fd-lead fd-serif">Don&apos;t Take Our Word For It.</h2>
            <div className="fd-quote-row fd-testimonials">
              {testimonials.map((t) => (
                <article key={t.name} className="fd-quote-card">
                  <p className="fd-quote-q">{t.quote}</p>
                  <p style={{ marginTop: '1rem', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                    {t.name}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fd-section fd-section-muted">
          <div className="fd-wrap">
            <p className="fd-svc-caption">Services</p>
            <h2 className="fd-svc-title">How FIND can help you</h2>
            <div className="fd-svc-items">
              <button type="button" className="fd-svc-card">
                <img src={BUY} alt="" loading="lazy" />
                <h3>
                  Buy smarter with expert agents backed by mortgage, legal, and appraisal pros—dialed in to get you the
                  best deal, fast.
                </h3>
              </button>
              <button type="button" className="fd-svc-card">
                <img src={SELL} alt="" loading="lazy" />
                <h3>
                  Sell fast, sell high. Your listing gets pro staging, strategic pricing, constant open houses, and agents
                  who never stop working until the right buyer signs.
                </h3>
              </button>
              <button type="button" className="fd-svc-card">
                <img src={RENT} alt="" loading="lazy" />
                <h3>
                  Access hidden rentals before they hit the market through agents who know every landlord in town. With
                  decades of NYC experience, we unlock the best deals you won’t find online.
                </h3>
              </button>
            </div>
            <p style={{ marginTop: '2rem', maxWidth: '52ch' }}>
              Our certified agents guide you through every stage of real estate with expert knowledge and reliable support.
            </p>
            <div style={{ marginTop: '1.25rem' }}>
              <a className="fd-btn fd-btn-dark" href="https://findrealestate.com/">
                Get Started with FIND
              </a>
            </div>
          </div>
        </section>

        <section className="fd-section">
          <div className="fd-wrap">
            <p className="fd-svc-caption">Support</p>
            <h2 className="fd-svc-title">
              Support <br /> beyond buying <br /> and selling
            </h2>
            <p className="fd-support-intro">
              The real estate market never stands still — and neither do we. Our experts offer continued support beyond the
              sale, helping you maximize your investment.
            </p>
            <div className="fd-sup-grid">
              <div className="fd-sup-card">
                <h3 className="fd-serif" style={{ marginTop: 0 }}>
                  Mortgage Services
                </h3>
                <p>Helping you secure your dream home with flexible mortgage options.</p>
              </div>
              <div className="fd-sup-card">
                <h3 className="fd-serif" style={{ marginTop: 0 }}>
                  Property Management
                </h3>
                <p>Let us handle the details so you can enjoy the rewards.</p>
              </div>
              <div className="fd-sup-card">
                <h3 className="fd-serif" style={{ marginTop: 0 }}>
                  Construction and Real Estate Development
                </h3>
                <p>Guiding you through the intricacies of building and developing properties with expert insight.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="fd-section fd-section-muted">
          <div className="fd-wrap">
            <p className="fd-svc-caption">Blog &amp; Resources</p>
            <h2 className="fd-lead fd-serif">
              Insights that <span className="fd-em">move markets.</span>
            </h2>
            <div className="fd-blog-grid">
              {posts.map((p) => (
                <a key={p.href} className="fd-blog-card" href={p.href} target="_blank" rel="noreferrer">
                  <div style={{ fontSize: '0.75rem', opacity: 0.5, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    {p.date}
                  </div>
                  <h3 className="fd-serif" style={{ margin: '0.75rem 0' }}>
                    {p.title}
                  </h3>
                  <p className="fd-why-body">{p.teaser}</p>
                </a>
              ))}
            </div>
            <div style={{ marginTop: '2rem' }}>
              <a className="fd-btn fd-btn-dark" href="https://findrealestate.com/blog" target="_blank" rel="noreferrer">
                Visit Our Blog
              </a>
            </div>
          </div>
        </section>

        <section className="fd-outro">
          <div className="fd-wrap">
            <h2 className="fd-serif">Find you. We’ll help you get there.</h2>
            <a className="fd-btn fd-btn-dark" href="https://findrealestate.com/">
              Let&apos;s Get Started
            </a>
          </div>
        </section>

        <footer className="fd-foot">
          <div className="fd-wrap fd-foot-grid">
            <div>
              <div style={{ fontWeight: 700, letterSpacing: '0.32em', marginBottom: '0.5rem', color: '#fff' }}>FIND</div>
              <div style={{ opacity: 0.55 }}>FIND Real Estate</div>
              <div style={{ fontSize: '0.8rem', opacity: 0.5, marginTop: '1rem' }}>Copyright © 2026</div>
            </div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: '0.75rem' }}>Subscribe to our Newsletter!</div>
              <form
                className="fd-foot-form"
                onSubmit={(e) => {
                  e.preventDefault()
                }}
              >
                <input className="fd-foot-input" type="email" required placeholder="you@example.com" />
                <button type="submit" className="fd-btn fd-btn-dark">
                  Subscribe
                </button>
              </form>
            </div>
            <address style={{ fontStyle: 'normal' }}>
              <div style={{ fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.45 }}>
                Head Office
              </div>
              <a href="https://maps.google.com/?q=5+West+37th+Street+New+York+NY">
                5 West 37th Street, 12th Floor
                <br />
                New York, NY 10018
              </a>
              <div style={{ marginTop: '1rem', fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.45 }}>
                Email Us
              </div>
              <a href="mailto:hello@findrealestate.com">hello@findrealestate.com</a>
              <div style={{ marginTop: '1rem', fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.45 }}>
                Call Us
              </div>
              <a href="tel:+12129949965">+1 212 994 9965</a>
            </address>
          </div>
          <div className="fd-wrap" style={{ marginTop: '2.5rem', fontSize: '0.85rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            {['Search', 'Agents', 'Join', 'About Us', 'Agent Portal'].map((l) => (
              <a key={l} href="https://findrealestate.com/">
                {l}
              </a>
            ))}
          </div>
          <div className="fd-wrap" style={{ marginTop: '1rem', fontSize: '0.85rem', opacity: 0.75, display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            {['Facebook', 'Instagram', 'Youtube', 'Linkedin'].map((l) => (
              <a key={l} href="https://findrealestate.com/">
                {l}
              </a>
            ))}
          </div>
          <div className="fd-wrap" style={{ marginTop: '1.5rem', fontSize: '0.75rem', opacity: 0.45, display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {['Terms', 'Privacy policy', 'Fair Housing Notice', 'Operating Procedure', 'Press'].map((l) => (
              <a key={l} href="https://findrealestate.com/">
                {l}
              </a>
            ))}
          </div>
          <div className="fd-wrap" style={{ marginTop: '1rem', fontSize: '0.75rem', opacity: 0.45 }}>
            Housing Choice Vouchers Welcome · Se Aceptan Vales de Elección de Vivienda
          </div>
        </footer>
      </main>
    </>
  )
}
