import type { DataLayer } from '../../types'

interface SidebarProps {
  activeLayer: DataLayer
  onLayerChange: (layer: DataLayer) => void
  onExport: () => void
}

const LAYERS: { id: DataLayer; label: string; icon: string }[] = [
  { id: 'demographics', label: 'Demographics', icon: '👥' },
  { id: 'infrastructure', label: 'Infrastructure', icon: '🔧' },
  { id: 'publicSafety', label: 'Public Safety', icon: '🛡️' },
  { id: 'health', label: 'Health', icon: '➕' },
  { id: 'environment', label: 'Environment', icon: '🌿' },
]

export default function Sidebar({ activeLayer, onLayerChange, onExport }: SidebarProps) {
  return (
    <aside style={styles.sidebar}>
      {/* Data Layers heading */}
      <div style={styles.layersHeading}>
        <span style={styles.layersTitle}>DATA LAYERS</span>
        <span style={styles.layersSubtitle}>Select Map View</span>
      </div>

      {/* Layer list */}
      <nav style={styles.layerList}>
        {LAYERS.map((layer) => {
          const isActive = activeLayer === layer.id
          return (
            <button
              key={layer.id}
              onClick={() => onLayerChange(layer.id)}
              style={{
                ...styles.layerBtn,
                ...(isActive ? styles.layerBtnActive : {}),
              }}
            >
              <span style={styles.layerIcon}>{layer.icon}</span>
              <span
                style={{
                  ...styles.layerLabel,
                  ...(isActive ? styles.layerLabelActive : {}),
                }}
              >
                {layer.label.toUpperCase()}
              </span>
            </button>
          )
        })}
      </nav>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Export button */}
      <button style={styles.exportBtn} onClick={onExport}>
        EXPORT DATASET
      </button>

      {/* Documentation link */}
      <button style={styles.docLink}>
        <span style={styles.docIcon}>📄</span>
        DOCUMENTATION
      </button>
    </aside>
  )
}

const styles: Record<string, React.CSSProperties> = {
  sidebar: {
    width: 220,
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    borderRight: '1px solid #e2e8f0',
    padding: '24px 0 16px',
    height: '100%',
    overflowY: 'auto',
  },
  layersHeading: {
    padding: '0 20px 16px',
    borderBottom: '1px solid #e2e8f0',
    marginBottom: 8,
  },
  layersTitle: {
    display: 'block',
    fontSize: 11,
    fontWeight: 700,
    color: '#64748b',
    letterSpacing: '0.8px',
  },
  layersSubtitle: {
    display: 'block',
    fontSize: 11,
    color: '#94a3b8',
    marginTop: 2,
  },
  layerList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    padding: '8px 12px',
  },
  layerBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '10px 12px',
    background: 'none',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'background 0.15s',
  },
  layerBtnActive: {
    backgroundColor: '#eff6ff',
  },
  layerIcon: {
    fontSize: 16,
    flexShrink: 0,
  },
  layerLabel: {
    fontSize: 11,
    fontWeight: 600,
    color: '#64748b',
    letterSpacing: '0.5px',
  },
  layerLabelActive: {
    color: '#1d4ed8',
  },
  exportBtn: {
    margin: '0 16px 8px',
    padding: '12px',
    backgroundColor: '#1e293b',
    color: '#ffffff',
    border: 'none',
    borderRadius: 8,
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: '0.6px',
    cursor: 'pointer',
    transition: 'background 0.15s',
  },
  docLink: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    margin: '0 16px',
    padding: '8px 0',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: 11,
    fontWeight: 600,
    color: '#64748b',
    letterSpacing: '0.5px',
  },
  docIcon: {
    fontSize: 14,
  },
}
