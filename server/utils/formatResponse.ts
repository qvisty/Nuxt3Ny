/**
 * Server utility (server/utils/)
 * Auto-importeres i alle server-filer – ingen import-sætning nødvendig.
 */
export const formatResponse = <T>(data: T, meta?: Record<string, unknown>) => ({
  data,
  meta: {
    timestamp: new Date().toISOString(),
    ...meta,
  },
})
