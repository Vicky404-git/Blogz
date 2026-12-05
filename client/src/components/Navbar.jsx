import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar({ selectedCategory, onSelectCategory, categories }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const onHome = location.pathname === '/'

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!menuOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const selectCategory = (category) => {
    onSelectCategory(category)
    setMenuOpen(false)
  }

  return (
    <header
      className="w-full border-b border-term-border sticky top-0 z-50"
      style={{ backgroundColor: 'rgba(10, 10, 10, 0.96)', backdropFilter: 'blur(4px)' }}
    >
      <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-3">
          <Link to="/" className="flex min-w-0 items-center gap-2">
            <span className="text-term-accent shrink-0">{'>'}_</span>
            <span
              className="truncate text-[1.4rem] leading-none text-term-accent sm:text-[1.9rem]"
              style={{ textShadow: 'var(--accent-glow)' }}
            >
              A Museum of Almosts
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            className="shrink-0 text-term-accent bg-term-card border border-term-border px-3 py-2 cursor-pointer transition-all hover:border-term-accent hover:shadow-term-glow font-[inherit] text-base whitespace-nowrap lg:hidden"
            style={{ fontFamily: "'VT323', monospace" }}
          >
            {menuOpen ? '$ tree' : '$ ls'}
          </button>
        </div>

        <nav
          id="mobile-navigation"
          aria-label="Blog categories"
          className={`${menuOpen ? 'flex' : 'hidden'} lg:hidden flex-col w-full gap-1 pt-3 mt-3 border-t border-dashed border-term-border`}
          style={{ animation: 'terminalFade 0.2s ease' }}
        >
          <button
            type="button"
            onClick={() => selectCategory(null)}
            className={`text-left min-h-[44px] py-2 cursor-pointer transition-all hover:shadow-term-glow font-[inherit] bg-transparent border-none ${onHome && !selectedCategory ? 'text-term-bright' : 'text-term-accent'}`}
          >
            {'>> '}~/posts (all)
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => selectCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`text-left min-h-[44px] py-2 cursor-pointer transition-all hover:shadow-term-glow font-[inherit] bg-transparent border-none ${selectedCategory === category ? 'text-term-bright' : 'text-term-accent'}`}
            >
              {'>> '}~/posts/{category}
            </button>
          ))}
          {categories.length === 0 && (
            <span className="py-2 text-term-dim">[ no categories ]</span>
          )}
        </nav>
      </div>
    </header>
  )
}
