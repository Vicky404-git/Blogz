import { Link, useLocation } from 'react-router-dom'

const panelClass = 'border border-dashed border-term-border bg-term-card/30 p-4 rounded-sm'

export function IdentityPanel() {
  return (
    <section className={panelClass} aria-labelledby="identity-heading">
      <p className="text-sm text-term-dim">vicky@debian:~$ whoami</p>
      <h2
        id="identity-heading"
        className="mt-1 text-[1.7rem] leading-tight text-term-accent font-normal"
        style={{ textShadow: 'var(--accent-glow)' }}
      >
        <span className="text-term-accent">{'>'}_</span> Vikas Dhruw
      </h2>
      <p className="mt-3 leading-relaxed">
        Building things, breaking things, writing about both.
      </p>
      <p className="mt-4 border-t border-dashed border-term-border pt-3 text-sm text-term-dim">
        <span className="text-term-accent">vicky@debian:~$</span> status
        <span className="mt-1 flex items-center gap-2 text-term-text">
          <span className="inline-block h-2 w-2 bg-term-accent" aria-hidden="true" />
          ready
        </span>
      </p>
    </section>
  )
}

export function NavigationPanel({ categories, selectedCategory, onSelectCategory }) {
  const location = useLocation()
  const onHome = location.pathname === '/'

  return (
    <section className={panelClass} aria-labelledby="navigation-heading">
      <p className="text-sm text-term-dim">vicky@debian:~$ ls ~/posts</p>
      <h2 id="navigation-heading" className="sr-only">
        Blog navigation
      </h2>
      <nav aria-label="Blog categories" className="mt-2">
        <Link
          to="/"
          onClick={() => onSelectCategory(null)}
          aria-current={onHome && !selectedCategory ? 'page' : undefined}
          className={`flex min-h-[40px] items-center py-1.5 transition-colors hover:text-term-bright ${
            onHome && !selectedCategory ? 'text-term-bright' : 'text-term-accent'
          }`}
        >
          {'>> '}~/posts <span className="ml-1 text-sm text-term-dim">(all)</span>
        </Link>
        {categories.map((category) => {
          const active = selectedCategory === category
          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              aria-pressed={active}
              className={`flex min-h-[40px] w-full items-center py-1.5 text-left transition-colors hover:text-term-bright ${
                active ? 'text-term-bright' : 'text-term-accent'
              }`}
            >
              {'>> '}~/posts/{category}
            </button>
          )
        })}
        {categories.length === 0 && (
          <p className="py-1.5 text-sm text-term-dim">[ no categories ]</p>
        )}
      </nav>
    </section>
  )
}

function ExternalLink({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-[40px] items-center justify-between gap-3 py-1.5 text-term-accent transition-colors hover:text-term-bright"
    >
      <span>{label}</span>
      <span className="text-sm text-term-dim transition-colors group-hover:text-term-accent" aria-hidden="true">
        ↗
      </span>
    </a>
  )
}

export function LinksPanel() {
  return (
    <section className={panelClass} aria-labelledby="links-heading">
      <p className="text-sm text-term-dim">vicky@debian:~$ cd ~/links</p>
      <h2 id="links-heading" className="sr-only">
        External links
      </h2>
      <nav aria-label="External links" className="mt-1 divide-y divide-dashed divide-term-border">
        <ExternalLink href="https://vicky404-git.github.io/" label="portfolio/" />
        <ExternalLink href="https://github.com/Vicky404-git/" label="github/" />
        <ExternalLink href="https://x.com/vicky_d404" label="x/" />
      </nav>
    </section>
  )
}

export default function LeftSidebar(props) {
  return (
    <div className="space-y-5">
      <IdentityPanel />
      <NavigationPanel {...props} />
      <LinksPanel />
    </div>
  )
}
