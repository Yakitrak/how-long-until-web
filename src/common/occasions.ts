export interface OccasionTheme {
  id: string
  label: string
  emoji: string[]
  accentColor: string
  accentColorDark: string
}

export const occasionThemes: OccasionTheme[] = [
  {
    id: 'default',
    label: 'Default',
    emoji: ['⏳', '✨'],
    accentColor: '#0b95d7',
    accentColorDark: '#4fc3f7'
  },
  {
    id: 'birthday',
    label: 'Birthday',
    emoji: ['🎂', '🎁', '🎈', '🎉', '🕯️'],
    accentColor: '#e91e63',
    accentColorDark: '#f48fb1'
  },
  {
    id: 'christmas',
    label: 'Christmas',
    emoji: ['🎄', '🎅', '❄️', '🎁', '⭐'],
    accentColor: '#c62828',
    accentColorDark: '#ef5350'
  },
  {
    id: 'newyear',
    label: 'New Year',
    emoji: ['🎆', '🎇', '🥂', '✨', '🎊'],
    accentColor: '#f9a825',
    accentColorDark: '#ffd54f'
  },
  {
    id: 'wedding',
    label: 'Wedding',
    emoji: ['💒', '💍', '💐', '🥂', '💕'],
    accentColor: '#ad1457',
    accentColorDark: '#f06292'
  },
  {
    id: 'graduation',
    label: 'Graduation',
    emoji: ['🎓', '📚', '🎉', '🏆'],
    accentColor: '#1565c0',
    accentColorDark: '#64b5f6'
  },
  {
    id: 'halloween',
    label: 'Halloween',
    emoji: ['🎃', '👻', '🦇', '🕷️', '🕸️'],
    accentColor: '#e65100',
    accentColorDark: '#ffb74d'
  },
  {
    id: 'valentine',
    label: 'Valentine',
    emoji: ['❤️', '💕', '🌹', '💌', '💘'],
    accentColor: '#d81b60',
    accentColorDark: '#f48fb1'
  },
  {
    id: 'travel',
    label: 'Travel',
    emoji: ['✈️', '🏖️', '🌴', '🗺️', '🧳'],
    accentColor: '#00897b',
    accentColorDark: '#4db6ac'
  },
  {
    id: 'party',
    label: 'Party',
    emoji: ['🎉', '🎊', '🥳', '🍾', '💃'],
    accentColor: '#7b1fa2',
    accentColorDark: '#ce93d8'
  }
]

const keywordMap: Array<[string[], string]> = [
  [['birthday', 'bday', 'born', 'turning'], 'birthday'],
  [['christmas', 'xmas', 'santa', 'advent'], 'christmas'],
  [['new year', 'nye', 'new years'], 'newyear'],
  [['wedding', 'marriage', 'married', 'engagement', 'engaged'], 'wedding'],
  [['graduation', 'graduate', 'grad', 'diploma', 'degree'], 'graduation'],
  [['halloween', 'spooky', 'trick or treat'], 'halloween'],
  [['valentine', 'valentines', 'love'], 'valentine'],
  [['holiday', 'vacation', 'trip', 'travel', 'flight', 'cruise'], 'travel'],
  [['party', 'celebration', 'celebrate', 'fest', 'festival', 'concert'], 'party']
]

export function detectOccasionTheme (occasion: string): OccasionTheme {
  const lower = occasion.toLowerCase()
  for (const [keywords, themeId] of keywordMap) {
    if (keywords.some(kw => lower.includes(kw))) {
      return occasionThemes.find(t => t.id === themeId) ?? occasionThemes[0]
    }
  }
  return occasionThemes[0]
}

export function getOccasionThemeById (id: string): OccasionTheme {
  return occasionThemes.find(t => t.id === id) ?? occasionThemes[0]
}

// Keyword-specific emoji that override theme defaults when the occasion
// text matches. Checked in order; first match wins.
const emojiOverrides: Array<[string[], string[]]> = [
  // countries / destinations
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

  // activities / events
  [['ski', 'skiing', 'snowboard'], ['⛷️', '🏔️', '❄️', '🎿', '🌨️']],
  [['beach', 'seaside', 'coast'], ['🏖️', '🌊', '☀️', '🐚', '🌴']],
  [['camping', 'camp'], ['🏕️', '🔥', '🌲', '⛺', '🌙']],
  [['concert', 'gig', 'music festival'], ['🎵', '🎸', '🎤', '🔊', '🎶']],
  [['football', 'soccer', 'world cup'], ['⚽', '🏟️', '🏆', '🥅', '⚽']],
  [['cricket'], ['🏏', '🏟️', '🏆', '🏏', '🏏']],
  [['marathon', 'running', 'run'], ['🏃', '👟', '🏅', '💪', '🏁']],
  [['gym', 'fitness'], ['💪', '🏋️', '🏃', '🥗', '💯']],
  [['exam', 'exams', 'test', 'finals'], ['📝', '📚', '✏️', '🎓', '🧠']],
  [['interview', 'job'], ['💼', '👔', '🤝', '📋', '✨']],
  [['baby', 'due date', 'pregnant'], ['👶', '🍼', '🧸', '💕', '🎀']],
  [['anniversary'], ['💕', '🥂', '💐', '✨', '❤️']],
  [['retirement', 'retire'], ['🎉', '🏖️', '🍹', '☀️', '🎊']],
  [['concert'], ['🎵', '🎸', '🎤', '🎶', '🔊']],
  [['movie', 'film', 'premiere'], ['🎬', '🍿', '🎥', '🌟', '🎞️']],
  [['game', 'gaming', 'release'], ['🎮', '🕹️', '🖥️', '🎯', '🏆']],
  [['eid'], ['🕌', '🌙', '⭐', '🍽️', '🎉']],
  [['diwali', 'deepavali'], ['🪔', '🎆', '✨', '🎉', '🕯️']],
  [['hanukkah', 'chanukah'], ['🕎', '✡️', '🕯️', '🎁', '✨']],
  [['ramadan'], ['🕌', '🌙', '📿', '🍽️', '⭐']],
  [['easter'], ['🐣', '🥚', '🐰', '🌷', '🌸']],
  [['thanksgiving'], ['🦃', '🍂', '🥧', '🌽', '🍁']],
  [['st patrick', 'paddy'], ['☘️', '🍀', '🇮🇪', '🍺', '💚']],
  [['summer'], ['☀️', '🌴', '🏖️', '🍦', '😎']],
  [['winter'], ['❄️', '⛄', '🌨️', '🧣', '☕']],
  [['spring'], ['🌸', '🌷', '🌱', '🦋', '🌼']],
  [['autumn', 'fall'], ['🍂', '🍁', '🎃', '🍎', '🌾']]
]

export function getOccasionEmoji (occasion: string, theme: OccasionTheme): string[] {
  const lower = occasion.toLowerCase()
  for (const [keywords, emoji] of emojiOverrides) {
    if (keywords.some(kw => lower.includes(kw))) {
      return emoji
    }
  }
  return theme.emoji
}
