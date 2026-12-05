import Navbar from './Navbar'
import LeftSidebar from './LeftSidebar'
import RightSidebar, { AboutPanel, RecentPostsPanel } from './RightSidebar'

export default function Layout({
  selectedCategory,
  onSelectCategory,
  posts,
  categories,
  recentPosts,
  postsLoading,
  postsError,
  children,
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:border focus:border-term-accent focus:bg-term-bg focus:px-3 focus:py-2 focus:text-term-accent"
      >
        Skip to content
      </a>
      <Navbar
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
        categories={categories}
      />

      <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 py-8 flex-1">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,230px)_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,780px)_minmax(0,1fr)]">
          <aside className="hidden min-w-0 self-start lg:sticky lg:top-24 lg:block lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-1">
            <LeftSidebar
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={onSelectCategory}
            />
          </aside>

          <main id="main-content" tabIndex={-1} className="min-w-0 w-full focus:outline-none">
            <div className="mx-auto w-full max-w-[780px]">
              {children}
            </div>
          </main>

          <aside className="hidden min-w-0 self-start xl:sticky xl:top-24 xl:block xl:max-h-[calc(100vh-7rem)] xl:overflow-y-auto xl:pl-1">
            <RightSidebar
              posts={posts}
              categories={categories}
              recentPosts={recentPosts}
              postsLoading={postsLoading}
              postsError={postsError}
            />
          </aside>

          <div className="mt-6 lg:col-start-2 lg:mt-2 xl:hidden">
            <div className="grid gap-6 lg:grid-cols-2">
              <AboutPanel
                idPrefix="below-"
                posts={posts}
                categories={categories}
                postsLoading={postsLoading}
                postsError={postsError}
              />
              <RecentPostsPanel
                idPrefix="below-"
                recentPosts={recentPosts}
                postsLoading={postsLoading}
                postsError={postsError}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
