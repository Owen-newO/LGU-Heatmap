export default function MapLegend() {
  return (
    <div style={styles.legend}>
      <span style={styles.label}>ARRIVAL DENSITY</span>
      <div style={styles.scaleRow}>
        {SCALE_COLORS.map((color, i) => (
          <div key={i} style={{ ...styles.swatch, backgroundColor: color }} />
        ))}
      </div>
      <div style={styles.scaleLabels}>
        <span>Low</span>
        <span>Peak</span>
      </div>
    </div>
  )
}

const SCALE_COLORS = [
  '#dbeafe',
  '#bfdbfe',
  '#475569',
  '#1d4ed8',
  '#1e3a8a',
]

const styles: Record<string, React.CSSProperties> = {
  legend: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: '10px 14px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    zIndex: 20,
  },
  label: {
    display: 'block',
    fontSize: 10,
    fontWeight: 700,
    color: '#64748b',
    letterSpacing: '0.8px',
    marginBottom: 8,
  },
  scaleRow: {
    display: 'flex',
    gap: 3,
  },
  swatch: {
    width: 28,
    height: 18,
    borderRadius: 4,
  },
  scaleLabels: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: 4,
    fontSize: 10,
    color: '#94a3b8',
    fontWeight: 500,
  },
}
