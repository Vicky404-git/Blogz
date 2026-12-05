export function getCategories(posts) {
  const categories = new Set()

  posts.forEach((post) => {
    const [category] = post.slug.split('/')
    if (category && post.slug.includes('/')) categories.add(category)
  })

  return [...categories].sort((a, b) => a.localeCompare(b))
}

export function filterPostsByCategory(posts, category) {
  if (!category) return posts
  return posts.filter((post) => post.slug.startsWith(`${category}/`))
}

function dateValue(date) {
  const value = Date.parse(date)
  return Number.isNaN(value) ? -Infinity : value
}

export function getRecentPosts(posts, limit = 4) {
  return posts
    .map((post, index) => ({ post, index, value: dateValue(post.date) }))
    .sort((a, b) => {
      if (a.value === b.value) return a.index - b.index
      return b.value - a.value
    })
    .slice(0, limit)
    .map(({ post }) => post)
}
