/**
 * GET /api/posts/:id
 *
 * Dynamisk server route.
 * getRouterParam(event, 'id') henter URL-parametret.
 */
export default defineEventHandler((event) => {
  const id = Number(getRouterParam(event, 'id'))

  const posts: Record<number, object> = {
    1: { id: 1, title: 'Kom godt i gang med Nuxt 3', body: 'Nuxt 3 er et kraftfuldt framework...', author: 'Anders', date: '2024-01-15', tags: ['intro', 'nuxt3'] },
    2: { id: 2, title: 'File-based routing forklaret', body: 'Routing i Nuxt 3 sker via filstrukturen...', author: 'Birthe', date: '2024-02-03', tags: ['routing', 'pages'] },
    3: { id: 3, title: 'Nitro: Den kraftfulde server-engine', body: 'Nitro er server-motoren bag Nuxt 3...', author: 'Carsten', date: '2024-02-20', tags: ['nitro', 'server'] },
    4: { id: 4, title: 'useState vs Pinia i Nuxt 3', body: 'State management i Nuxt 3...', author: 'Dorthe', date: '2024-03-01', tags: ['state', 'pinia'] },
  }

  const post = posts[id]
  if (!post) {
    throw createError({ statusCode: 404, statusMessage: `Post #${id} ikke fundet` })
  }

  return { post, source: `/api/posts/${id}.get.ts` }
})
