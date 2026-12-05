import { useCallback, useEffect, useMemo, useState } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Post from './pages/Post'
import { fetchPosts } from './lib/api'
import { getCategories, getRecentPosts } from './lib/posts'

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [posts, setPosts] = useState([])
  const [postsLoading, setPostsLoading] = useState(true)
  const [postsError, setPostsError] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const loadPosts = useCallback(async () => {
    setPostsLoading(true)
    setPostsError(false)

    try {
      const data = await fetchPosts()
      setPosts(data)
    } catch {
      setPostsError(true)
    } finally {
      setPostsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadPosts()
  }, [loadPosts])

  const categories = useMemo(() => getCategories(posts), [posts])
  const recentPosts = useMemo(() => getRecentPosts(posts), [posts])

  const handleSelectCategory = useCallback(
    (category) => {
      const onHome = location.pathname === '/'

      setSelectedCategory((current) => {
        if (category === null) return null
        if (onHome && current === category) return null
        return category
      })

      if (!onHome) navigate('/')
    },
    [location.pathname, navigate],
  )

  return (
    <Layout
      selectedCategory={selectedCategory}
      onSelectCategory={handleSelectCategory}
      posts={posts}
      categories={categories}
      recentPosts={recentPosts}
      postsLoading={postsLoading}
      postsError={postsError}
    >
      <Routes>
        <Route path="/" element={<Home selectedCategory={selectedCategory} posts={posts} postsLoading={postsLoading} postsError={postsError} onRetry={loadPosts} />} />
        <Route path="/post/*" element={<Post />} />
      </Routes>
    </Layout>
  )
}
