const BOT_AGENTS = [
  'Twitterbot', 'facebookexternalhit', 'LinkedInBot', 'WhatsApp',
  'Slackbot', 'TelegramBot', 'Discordbot', 'Googlebot', 'bingbot',
  'Applebot', 'Pinterest', 'Embedly', 'Iframely', 'Viber', 'Skype'
]

const THEME_EMOJI: Record<string, string[]> = {
  birthday: ['🎂', '🎁', '🎈', '🎉', '🕯️'],
  christmas: ['🎄', '🎅', '❄️', '🎁', '⭐'],
  newyear: ['🎆', '🎇', '🥂', '✨', '🎊'],
  wedding: ['💒', '💍', '💐', '🥂', '💕'],
  graduation: ['🎓', '📚', '🎉', '🏆'],
  halloween: ['🎃', '👻', '🦇', '🕷️', '🕸️'],
  valentine: ['❤️', '💕', '🌹', '💌', '💘'],
  travel: ['✈️', '🏖️', '🌴', '🗺️', '🧳'],
  party: ['🎉', '🎊', '🥳', '🍾', '💃'],
  default: ['⏳', '✨']
}

// Same keyword overrides as the frontend - occasion text drives emoji
const EMOJI_OVERRIDES: Array<[string[], string[]]> = [
  [['thailand', 'bangkok', 'phuket', 'chiang mai', 'pattaya', 'krabi'], ['🇹🇭', '🏖️', '🌴', '🐘', '🍜']],
  [['japan', 'tokyo', 'osaka', 'kyoto'], ['🇯🇵', '🗼', '🌸', '🍣', '⛩️']],
  [['france', 'paris'], ['🇫🇷', '🗼', '🥐', '🍷', '🧀']],
  [['italy', 'rome', 'milan', 'venice', 'florence'], ['🇮🇹', '🍕', '🍝', '🏛️', '🤌']],
  [['spain', 'madrid', 'barcelona', 'ibiza'], ['🇪🇸', '💃', '🌞', '🍷', '🏖️']],
  [['greece', 'athens', 'santorini', 'mykonos'], ['🇬🇷', '🏛️', '🌊', '☀️', '🫒']],
  [['mexico', 'cancun', 'tulum'], ['🇲🇽', '🌮', '🌵', '🎸', '☀️']],
  [['usa', 'america', 'new york', 'las vegas', 'los angeles', 'miami'], ['🇺🇸', '🗽', '🌆', '🎰', '🌴']],
  [['uk', 'london', 'england', 'britain'], ['🇬🇧', '🫖', '👑', '🎡', '🏰']],
  [['australia', 'sydney', 'melbourne'], ['🇦🇺', '🦘', '🏖️', '🐨', '🌊']],
  [['india', 'delhi', 'mumbai', 'goa', 'bangalore'], ['🇮🇳', '🕌', '🍛', '🐘', '🪷']],
  [['germany', 'berlin', 'munich'], ['🇩🇪', '🍺', '🏰', '🥨', '⚽']],
  [['brazil', 'rio', 'sao paulo'], ['🇧🇷', '⚽', '🎭', '🌴', '🎶']],
  [['korea', 'seoul'], ['🇰🇷', '🍜', '🎶', '🏯', '🌸']],
  [['china', 'beijing', 'shanghai'], ['🇨🇳', '🏯', '🐉', '🥟', '🎎']],
  [['turkey', 'istanbul', 'antalya'], ['🇹🇷', '🕌', '🧿', '🫖', '🏖️']],
  [['egypt', 'cairo'], ['🇪🇬', '🏛️', '🐫', '☀️', '🔺']],
  [['portugal', 'lisbon', 'porto'], ['🇵🇹', '🌊', '☀️', '🍷', '⛵']],
  [['netherlands', 'amsterdam'], ['🇳🇱', '🌷', '🚲', '🧀', '💨']],
  [['croatia', 'dubrovnik', 'split'], ['🇭🇷', '🏖️', '🌊', '🏰', '☀️']],
  [['iceland', 'reykjavik'], ['🇮🇸', '🌋', '❄️', '🐳', '🌌']],
  [['switzerland', 'zurich', 'geneva'], ['🇨🇭', '🏔️', '🧀', '🍫', '⛷️']],
  [['canada', 'toronto', 'vancouver'], ['🇨🇦', '🍁', '🏔️', '🐻', '❄️']],
  [['dubai', 'abu dhabi', 'uae'], ['🇦🇪', '🏙️', '🌴', '🐫', '☀️']],
  [['bali', 'indonesia', 'jakarta'], ['🇮🇩', '🌴', '🏖️', '🌺', '🐒']],
  [['vietnam', 'hanoi', 'ho chi minh'], ['🇻🇳', '🍜', '🏍️', '🌴', '🎋']],
  [['philippines', 'manila', 'cebu', 'boracay'], ['🇵🇭', '🏖️', '🌴', '🐠', '🌊']],
  [['malaysia', 'kuala lumpur'], ['🇲🇾', '🏙️', '🌴', '🍜', '🕌']],
  [['singapore'], ['🇸🇬', '🏙️', '🌴', '🍜', '🎡']],
  [['new zealand', 'auckland', 'queenstown'], ['🇳🇿', '🏔️', '🐑', '🌿', '🌊']],
  [['maldives'], ['🇲🇻', '🏝️', '🌊', '🐠', '☀️']],
  [['hawaii'], ['🌺', '🏖️', '🌴', '🤙', '🌊']],
  [['caribbean', 'jamaica', 'bahamas', 'barbados'], ['🏝️', '🌴', '🌊', '🍹', '☀️']],
  [['ski', 'skiing', 'snowboard'], ['⛷️', '🏔️', '❄️', '🎿', '🌨️']],
  [['beach', 'seaside', 'coast'], ['🏖️', '🌊', '☀️', '🐚', '🌴']],
  [['camping', 'camp'], ['🏕️', '🔥', '🌲', '⛺', '🌙']],
  [['concert', 'gig', 'music festival'], ['🎵', '🎸', '🎤', '🔊', '🎶']],
  [['football', 'soccer', 'world cup'], ['⚽', '🏟️', '🏆', '🥅', '⚽']],
  [['marathon', 'running', 'run'], ['🏃', '👟', '🏅', '💪', '🏁']],
  [['exam', 'exams', 'test', 'finals'], ['📝', '📚', '✏️', '🎓', '🧠']],
  [['baby', 'due date', 'pregnant'], ['👶', '🍼', '🧸', '💕', '🎀']],
  [['anniversary'], ['💕', '🥂', '💐', '✨', '❤️']],
  [['retirement', 'retire'], ['🎉', '🏖️', '🍹', '☀️', '🎊']],
  [['movie', 'film', 'premiere'], ['🎬', '🍿', '🎥', '🌟', '🎞️']],
  [['game', 'gaming', 'release'], ['🎮', '🕹️', '🖥️', '🎯', '🏆']],
  [['eid'], ['🕌', '🌙', '⭐', '🍽️', '🎉']],
  [['diwali', 'deepavali'], ['🪔', '🎆', '✨', '🎉', '🕯️']],
  [['easter'], ['🐣', '🥚', '🐰', '🌷', '🌸']],
  [['thanksgiving'], ['🦃', '🍂', '🥧', '🌽', '🍁']],
  [['summer'], ['☀️', '🌴', '🏖️', '🍦', '😎']],
  [['winter'], ['❄️', '⛄', '🌨️', '🧣', '☕']]
]

function getEmoji(occasion: string, theme: string): string[] {
  const lower = occasion.toLowerCase()
  for (const [keywords, emoji] of EMOJI_OVERRIDES) {
    if (keywords.some(kw => lower.includes(kw))) {
      return emoji
    }
  }
  return THEME_EMOJI[theme] || THEME_EMOJI.default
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
  const emoji = getEmoji(occasion, theme)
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
  const displayTitle = title.length > 40 ? title.substring(0, 37) + '...' : title

  // Show multiple emoji spread across the top
  const emojiRow = emoji.slice(0, 5).map((e, i) => {
    const x = 200 + i * 200
    return `<text x="${x}" y="180" text-anchor="middle" font-family="Arial,sans-serif" font-size="64" fill="white" opacity="0.9">${e}</text>`
  }).join('\n  ')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${c1}"/>
      <stop offset="100%" style="stop-color:${c2}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  ${emojiRow}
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
  const emoji = getEmoji(occasion, theme)

  const title = occasion
    ? `${emoji[0]} How Long Until ${occasion}`
    : `${emoji[0]} How Long Until ${formatDate(datetime)}`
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
