import type { ActiveViewData } from '../../types'
import ProgressBar from '../ui/ProgressBar'

interface ActiveViewCardProps {
  data: ActiveViewData
}

export default function ActiveViewCard({ data }: ActiveViewCardProps) {
  return (
    <div style={styles.card}>
      <div style={styles.topRow}>
        <span style={styles.badge}>ACTIVE VIEW</span>
        <button style={styles.infoBtn} title="More information">ℹ️</button>
      </div>

      <h2 style={styles.title}>{data.title}</h2>
      <p style={styles.period}>{data.period}</p>

      <div style={styles.divider} />

      <div style={styles.volumeRow}>
        <span style={styles.volumeLabel}>TOTAL VOLUME</span>
        <span style={styles.volumeValue}>{data.totalVolume}</span>
      </div>

      <div style={{ marginTop: 8 }}>
        <ProgressBar value={data.progress * 100} height={5} />
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    position: 'absolute',
    top: 16,
    left: 16,
    width: 220,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: '14px 16px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
    zIndex: 20,
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    fontSize: 10,
    fontWeight: 700,
    color: '#64748b',
    letterSpacing: '0.8px',
  },
  infoBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: 14,
    padding: 0,
  },
  title: {
    fontSize: 18,
    fontWeight: 700,
    color: '#1e293b',
    margin: 0,
  },
  period: {
    fontSize: 12,
    color: '#64748b',
    margin: '2px 0 0',
  },
  divider: {
    height: 1,
    backgroundColor: '#e2e8f0',
    margin: '10px 0',
  },
  volumeRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  volumeLabel: {
    fontSize: 10,
    fontWeight: 600,
    color: '#94a3b8',
    letterSpacing: '0.5px',
  },
  volumeValue: {
    fontSize: 20,
    fontWeight: 700,
    color: '#1e293b',
  },
}
