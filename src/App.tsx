import { useState, type FormEvent } from 'react'
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  ArrowDown,
  ArrowUp,
  Menu,
  X,
  ShieldCheck,
  Crosshair,
  Timer,
  Factory,
  Plus,
  Check,
  CheckCircle,
} from 'lucide-react'
import {
  brand,
  nav,
  hero,
  parts,
  proof,
  capabilities,
  industries,
  quality,
  faq,
  quote,
  email,
} from './content'

function Logo() {
  return (
    <a className="logo" href="#top">
      <svg width="43" height="37" viewBox="0 0 43 37" aria-hidden="true">
        <path
          fill="currentColor"
          d="M0 0H43L39 8H0ZM6 11H37.5L33.5 19H6ZM18 22H32L25 36H11Z"
        />
      </svg>
      {brand}
    </a>
  )
}
function Links() {
  return nav.map((name) => (
    <a key={name} href={'#' + name}>
      {name}
    </a>
  ))
}
function CTA() {
  return (
    <a className="btn" href="#quote">
      {hero.action}
      <ArrowUpRight size={19} />
    </a>
  )
}
function Header() {
  const [open, set] = useState(false)
  return (
    <header
      id="top"
      onKeyDown={(e) => {
        if (e.key === 'Escape') set(false)
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) set(false)
        }}
      >
        <Logo />
        <nav className={open ? 'open' : ''}>
          <Links />
        </nav>
        <CTA />
        <button
          className="toggle"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
function Viewer() {
  const [index, set] = useState(0)
  const [name, material, size, id] = parts[index]
  return (
    <figure className={'part-' + index} aria-label="Example parts">
      <div className="stage">
        <img
          key={index}
          src={'/part' + index + '.webp'}
          width="1250"
          height="1250"
          alt={material + ' ' + name}
        />
        <span className="leader material">{material}</span>
        <span className="leader diameter">{size}</span>
      </div>
      <figcaption>
        <span aria-live="polite">
          <b>{id}</b> {name}
        </span>
        <button
          aria-label="Previous part"
          onClick={() => set((index + parts.length - 1) % parts.length)}
        >
          <ArrowLeft />
        </button>
        <button
          aria-label="Next part"
          onClick={() => set((index + 1) % parts.length)}
        >
          <ArrowRight />
        </button>
      </figcaption>
    </figure>
  )
}
function Hero() {
  return (
    <>
      <section className="hero">
        <div className="wrap split">
          <div className="intro">
            <small>{hero.label}</small>
            <h1>
              {hero.title[0]}
              <br />
              {hero.title[1]}
              <em>.</em>
            </h1>
            <p>{hero.body}</p>
            <div className="actions">
              <CTA />
              <a className="btn outline" href="#Capabilities">
                {hero.secondary}
                <ArrowDown size={18} />
              </a>
            </div>
          </div>
          <Viewer />
        </div>
      </section>
      <div className="strip">
        <div className="wrap proof">
          {proof.map(([title, desc], i) => {
            const Icon = [ShieldCheck, Crosshair, Timer, Factory][i]
            return (
              <div key={title}>
                <Icon />
                <div>
                  <strong>{title}</strong>
                  {desc}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
function Services() {
  return (
    <section className="wrap pad" id="Capabilities">
      <small>Capabilities</small>
      <h2>What we do</h2>
      <div className="cards">
        {capabilities.map(([title, body, dim, metal], i) => (
          <article id={'service-' + i} key={title}>
            <div className="art">
              <img
                src={'/part' + [0, 2, 1][i] + '.webp'}
                loading="lazy"
                alt=""
              />
            </div>
            <h3>{title}</h3>
            <p>{body}</p>
            <strong>{dim}</strong>
            <p>{metal}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
function Expertise() {
  return (
    <>
      <section className="dark" id="Industries">
        <div className="wrap pad split">
          <div>
            <small>Industries</small>
            <h2>Parts in use</h2>
          </div>
          <div>
            {industries.map(([title, body]) => (
              <div className="use" key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap pad split" id="Quality">
        <div>
          <small>Quality assurance</small>
          <h2>{quality.title}</h2>
          <p>{quality.body}</p>
        </div>
        <div className="checks">
          {quality.items.map((item) => (
            <div key={item}>
              <Check />
              {item}
            </div>
          ))}
          <a href={'mailto:' + email + '?subject=ISO%20certificate'}>
            Request ISO certificate <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
      <section className="wrap pad split" id="FAQ">
        <div>
          <small>FAQ</small>
          <h2>Common questions</h2>
        </div>
        <div>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
function RFQ() {
  const [request, set] = useState('')
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    // POST data to the estimating service here. Show confirmation only after a successful response.
    set(Array.from(data, ([key, value]) => key + ': ' + value).join('\n'))
  }
  return (
    <section id="quote">
      <div className="wrap pad split">
        <div>
          <small>Project inquiry</small>
          <h2>{hero.action}</h2>
          <p>{quote.intro}</p>
          <p className="demo">{quote.demo}</p>
        </div>
        {request ? (
          <div
            role="status"
            tabIndex={-1}
            ref={(node) => {
              node?.focus()
            }}
          >
            <CheckCircle />
            <h3>{quote.success}</h3>
            <p>{quote.note}</p>
            <a
              href={
                'mailto:' +
                email +
                '?subject=RFQ&body=' +
                encodeURIComponent(request)
              }
            >
              Open email draft
            </a>
            <button onClick={() => set('')}>New request</button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <label>
              Full name
              <input
                name="Name"
                required
                pattern=".*\S.*"
                autoComplete="name"
              />
            </label>
            <label>
              Work email
              <input name="Email" type="email" required autoComplete="email" />
            </label>
            <label>
              Process
              <select name="Process">
                {capabilities.map(([title]) => (
                  <option key={title}>{title}</option>
                ))}
                <option>Not sure yet</option>
              </select>
            </label>
            <label>
              Quantity
              <input name="Quantity" type="number" required min="1" />
            </label>
            <label>
              Project details
              <textarea
                name="Details"
                required
                maxLength={700}
                placeholder={quote.hint}
                onChange={(e) =>
                  e.target.setCustomValidity(
                    e.target.value.trim() ? '' : 'Describe your part.',
                  )
                }
              />
            </label>
            <button className="btn">
              Prepare request <ArrowUpRight />
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
function Footer() {
  return (
    <footer className="dark">
      <div className="wrap">
        <div className="columns">
          <Logo />
          <div>
            <strong>Explore</strong>
            <Links />
          </div>
          <div>
            <strong>Machining</strong>
            {capabilities.map(([name], i) => (
              <a key={name} href={'#service-' + i}>
                {name}
              </a>
            ))}
          </div>
          <div>
            <strong>Contact</strong>Dayton, Ohio, USA
            <a href={'mailto:' + email}>{email}</a>
            <a href="#quote">{hero.action} ↗</a>
          </div>
        </div>
        <div className="bottom">
          © {new Date().getFullYear()} {brand} Manufacturing
          <a href="#top">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Expertise />
        <RFQ />
      </main>
      <Footer />
    </>
  )
}
