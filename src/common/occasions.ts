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
