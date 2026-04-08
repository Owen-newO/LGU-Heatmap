import fs from 'node:fs'
import path from 'node:path'

function makeId(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

function hash01(input) {
  let h = 2166136261
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return ((h >>> 0) % 10000) / 10000
}

function autoPins(ids) {
  const placed = []
  const pins = []
  const minX = 28
  const maxX = 62
  const minY = 8
  const maxY = 92

  function candidate(id, k) {
    const a = hash01(`${id}::a::${k}`)
    const b = hash01(`${id}::b::${k}`)
    const y = minY + (maxY - minY) * a
    const center = 45 + 6 * Math.sin((y / 100) * Math.PI * 1.6)
    const spread = 7 + 6 * Math.cos((y / 100) * Math.PI)
    const x = Math.min(maxX, Math.max(minX, center + (b - 0.5) * spread * 2))
    return { x, y }
  }

  function dist2(a, b) {
    const dx = a.x - b.x
    const dy = a.y - b.y
    return dx * dx + dy * dy
  }

  for (const id of ids) {
    let best = candidate(id, 0)
    let bestScore = -Infinity

    for (let k = 0; k < 30; k++) {
      const c = candidate(id, k)
      const nearest = placed.length ? Math.min(...placed.map((p) => dist2(p, c))) : 9999
      const edgePenalty =
        Math.abs(c.x - 45) * 0.2 + (c.y < 12 || c.y > 88 ? 1.5 : 0) + (c.x < 30 || c.x > 60 ? 1.5 : 0)
      const score = nearest - edgePenalty
      if (score > bestScore) {
        bestScore = score
        best = c
      }
    }

    placed.push(best)
    pins.push([
      id,
      {
        top: `${best.y.toFixed(2)}%`,
        left: `${best.x.toFixed(2)}%`,
      },
    ])
  }

  return Object.fromEntries(pins)
}

const mockDataPath = path.join(process.cwd(), 'src', 'data', 'mockData.ts')
const src = fs.readFileSync(mockDataPath, 'utf8')
const matches = [...src.matchAll(/makeMunicipality\('([^']+)'\s*,\s*'([^']+)'\)/g)]
const names = matches.map((m) => m[1])
const ids = names.map(makeId).sort()
const pinMap = autoPins(ids)
const out = JSON.stringify(pinMap, null, 2)

// Write as UTF-8 (PowerShell redirection writes UTF-16 by default).
fs.writeFileSync(path.join(process.cwd(), '.pins.generated.json'), out, 'utf8')
process.stdout.write(out)

