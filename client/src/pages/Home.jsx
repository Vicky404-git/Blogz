import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { filterPostsByCategory } from '../lib/posts'

export default function Home({
  selectedCategory,
  posts,
  postsLoading,
  postsError,
  onRetry,
}) {
  const [query, setQuery] = useState('')
  const searchInputRef = useRef(null)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '/' && document.activeElement !== searchInputRef.current) {
        e.preventDefault()
        searchInputRef.current?.focus()
      } else if (e.key === 'Escape' && document.activeElement === searchInputRef.current) {
        setQuery('')
        searchInputRef.current?.blur()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const visiblePosts = useMemo(() => {
    const byCategory = filterPostsByCategory(posts, selectedCategory)
    const q = query.trim().toLowerCase()
    if (!q) return byCategory

    return byCategory.filter((post) => {
      const haystack = `${post.title || ''} ${post.excerpt || ''} ${post.slug || ''}`.toLowerCase()
      return haystack.includes(q)
    })
  }, [posts, selectedCategory, query])

  return (
    <>
      <div className="terminal-box mb-10">
        <p className="text-term-dim mb-1">
          <span className="text-term-accent">vicky@debian:~$</span> cat intro.txt
        </p>
        <br />
        <h1 className="text-[2rem] text-term-accent font-normal mb-3 leading-tight" style={{ textShadow: 'var(--accent-glow)' }}>
          Gadies and Lentelmen,
          <span className="block">Welcome to My Museum of Almosts</span>
        </h1>

        <p>Some things became projects. Some became poems. Some became nothing.</p>
        <p className="text-term-dim mt-3">by Vikas Dhruw</p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-2xl text-term-accent font-normal border-b border-dashed border-term-border inline-block pb-1">
          {selectedCategory ? `~/posts/${selectedCategory}` : '~/posts'}
        </h2>

        <div className="flex items-center gap-2 border border-term-border bg-term-card px-3 py-1.5 text-sm focus-within:border-term-accent transition-colors">
          <span className="text-term-accent select-none">$ grep -i</span>
          <input
            ref={searchInputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="search... (press /)"
            className="bg-transparent text-term-text placeholder-term-dim focus:outline-none w-44 sm:w-56"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-term-dim hover:text-term-accent"
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {postsLoading && (
        <p className="text-term-dim">Loading posts...</p>
      )}

      {postsError && (
        <div className="text-term-dim">
          <p>Couldn't load posts.</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 border border-term-border bg-term-card px-3 py-2 text-term-accent transition-all hover:border-term-accent hover:shadow-term-glow"
          >
            $ retry
          </button>
        </div>
      )}

      {!postsLoading && !postsError && visiblePosts.length === 0 && (
        <p className="text-term-dim">
          {query ? `grep: no matches for "${query}"` : 'No posts yet.'}
        </p>
      )}

      {!postsLoading && !postsError && visiblePosts.length > 0 && (
        <div className="space-y-0">
          {visiblePosts.map((post) => (
            <Link
              key={post.slug}
              to={`/post/${post.slug}`}
              className="block py-5 border-b border-term-border group transition-all"
            >
              <h3 className="text-[1.4rem] text-term-accent font-normal group-hover:shadow-term-glow transition-all">
                {'>> '}{post.title}
              </h3>
              <time className="block text-sm text-term-dim mt-1">{post.date}</time>
              {post.excerpt && (
                <p className="mt-2 text-term-text leading-relaxed">{post.excerpt}</p>
              )}
              <span className="inline-block mt-2 text-sm text-term-dim group-hover:text-term-bright transition-colors">
                Read →
              </span>
            </Link>
          ))}
        </div>
      )}
    </>
  )
}
