import { createEventStream } from 'h3'

/**
 * GET /api/sse
 *
 * Server-Sent Events (SSE) – real-time data stream fra server til client.
 *
 * Nitro/h3's createEventStream() håndterer:
 * - Content-Type: text/event-stream
 * - Connection keep-alive
 * - Client disconnect cleanup
 */
export default defineEventHandler(async (event) => {
  const stream = createEventStream(event)

  let tick = 0

  const interval = setInterval(async () => {
    tick++
    await stream.push(
      JSON.stringify({
        tick,
        serverTime: new Date().toISOString(),
        random: Math.floor(Math.random() * 100),
        message: tick % 5 === 0 ? `🎉 Tick ${tick}!` : null,
      }),
    )

    // Stop efter 120 ticks for at undgå hukommelseslæk i demo
    if (tick >= 120) {
      clearInterval(interval)
      await stream.close()
    }
  }, 1000)

  // Ryd op når client disconnecter
  stream.onClosed(() => {
    clearInterval(interval)
  })

  return stream.send()
})
