import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { filterPostsByCategory } from '../lib/posts'

export default function Home({
  selectedCategory,
  posts,
  postsLoading,
  postsError,
  onRetry,
}) {
  const visiblePosts = useMemo(
    () => filterPostsByCategory(posts, selectedCategory),
    [posts, selectedCategory],
  )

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

      <h2 className="text-2xl text-term-accent font-normal mb-6 border-b border-dashed border-term-border inline-block pb-1">
        {selectedCategory ? `~/posts/${selectedCategory}` : '~/posts'}
      </h2>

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
        <p className="text-term-dim">No posts yet.</p>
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
