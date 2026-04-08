interface MetricRowProps {
  icon: React.ReactNode
  iconBg: string
  label: string
  subLabel: string
  onClick?: () => void
}

export default function MetricRow({ icon, iconBg, label, subLabel, onClick }: MetricRowProps) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        width: '100%',
        padding: '10px 0',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        textAlign: 'left',
        borderBottom: '1px solid #e2e8f0',
      }}
    >
      <span
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          backgroundColor: iconBg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          fontSize: 16,
        }}
      >
        {icon}
      </span>
      <span style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#1e293b' }}>{label}</div>
        <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{subLabel}</div>
      </span>
      <span style={{ color: '#94a3b8', fontSize: 12 }}>›</span>
    </button>
  )
}
