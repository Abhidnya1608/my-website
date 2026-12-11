// All TECHITHON'27 competition data lives here: 7 categories, 36 competitions.
//
// Nothing below is invented: every rule, time, venue, eligibility and size that has not
// been confirmed is the string 'TBD'. Replace the TBD values as details are announced.
//
// ── Registration config (per competition) ─────────────────────────────────────────────
//   mode:       'individual' – one participant
//               'team'       – a named team
//               'choice'     – organisers have not fixed this yet, so the person picks
//   teamSize:   { min, max } – use null for a bound that is TBD. Ignored for 'individual'.
//   extraFields: event-specific form fields, e.g.
//               { name:'gameId', label:'In-game ID', type:'text', scope:'member', required:false }
//               type:  'text' | 'textarea' | 'number' | 'select' (select needs `options: []`)
//               scope: 'entry'  – asked once per registration
//                      'member' – asked for the contact person and for every team member
//
// To send registrations to a server, set REGISTRATION_ENDPOINT below. While it is null,
// submissions are only saved in this browser (localStorage).

export const REGISTRATION_ENDPOINT = null
export const STORAGE_KEY = 'techithon27.competitionRegistrations'
export const MAX_TEAM_MEMBERS = 15 // upper limit of the form when a team's max size is TBD
export const TBD = 'TBD'

export const CATEGORIES = [
  { id: 'robotics', name: 'Robotics', icon: '🤖', color: '#00A3E0', blurb: 'Robots, drones and RC machines.' },
  { id: 'gaming', name: 'Gaming', icon: '🎮', color: '#8b5cf6', blurb: 'PC, console and mobile esports.' },
  { id: 'coding', name: 'Coding', icon: '💻', color: '#10b981', blurb: 'Logic, speed and prompt skills.' },
  { id: 'fun', name: 'Fun', icon: '🎉', color: '#f59e0b', blurb: 'Quick, playful challenges.' },
  { id: 'fintech', name: 'FinTech', icon: '💹', color: '#14b8a6', blurb: 'Pitch, budget and money-smart events.' },
  { id: 'cultural', name: 'Cultural', icon: '🎭', color: '#ec4899', blurb: 'Dance and singing on stage.' },
  { id: 'battle-board', name: 'Battle Board', icon: '♟️', color: '#ef4444', blurb: 'Board, table and tabletop battles.' },
]

// Shared extra-field presets
const GAME_ID = { name: 'gameId', label: 'In-game ID', type: 'text', scope: 'member', required: false, placeholder: 'Your in-game name / ID' }
const ENTRY_TITLE = (label, name = 'title') => ({ name, label: `${label} (optional)`, type: 'text', scope: 'entry', required: false })

// Registration presets
const INDIVIDUAL = { mode: 'individual' }
const TEAM = (min = null, max = null) => ({ mode: 'team', teamSize: { min, max } })
const CHOICE = { mode: 'choice', teamSize: { min: null, max: null } }

// Helper: builds one competition with every detail defaulting to TBD.
const c = (id, name, categoryId, icon, registration, extra = {}) => ({
  id, name, categoryId, icon,
  description: TBD,
  rules: TBD,                       // string, or an array of strings once announced
  eligibility: TBD,
  dateTime: TBD,
  venue: TBD,
  status: TBD,                      // 'TBD' | 'Open' | 'Closed' (Closed disables the Register button)
  registration: { extraFields: [], ...registration },
  ...extra,
})

export const COMPETITIONS = [
  // 1. Robotics
  c('robo-soccer', 'Robo Soccer', 'robotics', '⚽', CHOICE),
  c('rc-race', 'RC Race', 'robotics', '🏎️', CHOICE),
  c('drone-pick-in-drop', 'Drone Pick In Drop', 'robotics', '🚁', CHOICE),
  c('turn-with-trust', 'Turn With Trust', 'robotics', '🤝', CHOICE),
  c('follow-the-line', 'Follow The Line', 'robotics', '〰️', CHOICE),
  c('drone-relay', 'Drone Relay', 'robotics', '🛸', CHOICE),

  // 2. Gaming
  c('valorant', 'Valorant', 'gaming', '🎯', { ...CHOICE, extraFields: [GAME_ID] }),
  c('fifa-25', 'FIFA 25', 'gaming', '🥅', { ...CHOICE, extraFields: [GAME_ID] }),
  c('bgmi-classic', 'BGMI 4v4 Classic', 'gaming', '🪖', { ...TEAM(4, 4), extraFields: [GAME_ID] }),
  c('bgmi-tdm', 'BGMI 4v4 TDM', 'gaming', '🔫', { ...TEAM(4, 4), extraFields: [GAME_ID] }),
  c('cod', 'COD', 'gaming', '💥', { ...CHOICE, extraFields: [GAME_ID] }),
  c('smash-karts', 'Smash Karts', 'gaming', '🏁', { ...CHOICE, extraFields: [GAME_ID] }),

  // 3. Coding
  c('inverse-logic', 'Inverse Logic', 'coding', '🔁', CHOICE),
  c('you-can-cheat', 'You Can Cheat', 'coding', '🕵️', CHOICE),
  c('code-a-quiz', 'Code A Quiz', 'coding', '❓', CHOICE),
  c('keyboard-clash', 'Keyboard Clash', 'coding', '⌨️', CHOICE),
  c('prompt-wars', 'Prompt Wars', 'coding', '🧠', CHOICE),

  // 4. Fun
  c('buzz-wire', 'Buzz Wire', 'fun', '⚡', CHOICE),
  c('capture-the-flag', 'Capture The Flag', 'fun', '🚩', CHOICE),
  c('fastest-rubiks-cube', "Fastest Rubik's Cube", 'fun', '🧊', INDIVIDUAL),
  c('reel-it-feel-it', 'Reel It, Feel It', 'fun', '🎬', { ...CHOICE, extraFields: [ENTRY_TITLE('Reel / concept title')] }),

  // 5. FinTech
  c('pitch-perfect', 'Pitch Perfect', 'fintech', '🎤', { ...CHOICE, extraFields: [ENTRY_TITLE('Startup / idea name', 'ideaName')] }),
  c('budget-blitz', 'Budget Blitz', 'fintech', '💰', CHOICE),
  c('idea-speaks-single', 'Idea Speaks (Single)', 'fintech', '💡', { ...INDIVIDUAL, extraFields: [ENTRY_TITLE('Idea title', 'ideaName')] }),
  c('idea-speaks-duo', 'Idea Speaks (Duo)', 'fintech', '👥', { ...TEAM(2, 2), extraFields: [ENTRY_TITLE('Idea title', 'ideaName')] }),
  c('whos-the-fool', "Who's The Fool", 'fintech', '🃏', CHOICE),

  // 6. Cultural
  c('dance-solo', 'Dance (Solo)', 'cultural', '💃', { ...INDIVIDUAL, extraFields: [ENTRY_TITLE('Performance title / track')] }),
  c('dance-group', 'Dance (Group)', 'cultural', '🕺', { ...TEAM(), extraFields: [ENTRY_TITLE('Performance title / track')] }),
  c('singing-solo', 'Singing (Solo)', 'cultural', '🎤', { ...INDIVIDUAL, extraFields: [ENTRY_TITLE('Song title')] }),
  c('singing-group', 'Singing (Group)', 'cultural', '🎶', { ...TEAM(), extraFields: [ENTRY_TITLE('Song title')] }),

  // 7. Battle Board
  c('chess', 'Chess', 'battle-board', '♟️', INDIVIDUAL),
  c('carrom-1v1', 'Carrom (1v1)', 'battle-board', '⚪', INDIVIDUAL),
  c('carrom-2v2', 'Carrom (2v2)', 'battle-board', '⚫', TEAM(2, 2)),
  c('snooker', 'Snooker', 'battle-board', '🎱', CHOICE),
  c('table-tennis', 'Table Tennis', 'battle-board', '🏓', CHOICE),
  c('heads-up', 'Heads Up', 'battle-board', '📱', CHOICE),
]

export const getCategory = id => CATEGORIES.find(x => x.id === id)
export const competitionsIn = categoryId => COMPETITIONS.filter(x => x.categoryId === categoryId)

// Human-readable team size, e.g. "Individual", "Team of 4", "TBD".
export function teamSizeLabel({ mode, teamSize }) {
  if (mode === 'individual') return 'Individual (1 participant)'
  const { min, max } = teamSize || {}
  if (min && max) return min === max ? `Team of ${min}` : `Team of ${min}–${max}`
  if (mode === 'team') return `Team (size ${TBD})`
  return `${TBD} (individual or team)`
}
