interface ProgressBarProps {
  value: number // 0–100
  color?: string
  height?: number
}

export default function ProgressBar({ value, color = '#1d4ed8', height = 4 }: ProgressBarProps) {
  return (
    <div
      style={{
        width: '100%',
        height,
        backgroundColor: '#e2e8f0',
        borderRadius: height,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${Math.min(100, Math.max(0, value))}%`,
          height: '100%',
          backgroundColor: color,
          borderRadius: height,
          transition: 'width 0.4s ease',
        }}
      />
    </div>
  )
}
