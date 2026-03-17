/**
 * POST /api/upload
 *
 * Filupload med readMultipartFormData().
 * Demonstrerer multipart/form-data håndtering i Nitro.
 */
export default defineEventHandler(async (event) => {
  const form = await readMultipartFormData(event)

  if (!form || form.length === 0) {
    throw createError({ statusCode: 400, statusMessage: 'Ingen filer i form-data' })
  }

  const results = form.map((field) => ({
    name:     field.name,
    filename: field.filename ?? null,
    type:     field.type ?? 'text/plain',
    size:     field.data.length,
    // Tekst-data returneres som string (binære filer som base64-størrelse)
    preview:  field.type?.startsWith('text/')
      ? field.data.toString('utf-8').slice(0, 200)
      : `[Binær data: ${field.data.length} bytes]`,
  }))

  return {
    received: results,
    count:    results.length,
    timestamp: new Date().toISOString(),
    note: 'I produktion: gem til disk/S3 – her returneres blot metadata',
  }
})
