import type { Municipality } from '../../types'
import MetricRow from '../ui/MetricRow'
import SparklineChart from '../ui/SparklineChart'
import { sparklinePoints } from '../../data/mockData'

interface CityInfoPopupProps {
  municipality: Municipality
  onClose: () => void
  onViewProfile: (id: string) => void
}

export default function CityInfoPopup({ municipality, onClose, onViewProfile }: CityInfoPopupProps) {
  const isPositive = municipality.densityChange >= 0

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.popup} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={styles.header}>
          <div>
            <h2 style={styles.cityName}>{municipality.name}</h2>
            <p style={styles.cityType}>{municipality.type.toUpperCase()}</p>
          </div>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {/* Body */}
        <div style={styles.body}>
          {/* Density + Sparkline */}
          <div style={styles.densityRow}>
            <div>
              <span style={styles.densityLabel}>DENSITY</span>
              <div style={styles.densityValue}>
                {(municipality.density / 1000).toFixed(1)}k
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                <span style={{ color: isPositive ? '#22c55e' : '#ef4444', fontSize: 12 }}>
                  {isPositive ? '↑' : '↓'}
                </span>
                <span style={{ ...styles.changeText, color: isPositive ? '#22c55e' : '#ef4444' }}>
                  {isPositive ? '+' : ''}{municipality.densityChange}%
                </span>
              </div>
            </div>
            <SparklineChart points={sparklinePoints} width={90} height={44} color="#1d4ed8" />
          </div>

          {/* Metrics */}
          <div style={{ marginTop: 12 }}>
            <MetricRow
              icon="🛏️"
              iconBg="#dbeafe"
              label="Hotels Capacity"
              subLabel={`${municipality.hotelsCapacity}% Occupancy`}
              onClick={() => {}}
            />
            <MetricRow
              icon="🚗"
              iconBg="#fee2e2"
              label="Traffic Index"
              subLabel={`${municipality.trafficIndex} - ${municipality.trafficDelay}`}
              onClick={() => {}}
            />
          </div>

          {/* CTA */}
          <button
            style={styles.profileBtn}
            onClick={() => onViewProfile(municipality.id)}
          >
            VIEW FULL LGU PROFILE
          </button>
        </div>
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'absolute',
    inset: 0,
    zIndex: 50,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  popup: {
    width: 300,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: '16px 16px 14px',
    backgroundColor: '#1e3a8a',
  },
  cityName: {
    margin: 0,
    fontSize: 18,
    fontWeight: 700,
    color: '#ffffff',
  },
  cityType: {
    margin: '2px 0 0',
    fontSize: 10,
    fontWeight: 600,
    color: '#93c5fd',
    letterSpacing: '0.5px',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: '#93c5fd',
    fontSize: 16,
    cursor: 'pointer',
    padding: '0 0 4px 8px',
    lineHeight: 1,
  },
  body: {
    padding: '16px',
  },
  densityRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  densityLabel: {
    fontSize: 10,
    fontWeight: 600,
    color: '#94a3b8',
    letterSpacing: '0.8px',
  },
  densityValue: {
    fontSize: 30,
    fontWeight: 700,
    color: '#1e293b',
    lineHeight: 1.1,
    marginTop: 2,
  },
  changeText: {
    fontSize: 12,
    fontWeight: 600,
  },
  profileBtn: {
    marginTop: 16,
    width: '100%',
    padding: '12px',
    backgroundColor: '#f1f5f9',
    border: 'none',
    borderRadius: 8,
    fontSize: 11,
    fontWeight: 700,
    color: '#1d4ed8',
    letterSpacing: '0.6px',
    cursor: 'pointer',
    transition: 'background 0.15s',
  },
}
