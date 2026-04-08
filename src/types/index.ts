export type DataLayer = 'demographics' | 'infrastructure' | 'publicSafety' | 'health' | 'environment'

export type NavTab = 'dashboard' | 'analytics' | 'reports' | 'settings'

export interface Municipality {
  id: string
  name: string
  type: string
  density: number
  densityChange: number
  hotelsCapacity: number
  trafficIndex: 'Low' | 'Moderate' | 'Heavy'
  trafficDelay: string
  arrivalDensity: number // 0–1 scale for heatmap color
}

export interface RegionalArea {
  name: string
  performance: number // percentage 0–100
}

export interface ActiveViewData {
  title: string
  period: string
  totalVolume: string
  progress: number // 0–1
}
