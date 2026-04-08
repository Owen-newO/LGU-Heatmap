interface SparklineChartProps {
  points: number[]
  width?: number
  height?: number
  color?: string
}

export default function SparklineChart({
  points,
  width = 80,
  height = 40,
  color = '#1d4ed8',
}: SparklineChartProps) {
  if (points.length < 2) return null

  const min = Math.min(...points)
  const max = Math.max(...points)
  const range = max - min || 1

  const coords = points.map((p, i) => {
    const x = (i / (points.length - 1)) * width
    const y = height - ((p - min) / range) * height
    return `${x},${y}`
  })

  const pathD = coords.reduce((acc, coord, i) => {
    return i === 0 ? `M ${coord}` : `${acc} L ${coord}`
  }, '')

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} overflow="visible">
      <path d={pathD} fill="none" stroke={color} strokeWidth={1.5} strokeLinejoin="round" />
    </svg>
  )
}
