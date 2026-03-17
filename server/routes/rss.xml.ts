/**
 * server/routes/rss.xml.ts → GET /rss.xml
 *
 * server/routes/ (ikke server/api/) – bruges til non-JSON ruter.
 * Eksempler: RSS-feeds, sitemaps, webhooks, custom mime-typer.
 *
 * Filnavnet bestemmer URL direkte: rss.xml.ts → /rss.xml
 */
export default defineEventHandler((event) => {
  setResponseHeader(event, 'Content-Type', 'application/rss+xml; charset=utf-8')

  const baseUrl = 'https://nuxt3-demo.example.com'
  const now     = new Date().toUTCString()

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Nuxt 3 Demo Blog</title>
    <link>${baseUrl}</link>
    <description>En selvdokumenterende Nuxt 3 demonstration</description>
    <language>da</language>
    <lastBuildDate>${now}</lastBuildDate>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml"/>

    <item>
      <title>Kom godt i gang med Nuxt 3</title>
      <link>${baseUrl}/posts/1</link>
      <description>Nuxt 3 er et kraftfuldt framework...</description>
      <pubDate>Mon, 15 Jan 2024 00:00:00 GMT</pubDate>
      <guid>${baseUrl}/posts/1</guid>
    </item>
    <item>
      <title>File-based routing forklaret</title>
      <link>${baseUrl}/posts/2</link>
      <description>Routing i Nuxt 3 sker via filstrukturen...</description>
      <pubDate>Sat, 03 Feb 2024 00:00:00 GMT</pubDate>
      <guid>${baseUrl}/posts/2</guid>
    </item>
    <item>
      <title>Nitro: Den kraftfulde server-engine</title>
      <link>${baseUrl}/posts/3</link>
      <description>Nitro er server-motoren bag Nuxt 3...</description>
      <pubDate>Tue, 20 Feb 2024 00:00:00 GMT</pubDate>
      <guid>${baseUrl}/posts/3</guid>
    </item>
  </channel>
</rss>`
})
