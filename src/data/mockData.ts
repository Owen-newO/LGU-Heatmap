import type { Municipality, RegionalArea, ActiveViewData } from '../types'

function makeId(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function hash01(input: string) {
  // Simple deterministic 0..1 hash for stable mock metrics per LGU name
  let h = 2166136261
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return ((h >>> 0) % 1000) / 1000
}

function makeMunicipality(name: string, type: Municipality['type']): Municipality {
  const n = hash01(name)
  const density = Math.round(30000 + n * 900000)
  const densityChange = Math.round(-4 + n * 18) // -4..14
  const hotelsCapacity = Math.round((35 + n * 60) * 10) / 10 // 35..95
  const trafficIndex: Municipality['trafficIndex'] =
    n > 0.72 ? 'Heavy' : n > 0.42 ? 'Moderate' : 'Low'
  const trafficDelay = trafficIndex === 'Heavy' ? '1.2h Delay' : trafficIndex === 'Moderate' ? '0.6h Delay' : '0.1h Delay'
  const arrivalDensity = Math.min(1, Math.max(0, Math.round((0.15 + n * 0.85) * 100) / 100))

  return {
    id: makeId(name),
    name,
    type,
    density,
    densityChange,
    hotelsCapacity,
    trafficIndex,
    trafficDelay,
    arrivalDensity,
  }
}

export const municipalities: Municipality[] = [
  // Cities
  makeMunicipality('Cebu City', 'Highly Urbanized City'),
  makeMunicipality('Lapu-Lapu City', 'Highly Urbanized City'),
  makeMunicipality('Mandaue City', 'Highly Urbanized City'),
  makeMunicipality('Bogo City', 'Component City'),
  makeMunicipality('Carcar City', 'Component City'),
  makeMunicipality('Danao City', 'Component City'),
  makeMunicipality('Naga City', 'Component City'),
  makeMunicipality('Talisay City', 'Component City'),
  makeMunicipality('Toledo City', 'Component City'),

  // Municipalities
  makeMunicipality('Alcantara', 'Municipality'),
  makeMunicipality('Alcoy', 'Municipality'),
  makeMunicipality('Alegria', 'Municipality'),
  makeMunicipality('Aloguinsan', 'Municipality'),
  makeMunicipality('Argao', 'Municipality'),
  makeMunicipality('Asturias', 'Municipality'),
  makeMunicipality('Badian', 'Municipality'),
  makeMunicipality('Balamban', 'Municipality'),
  makeMunicipality('Bantayan', 'Municipality'),
  makeMunicipality('Barili', 'Municipality'),
  makeMunicipality('Boljoon', 'Municipality'),
  makeMunicipality('Borbon', 'Municipality'),
  makeMunicipality('Carmen', 'Municipality'),
  makeMunicipality('Catmon', 'Municipality'),
  makeMunicipality('Compostela', 'Municipality'),
  makeMunicipality('Consolacion', 'Municipality'),
  makeMunicipality('Cordova', 'Municipality'),
  makeMunicipality('Daanbantayan', 'Municipality'),
  makeMunicipality('Dalaguete', 'Municipality'),
  makeMunicipality('Dumanjug', 'Municipality'),
  makeMunicipality('Ginatilan', 'Municipality'),
  makeMunicipality('Liloan', 'Municipality'),
  makeMunicipality('Madridejos', 'Municipality'),
  makeMunicipality('Malabuyoc', 'Municipality'),
  makeMunicipality('Medellin', 'Municipality'),
  makeMunicipality('Minglanilla', 'Municipality'),
  makeMunicipality('Moalboal', 'Municipality'),
  makeMunicipality('Oslob', 'Municipality'),
  makeMunicipality('Pilar', 'Municipality'),
  makeMunicipality('Pinamungajan', 'Municipality'),
  makeMunicipality('Poro', 'Municipality'),
  makeMunicipality('Ronda', 'Municipality'),
  makeMunicipality('Samboan', 'Municipality'),
  makeMunicipality('San Fernando', 'Municipality'),
  makeMunicipality('San Francisco', 'Municipality'),
  makeMunicipality('San Remigio', 'Municipality'),
  makeMunicipality('Santa Fe', 'Municipality'),
  makeMunicipality('Santander', 'Municipality'),
  makeMunicipality('Sibonga', 'Municipality'),
  makeMunicipality('Sogod', 'Municipality'),
  makeMunicipality('Tabogon', 'Municipality'),
  makeMunicipality('Tabuelan', 'Municipality'),
  makeMunicipality('Tuburan', 'Municipality'),
  makeMunicipality('Tudela', 'Municipality'),
]

export const regionalAreas: RegionalArea[] = [
  { name: 'Cebu Metropolitan Area', performance: 92 },
  { name: 'North Cebu Districts', performance: 64 },
  { name: 'South Cebu Corridor', performance: 78 },
]

export const activeViewData: ActiveViewData = {
  title: 'Tourist Arrivals',
  period: 'Q3 2024 Cumulative Data',
  totalVolume: '1.2M+',
  progress: 0.72,
}

export const sparklinePoints = [18, 22, 16, 28, 24, 32, 26, 38, 30, 42, 36, 48]
