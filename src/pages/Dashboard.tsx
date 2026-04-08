import { useState } from 'react'
import type { Municipality } from '../types'
import { municipalities, regionalAreas, activeViewData } from '../data/mockData'
import Sidebar from '../components/layout/Sidebar'
import MapView from '../components/map/MapView'
import ActiveViewCard from '../components/map/ActiveViewCard'
import MapLegend from '../components/map/MapLegend'
import CityInfoPopup from '../components/panels/CityInfoPopup'
import RegionalPerformancePanel from '../components/panels/RegionalPerformancePanel'
import type { DataLayer } from '../types'

export default function Dashboard() {
  const [activeLayer, setActiveLayer] = useState<DataLayer>('demographics')
  const [selectedMunicipality, setSelectedMunicipality] = useState<Municipality | null>(
    municipalities[0] // Cebu City pre-selected to match design
  )

  function handleSelectMunicipality(id: string) {
    const found = municipalities.find((m) => m.id === id) ?? null
    setSelectedMunicipality(found)
  }

  function handleExport() {
    alert('Exporting dataset...')
  }

  function handleViewProfile(id: string) {
    alert(`Navigating to full LGU profile: ${id}`)
  }

  return (
    <div style={styles.layout}>
      <Sidebar
        activeLayer={activeLayer}
        onLayerChange={setActiveLayer}
        onExport={handleExport}
      />

      {/* Map canvas */}
      <div style={styles.mapWrapper}>
        <MapView
          municipalities={municipalities}
          selectedId={selectedMunicipality?.id ?? null}
          onSelectMunicipality={handleSelectMunicipality}
        />

        {/* Overlaid cards */}
        <ActiveViewCard data={activeViewData} />
        <MapLegend />

        {selectedMunicipality && (
          <CityInfoPopup
            municipality={selectedMunicipality}
            onClose={() => setSelectedMunicipality(null)}
            onViewProfile={handleViewProfile}
          />
        )}

        <RegionalPerformancePanel
          areas={regionalAreas}
          analystCount={3}
          onExpand={() => alert('Expanding regional performance view...')}
        />
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  layout: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
    minHeight: 0,
  },
  mapWrapper: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
}
