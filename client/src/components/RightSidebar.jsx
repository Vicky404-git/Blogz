import { Link } from 'react-router-dom'

const panelClass = 'border border-dashed border-term-border bg-term-card/30 p-4 rounded-sm'

function EmptyState({ loading, error }) {
  return (
    <p className="text-sm text-term-dim">
      {loading ? 'loading...' : error ? '[ unavailable ]' : null}
    </p>
  )
}

export function AboutPanel({ posts, categories, postsLoading, postsError, idPrefix = '' }) {
  const headingId = `${idPrefix}about-heading`
  const postCount = postsLoading ? '...' : postsError ? '—' : posts.length
  const categoryCount = postsLoading ? '...' : postsError ? '—' : categories.length

  return (
    <section className={panelClass} aria-labelledby={headingId}>
      <p className="text-sm text-term-dim">vicky@debian:~$ cat about.txt</p>
      <h2 id={headingId} className="mt-1 text-xl text-term-accent font-normal border-b border-dashed border-term-border inline-block pb-1">
        About this place
      </h2>
      <p className="mt-3 leading-relaxed">
        Some things became projects. Some became poems. Some became nothing.
      </p>

      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-t border-dashed border-term-border pt-3 text-sm">
        <dt className="text-term-dim">posts</dt>
        <dd className="text-term-bright">{postCount}</dd>
        <dt className="text-term-dim">categories</dt>
        <dd className="text-term-bright">{categoryCount}</dd>
      </dl>

      <div className="mt-4">
        <p className="text-sm text-term-dim">available categories</p>
        {postsLoading || postsError ? (
          <EmptyState loading={postsLoading} error={postsError} />
        ) : categories.length > 0 ? (
          <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm">
            {categories.map((category) => (
              <li key={category} className="text-term-text">
                {category}/
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-1 text-sm text-term-dim">[ none ]</p>
        )}
      </div>

      <p className="mt-4 border-t border-dashed border-term-border pt-3 text-sm text-term-dim">
        find me at{' '}
        <a
          href="https://vicky404-git.github.io/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-term-accent hover:text-term-bright"
        >
          portfolio
        </a>{' '}
        or{' '}
        <a
          href="https://github.com/Vicky404-git/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-term-accent hover:text-term-bright"
        >
          github
        </a>
        <span aria-hidden="true"> ↗</span>
      </p>
    </section>
  )
}

export function RecentPostsPanel({ recentPosts, postsLoading, postsError, idPrefix = '' }) {
  const headingId = `${idPrefix}recent-heading`

  return (
    <section className={panelClass} aria-labelledby={headingId}>
      <p className="text-sm text-term-dim">vicky@debian:~$ ls -t ~/posts | head</p>
      <h2 id={headingId} className="mt-1 text-xl text-term-accent font-normal border-b border-dashed border-term-border inline-block pb-1">
        Recent posts
      </h2>

      {postsLoading || postsError ? (
        <div className="mt-3">
          <EmptyState loading={postsLoading} error={postsError} />
        </div>
      ) : recentPosts.length > 0 ? (
        <ul className="mt-3 divide-y divide-dashed divide-term-border">
          {recentPosts.map((post) => (
            <li key={post.slug}>
              <Link
                to={`/post/${post.slug}`}
                className="group block min-h-[40px] py-2 transition-colors"
              >
                <span className="block leading-snug text-term-text transition-colors group-hover:text-term-accent">
                  {post.title}
                </span>
                <span className="mt-0.5 block text-sm text-term-dim">{post.date}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-term-dim">[ no posts yet ]</p>
      )}
    </section>
  )
}

export default function RightSidebar(props) {
  return (
    <div className="space-y-5">
      <AboutPanel {...props} />
      <RecentPostsPanel {...props} />
    </div>
  )
}
