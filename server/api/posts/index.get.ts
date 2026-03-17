/**
 * GET /api/posts
 * Demonstrerer nested API-routes (mapper = URL-segment).
 */
export default defineEventHandler(() => {
  return {
    posts: [
      { id: 1, title: 'Kom godt i gang med Nuxt 3', author: 'Anders', date: '2024-01-15', views: 1420 },
      { id: 2, title: 'File-based routing forklaret', author: 'Birthe', date: '2024-02-03', views: 983 },
      { id: 3, title: 'Nitro: Den kraftfulde server-engine', author: 'Carsten', date: '2024-02-20', views: 2105 },
      { id: 4, title: 'useState vs Pinia i Nuxt 3', author: 'Dorthe', date: '2024-03-01', views: 1677 },
    ],
    total: 4,
    source: '/api/posts/index.get.ts',
  }
})
