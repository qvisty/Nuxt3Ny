/**
 * GET/PUT/DELETE /api/storage/:key
 * CRUD-operationer på Nitro storage.
 */
export default defineEventHandler(async (event) => {
  const storage = useStorage('data')
  const key     = getRouterParam(event, 'key')!

  // GET – læs værdi
  if (event.method === 'GET') {
    const value = await storage.getItem(key)
    if (value === null) {
      throw createError({ statusCode: 404, statusMessage: `Nøgle '${key}' ikke fundet` })
    }
    return { key, value }
  }

  // PUT – gem værdi
  if (event.method === 'PUT') {
    const body = await readBody<{ value: unknown }>(event)
    await storage.setItem(key, body.value)
    return { key, value: body.value, action: 'set' }
  }

  // DELETE – slet nøgle
  if (event.method === 'DELETE') {
    await storage.removeItem(key)
    return { key, action: 'deleted' }
  }

  throw createError({ statusCode: 405, statusMessage: 'Method Not Allowed' })
})
