/**
 * GET /api/headers
 *
 * Demonstrerer server-side request header adgang:
 * - getHeaders() – alle headers
 * - getRequestHeader() – enkelt header
 * - getRequestIP() – klient-IP
 * - setCookie() – sæt cookie i response
 * - getCookie() – læs cookie fra request
 */
export default defineEventHandler((event) => {
  const allHeaders = getHeaders(event)

  // Læs enkelt header
  const userAgent  = getRequestHeader(event, 'user-agent')
  const acceptLang = getRequestHeader(event, 'accept-language')

  // Læs cookie fra request
  const visitCount = Number(getCookie(event, 'visit-count') ?? 0) + 1

  // Sæt cookie i response
  setCookie(event, 'visit-count', String(visitCount), {
    maxAge:   60 * 60 * 24 * 7, // 7 dage
    httpOnly: false,             // tilgængelig fra JS (demo)
    sameSite: 'lax',
    path:     '/',
  })

  // getRequestIP: hent klient-IP (respekterer X-Forwarded-For)
  const ip = getRequestIP(event, { xForwardedFor: true })

  return {
    userAgent,
    acceptLang,
    ip,
    visitCount,
    selectedHeaders: {
      host:            allHeaders['host'],
      referer:         allHeaders['referer'],
      'accept-encoding': allHeaders['accept-encoding'],
    },
    note: 'visit-count cookie er sat i response-headeren',
  }
})
