import type { RegionalArea } from '../../types'
import ProgressBar from '../ui/ProgressBar'

interface RegionalPerformancePanelProps {
  areas: RegionalArea[]
  analystCount: number
  onExpand: () => void
}

export default function RegionalPerformancePanel({
  areas,
  analystCount,
  onExpand,
}: RegionalPerformancePanelProps) {
  return (
    <div style={styles.panel}>
      {/* Header */}
      <div style={styles.header}>
        <span style={styles.title}>Regional Performance</span>
        <button style={styles.expandBtn} onClick={onExpand}>
          EXPAND VIEW
        </button>
      </div>

      {/* Area rows */}
      <div style={styles.areaList}>
        {areas.map((area) => (
          <div key={area.name} style={styles.areaItem}>
            <div style={styles.areaHeader}>
              <span style={styles.areaName}>{area.name}</span>
              <span style={styles.areaValue}>{area.performance}%</span>
            </div>
            <ProgressBar value={area.performance} height={4} color="#1d4ed8" />
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <div style={styles.avatarGroup}>
          {Array.from({ length: Math.min(analystCount, 3) }).map((_, i) => (
            <div
              key={i}
              style={{
                ...styles.avatar,
                backgroundColor: AVATAR_COLORS[i % AVATAR_COLORS.length],
                marginLeft: i === 0 ? 0 : -8,
              }}
            >
              {String.fromCharCode(65 + i)}
            </div>
          ))}
        </div>
        <span style={styles.analystText}>
          {analystCount} Local Analysts viewing this layer
        </span>
      </div>
    </div>
  )
}

const AVATAR_COLORS = ['#1d4ed8', '#7c3aed', '#db2777']

const styles: Record<string, React.CSSProperties> = {
  panel: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    width: 300,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: '14px 16px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
    zIndex: 20,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 14,
    fontWeight: 700,
    color: '#1e293b',
  },
  expandBtn: {
    background: 'none',
    border: 'none',
    fontSize: 11,
    fontWeight: 700,
    color: '#1d4ed8',
    letterSpacing: '0.4px',
    cursor: 'pointer',
    padding: 0,
  },
  areaList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
  },
  areaItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  areaHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  areaName: {
    fontSize: 13,
    fontWeight: 500,
    color: '#1e293b',
  },
  areaValue: {
    fontSize: 13,
    fontWeight: 700,
    color: '#1d4ed8',
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginTop: 16,
    paddingTop: 12,
    borderTop: '1px solid #e2e8f0',
  },
  avatarGroup: {
    display: 'flex',
    alignItems: 'center',
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: '50%',
    border: '2px solid #fff',
    color: '#fff',
    fontSize: 10,
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  analystText: {
    fontSize: 11,
    color: '#64748b',
  },
}
