const API_URL = import.meta.env.VITE_API_URL || ''

let postsPromise = null
const postPromises = new Map()

export function fetchPosts() {
  if (!postsPromise) {
    postsPromise = fetch(`${API_URL}/api/posts`)
      .then((response) => {
        if (!response.ok) throw new Error('Failed to load posts')
        return response.json()
      })
      .then((data) => (Array.isArray(data) ? data : []))
      .catch((error) => {
        postsPromise = null
        throw error
      })
  }

  return postsPromise
}

export function fetchPost(slug) {
  if (!postPromises.has(slug)) {
    const request = fetch(`${API_URL}/api/posts/${slug}`)
      .then((response) => {
        if (!response.ok) throw new Error('Failed to load post')
        return response.json()
      })
      .catch((error) => {
        postPromises.delete(slug)
        throw error
      })

    postPromises.set(slug, request)
  }

  return postPromises.get(slug)
}
