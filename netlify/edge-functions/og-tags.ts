const BOT_AGENTS = [
  'Twitterbot', 'facebookexternalhit', 'LinkedInBot', 'WhatsApp',
  'Slackbot', 'TelegramBot', 'Discordbot', 'Googlebot', 'bingbot',
  'Applebot', 'Pinterest', 'Embedly', 'Iframely', 'Viber', 'Skype'
]

const OCCASION_EMOJI: Record<string, string> = {
  birthday: '🎂',
  christmas: '🎄',
  newyear: '🎆',
  wedding: '💍',
  graduation: '🎓',
  halloween: '🎃',
  valentine: '❤️',
  travel: '✈️',
  party: '🎉',
  default: '⏳'
}

function isBot(userAgent: string): boolean {
  return BOT_AGENTS.some(bot => userAgent.includes(bot))
}

function formatDate(isoString: string): string {
  try {
    const d = new Date(isoString)
    return d.toLocaleDateString('en-GB', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit'
    })
  } catch {
    return isoString
  }
}

function generateOgImageSvg(occasion: string, dateStr: string, theme: string): string {
  const emoji = OCCASION_EMOJI[theme] || OCCASION_EMOJI.default
  const bgGradient = theme === 'christmas' ? '#1a472a:#2d5a3f'
    : theme === 'birthday' ? '#880e4f:#ad1457'
    : theme === 'halloween' ? '#e65100:#bf360c'
    : theme === 'valentine' ? '#880e4f:#c2185b'
    : theme === 'newyear' ? '#1a237e:#283593'
    : theme === 'wedding' ? '#4a148c:#6a1b9a'
    : theme === 'graduation' ? '#0d47a1:#1565c0'
    : theme === 'travel' ? '#004d40:#00695c'
    : theme === 'party' ? '#4a148c:#7b1fa2'
    : '#0b6fa4:#0b95d7'

  const [c1, c2] = bgGradient.split(':')
  const title = occasion || formatDate(dateStr)
  // Truncate long titles
  const displayTitle = title.length > 40 ? title.substring(0, 37) + '...' : title

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${c1}"/>
      <stop offset="100%" style="stop-color:${c2}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <text x="600" y="200" text-anchor="middle" font-family="Arial,sans-serif" font-size="80" fill="white" opacity="0.9">${emoji}</text>
  <text x="600" y="310" text-anchor="middle" font-family="Arial,sans-serif" font-size="36" fill="white" opacity="0.6" font-weight="300">How long until</text>
  <text x="600" y="380" text-anchor="middle" font-family="Arial,sans-serif" font-size="52" fill="white" font-weight="700">${escapeXml(displayTitle)}</text>
  <text x="600" y="440" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" fill="white" opacity="0.5">${escapeXml(formatDate(dateStr))}</text>
  <text x="600" y="560" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" fill="white" opacity="0.3">how-long.netlify.app</text>
</svg>`
}

function escapeXml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')
}

export default async function handler(request: Request) {
  const url = new URL(request.url)

  // Serve OG image
  if (url.pathname === '/og-image.svg') {
    const occasion = url.searchParams.get('occasion') || ''
    const datetime = url.searchParams.get('datetime') || ''
    const theme = url.searchParams.get('theme') || 'default'
    const svg = generateOgImageSvg(occasion, datetime, theme)
    return new Response(svg, {
      headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=3600' }
    })
  }

  // Only intercept /until for bots
  if (url.pathname !== '/until') return
  const ua = request.headers.get('user-agent') || ''
  if (!isBot(ua)) return

  const datetime = url.searchParams.get('datetime') || ''
  const occasion = url.searchParams.get('occasion') || ''
  const theme = url.searchParams.get('theme') || 'default'
  const emoji = OCCASION_EMOJI[theme] || OCCASION_EMOJI.default

  const title = occasion
    ? `${emoji} How Long Until ${occasion}`
    : `${emoji} How Long Until ${formatDate(datetime)}`
  const description = occasion
    ? `Counting down to ${occasion} on ${formatDate(datetime)}`
    : `Counting down to ${formatDate(datetime)}`
  const ogImageUrl = `${url.origin}/og-image.svg?occasion=${encodeURIComponent(occasion)}&datetime=${encodeURIComponent(datetime)}&theme=${encodeURIComponent(theme)}`

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>${escapeXml(title)}</title>
  <meta property="og:title" content="${escapeXml(title)}"/>
  <meta property="og:description" content="${escapeXml(description)}"/>
  <meta property="og:image" content="${ogImageUrl}"/>
  <meta property="og:image:width" content="1200"/>
  <meta property="og:image:height" content="630"/>
  <meta property="og:type" content="website"/>
  <meta property="og:url" content="${url.href}"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:title" content="${escapeXml(title)}"/>
  <meta name="twitter:description" content="${escapeXml(description)}"/>
  <meta name="twitter:image" content="${ogImageUrl}"/>
</head>
<body></body>
</html>`

  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  })
}

export const config = {
  path: ['/until', '/og-image.svg']
}
