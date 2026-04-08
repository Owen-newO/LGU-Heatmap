import { useEffect, useMemo, useRef, useState } from 'react'
import type { Municipality } from '../../types'
import { MUNICIPALITY_PINS } from '../../data/municipalityPins'

// Drop your Cebu map image into public/images/cebu-map.png
// The clickable hit areas below are positioned over municipality regions
// using percentage-based coordinates relative to the image dimensions.

interface HitArea {
  id: string
  label: string
  // percentage-based position & size relative to the map image
  top: string
  left: string
  width: string
  height: string
}

const HIT_AREAS: HitArea[] = [
  { id: 'cebu-city',  label: 'Cebu City',       top: '48%', left: '28%', width: '20%', height: '14%' },
  { id: 'mandaue',   label: 'Mandaue City',     top: '38%', left: '32%', width: '16%', height: '10%' },
  { id: 'lapu-lapu', label: 'Lapu-Lapu City',   top: '38%', left: '52%', width: '18%', height: '12%' },
  { id: 'talisay',   label: 'Talisay City',     top: '60%', left: '24%', width: '18%', height: '10%' },
  { id: 'danao',     label: 'Danao City',        top: '20%', left: '34%', width: '16%', height: '10%' },
]

type LabelPin = {
  id: string
  top: string // percent
  left: string // percent
}

type PinMap = Record<string, { top: string; left: string }>

const PINS_STORAGE_KEY = 'lgu-heatmap:cebu:pins:v2'

function hash01(input: string) {
  let h = 2166136261
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return ((h >>> 0) % 10000) / 10000
}

function autoPins(ids: string[]): LabelPin[] {
  // cebumap2.png is a raster image (no shapes). We approximate label positions
  // in a Cebu-ish band so labels are spread across the island.
  const placed: { x: number; y: number }[] = []
  const pins: LabelPin[] = []

  // Tuned for the landscape dashboard map
  const minX = 28
  const maxX = 62
  const minY = 8
  const maxY = 92

  function candidate(id: string, k: number) {
    const a = hash01(`${id}::a::${k}`)
    const b = hash01(`${id}::b::${k}`)
    const y = minY + (maxY - minY) * a
    // centerline slight curve + noise, to resemble Cebu island column
    const center = 45 + 6 * Math.sin((y / 100) * Math.PI * 1.6)
    const spread = 7 + 6 * Math.cos((y / 100) * Math.PI)
    const x = Math.min(maxX, Math.max(minX, center + (b - 0.5) * spread * 2))
    return { x, y }
  }

  function dist2(a: { x: number; y: number }, b: { x: number; y: number }) {
    const dx = a.x - b.x
    const dy = a.y - b.y
    return dx * dx + dy * dy
  }

  for (const id of ids) {
    let best = candidate(id, 0)
    let bestScore = -Infinity

    for (let k = 0; k < 30; k++) {
      const c = candidate(id, k)
      const nearest = placed.length
        ? Math.min(...placed.map((p) => dist2(p, c)))
        : 9999
      const edgePenalty =
        Math.abs(c.x - 45) * 0.2 +
        (c.y < 12 || c.y > 88 ? 1.5 : 0) +
        (c.x < 30 || c.x > 60 ? 1.5 : 0)
      const score = nearest - edgePenalty
      if (score > bestScore) {
        bestScore = score
        best = c
      }
    }

    placed.push(best)
    pins.push({
      id,
      left: `${best.x.toFixed(2)}%`,
      top: `${best.y.toFixed(2)}%`,
    })
  }

  return pins
}

function loadPinMap(): PinMap | null {
  try {
    const raw = localStorage.getItem(PINS_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== 'object') return null
    return parsed as PinMap
  } catch {
    return null
  }
}

function savePinMap(map: PinMap) {
  localStorage.setItem(PINS_STORAGE_KEY, JSON.stringify(map))
}

interface MapViewProps {
  municipalities: Municipality[]
  selectedId: string | null
  onSelectMunicipality: (id: string) => void
}

export default function MapView({ municipalities, selectedId, onSelectMunicipality }: MapViewProps) {
  const [imgError, setImgError] = useState(false)
  const [query, setQuery] = useState('')
  const [editPins, setEditPins] = useState(false)
  const [activePinId, setActivePinId] = useState<string | null>(null)
  const [showReference, setShowReference] = useState(false)
  const [referenceOpacity, setReferenceOpacity] = useState(0.55)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const dragRef = useRef<{ id: string; pointerId: number; moved: boolean } | null>(null)

  const filteredMunicipalities = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return municipalities
    return municipalities.filter((m) => m.name.toLowerCase().includes(q))
  }, [municipalities, query])

  const auto = useMemo(() => {
    const ids = municipalities.map((m) => m.id).sort()
    return autoPins(ids)
  }, [municipalities])

  const [pinMap, setPinMap] = useState<PinMap>({})

  useEffect(() => {
    const saved = loadPinMap()
    if (saved) setPinMap(saved)
  }, [])

  const pins = useMemo(() => {
    const mapFromAuto: PinMap = {}
    for (const p of auto) mapFromAuto[p.id] = { top: p.top, left: p.left }
    return {
      ...mapFromAuto,
      ...MUNICIPALITY_PINS,
      ...pinMap,
    }
  }, [auto, pinMap])

  function setPin(id: string, top: string, left: string) {
    setPinMap((prev) => {
      const next = { ...prev, [id]: { top, left } }
      savePinMap(next)
      return next
    })
  }

  const activePin = useMemo(() => {
    if (!activePinId) return null
    return municipalities.find((m) => m.id === activePinId) ?? null
  }, [activePinId, municipalities])

  const remainingToPlaceCount = useMemo(() => {
    return municipalities.filter((m) => !pinMap[m.id]).length
  }, [municipalities, pinMap])

  const pinsJson = useMemo(() => JSON.stringify(pinMap, null, 2), [pinMap])

  return (
    <div style={styles.mapContainer}>
      {/* Main background gradient */}
      <div style={styles.bg} />

      <div
        style={styles.mapStage}
        ref={stageRef}
        onClick={(e) => {
          if (!editPins) return
          if (!activePinId) return
          const el = stageRef.current
          if (!el) return
          const r = el.getBoundingClientRect()
          const x = Math.min(0.99, Math.max(0.01, (e.clientX - r.left) / r.width))
          const y = Math.min(0.99, Math.max(0.01, (e.clientY - r.top) / r.height))
          setPin(activePinId, `${(y * 100).toFixed(2)}%`, `${(x * 100).toFixed(2)}%`)
        }}
      >
        {/* Cebu map image */}
        {!imgError ? (
          <img
            src="/images/cebumap2.png"
            alt="Cebu Province map"
            style={styles.mapImage}
            onError={() => setImgError(true)}
            draggable={false}
          />
        ) : (
          <div style={styles.fallback}>
            <span style={styles.fallbackText}>📍 Place cebumap2.png in public/images/</span>
          </div>
        )}

        {/* Reference overlay (for accurate pin placement) */}
        {editPins && showReference && !imgError && (
          <img
            src="/images/Cebumap.png"
            alt=""
            aria-hidden="true"
            style={{ ...styles.referenceOverlay, opacity: referenceOpacity }}
            draggable={false}
          />
        )}

        <div style={styles.pinTools}>
          <button
            onClick={() => setEditPins((v) => !v)}
            style={{ ...styles.toolBtn, backgroundColor: editPins ? 'rgba(30,58,138,0.9)' : 'rgba(255,255,255,0.82)', color: editPins ? '#fff' : '#0f172a' }}
            title="Toggle pin editing (drag labels to correct positions)"
          >
            {editPins ? 'Done' : 'Edit pins'}
          </button>
          {editPins && (
            <button
              onClick={() => setShowReference((v) => !v)}
              style={{ ...styles.toolBtn, backgroundColor: showReference ? 'rgba(30,58,138,0.9)' : 'rgba(255,255,255,0.82)', color: showReference ? '#fff' : '#0f172a' }}
              title="Toggle reference overlay (Cebumap.png)"
            >
              {showReference ? 'Hide ref' : 'Show ref'}
            </button>
          )}
          {editPins && showReference && (
            <label style={styles.opacityPill} title="Reference opacity">
              <span style={{ fontWeight: 900 }}>Opacity</span>
              <input
                type="range"
                min={0.1}
                max={0.95}
                step={0.05}
                value={referenceOpacity}
                onChange={(e) => setReferenceOpacity(Number(e.target.value))}
                style={{ width: 110 }}
              />
            </label>
          )}
          {editPins && (
            <div style={styles.activePinPill} title="Select a municipality from the list, then click on the map to place it">
              {activePin ? `Placing: ${activePin.name}` : 'Pick a municipality → click map'}
            </div>
          )}
          {editPins && (
            <button
              onClick={() => {
                const next = municipalities.find((m) => !pinMap[m.id]) ?? municipalities[0]
                setActivePinId(next?.id ?? null)
              }}
              style={{ ...styles.toolBtn, backgroundColor: 'rgba(255,255,255,0.82)', color: '#0f172a' }}
              title="Jump to next municipality without a saved position"
            >
              Next ({remainingToPlaceCount})
            </button>
          )}
          {editPins && (
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(pinsJson)
                  alert('Copied pins JSON. Paste it into src/data/municipalityPins.ts')
                } catch {
                  alert('Copy failed. Open devtools and copy from console: JSON is in pinMap state.')
                }
              }}
              style={{ ...styles.toolBtn, backgroundColor: 'rgba(255,255,255,0.82)', color: '#0f172a' }}
              title="Copy current pin coordinates as JSON (paste into municipalityPins.ts)"
            >
              Copy JSON
            </button>
          )}
          <button
            onClick={() => {
              setPinMap({})
              try {
                localStorage.removeItem(PINS_STORAGE_KEY)
              } catch {}
            }}
            style={{ ...styles.toolBtn, backgroundColor: 'rgba(255,255,255,0.82)', color: '#0f172a' }}
            title="Reset all label positions"
          >
            Reset
          </button>
        </div>

        {/* Invisible clickable hit areas overlaid on the image */}
        {HIT_AREAS.map((area) => {
          const isSelected = selectedId === area.id
          return (
            <button
              key={area.id}
              title={area.label}
              onClick={() => onSelectMunicipality(area.id)}
              style={{
                ...styles.hitArea,
                top: area.top,
                left: area.left,
                width: area.width,
                height: area.height,
                outline: isSelected ? '2px solid rgba(255,255,255,0.9)' : 'none',
                backgroundColor: isSelected
                  ? 'rgba(255,255,255,0.15)'
                  : 'transparent',
              }}
            />
          )
        })}

        {/* Municipality labels scattered on the map (clickable) */}
        {municipalities.map((m) => {
          const isSelected = selectedId === m.id
          const pin = pins[m.id]
          if (!pin) return null
          return (
            <button
              key={`label-${m.id}`}
              title={m.name}
              onClick={() => {
                if (dragRef.current?.moved) return
                if (editPins) {
                  setActivePinId(m.id)
                  return
                }
                onSelectMunicipality(m.id)
              }}
              onPointerDown={(e) => {
                if (!editPins) return
                const el = stageRef.current
                if (!el) return
                dragRef.current = { id: m.id, pointerId: e.pointerId, moved: false }
                ;(e.currentTarget as HTMLButtonElement).setPointerCapture(e.pointerId)
              }}
              onPointerMove={(e) => {
                if (!editPins) return
                const drag = dragRef.current
                if (!drag || drag.id !== m.id || drag.pointerId !== e.pointerId) return
                const el = stageRef.current
                if (!el) return
                const r = el.getBoundingClientRect()
                const x = Math.min(0.99, Math.max(0.01, (e.clientX - r.left) / r.width))
                const y = Math.min(0.99, Math.max(0.01, (e.clientY - r.top) / r.height))
                drag.moved = true
                setPin(m.id, `${(y * 100).toFixed(2)}%`, `${(x * 100).toFixed(2)}%`)
              }}
              onPointerUp={(e) => {
                const drag = dragRef.current
                if (drag?.pointerId === e.pointerId) dragRef.current = null
              }}
              style={{
                ...styles.muniLabel,
                top: pin.top,
                left: pin.left,
                backgroundColor: isSelected ? 'rgba(30, 58, 138, 0.85)' : 'rgba(255,255,255,0.82)',
                color: isSelected ? '#ffffff' : '#0f172a',
                borderColor: isSelected ? 'rgba(255,255,255,0.55)' : 'rgba(15, 23, 42, 0.18)',
                cursor: editPins ? 'grab' : 'pointer',
                outline: editPins ? '1px dashed rgba(15, 23, 42, 0.22)' : 'none',
                opacity: editPins && activePinId && activePinId !== m.id ? 0.55 : 1,
              }}
            >
              {m.name}
            </button>
          )
        })}

        {/* Municipality list (all LGUs clickable) */}
        <div style={styles.muniPanel} aria-label="Municipalities">
          <div style={styles.muniPanelHeader}>
            <div style={styles.muniPanelTitle}>Municipalities</div>
            <div style={styles.muniPanelHeaderRight}>
              <button
                onClick={() => setEditPins((v) => !v)}
                style={{
                  ...styles.miniToolBtn,
                  backgroundColor: editPins ? 'rgba(30,58,138,0.9)' : 'rgba(255,255,255,0.82)',
                  color: editPins ? '#fff' : '#0f172a',
                }}
                title="Edit municipality label positions"
              >
                {editPins ? 'Done' : 'Edit pins'}
              </button>
              <div style={styles.muniPanelCount}>{municipalities.length}</div>
            </div>
          </div>
          {editPins && (
            <div style={styles.miniToolsRow}>
              <button
                onClick={() => setShowReference((v) => !v)}
                style={{
                  ...styles.miniToolBtn,
                  backgroundColor: showReference ? 'rgba(30,58,138,0.9)' : 'rgba(255,255,255,0.82)',
                  color: showReference ? '#fff' : '#0f172a',
                }}
                title="Toggle reference overlay (Cebumap.png)"
              >
                {showReference ? 'Hide ref' : 'Show ref'}
              </button>
              <button
                onClick={() => {
                  const next = municipalities.find((m) => !pinMap[m.id]) ?? municipalities[0]
                  setActivePinId(next?.id ?? null)
                }}
                style={styles.miniToolBtn}
                title="Jump to next municipality without a saved position"
              >
                Next ({remainingToPlaceCount})
              </button>
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(pinsJson)
                    alert('Copied pins JSON. Paste it into src/data/municipalityPins.ts')
                  } catch {
                    alert('Copy failed.')
                  }
                }}
                style={styles.miniToolBtn}
                title="Copy current pin coordinates as JSON"
              >
                Copy JSON
              </button>
              <button
                onClick={() => {
                  setPinMap({})
                  try {
                    localStorage.removeItem(PINS_STORAGE_KEY)
                  } catch {}
                }}
                style={styles.miniToolBtn}
                title="Reset all saved (browser) positions"
              >
                Reset
              </button>
            </div>
          )}
          {editPins && showReference && (
            <label style={styles.opacityRow} title="Reference opacity">
              <span style={styles.opacityLabel}>Reference opacity</span>
              <input
                type="range"
                min={0.1}
                max={0.95}
                step={0.05}
                value={referenceOpacity}
                onChange={(e) => setReferenceOpacity(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </label>
          )}
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search…"
            style={styles.muniSearch}
          />
          <div style={styles.muniList}>
            {filteredMunicipalities.map((m) => {
              const isSelected = selectedId === m.id
              const isActive = editPins && activePinId === m.id
              const isPlaced = Boolean(pinMap[m.id])
              return (
                <button
                  key={m.id}
                  onClick={() => {
                    if (editPins) {
                      setActivePinId(m.id)
                      return
                    }
                    onSelectMunicipality(m.id)
                  }}
                  style={{
                    ...styles.muniBtn,
                    backgroundColor: isActive
                      ? 'rgba(30, 58, 138, 0.16)'
                      : isSelected
                        ? 'rgba(30, 58, 138, 0.12)'
                        : 'rgba(255,255,255,0.82)',
                    borderColor: isActive
                      ? 'rgba(30, 58, 138, 0.55)'
                      : isSelected
                        ? 'rgba(30, 58, 138, 0.35)'
                        : 'rgba(15, 23, 42, 0.12)',
                  }}
                >
                  <span style={styles.muniName}>{m.name}</span>
                  <span style={styles.muniType}>
                    {m.type}{editPins ? (isPlaced ? ' • placed' : ' • not placed') : ''}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  mapContainer: {
    position: 'absolute',
    inset: 0,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  bg: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 30%, #7dd3fc 60%, #0ea5e9 100%)',
  },
  mapImage: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    objectPosition: 'center',
    userSelect: 'none',
  },
  referenceOverlay: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    objectPosition: 'center',
    pointerEvents: 'none',
    userSelect: 'none',
    mixBlendMode: 'multiply',
  },
  mapStage: {
    position: 'relative',
    width: 'min(1400px, 140vw)',
    aspectRatio: '16 / 9',
    maxHeight: '78vh',
    borderRadius: 16,
    overflow: 'hidden',
  },
  fallback: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackText: {
    fontSize: 14,
    color: '#1e3a8a',
    fontWeight: 600,
    backgroundColor: 'rgba(255,255,255,0.7)',
    padding: '10px 18px',
    borderRadius: 8,
  },
  hitArea: {
    position: 'absolute',
    border: 'none',
    borderRadius: 4,
    cursor: 'pointer',
    transition: 'background 0.15s, outline 0.15s',
  },
  muniPanel: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 280,
    maxHeight: 'calc(100% - 28px)',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    padding: 12,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.55)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 14px 34px rgba(2, 6, 23, 0.15)',
  },
  muniPanelHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  muniPanelHeaderRight: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  muniPanelTitle: {
    fontSize: 12,
    fontWeight: 800,
    color: '#0f172a',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
  },
  muniPanelCount: {
    fontSize: 12,
    fontWeight: 700,
    color: '#1e3a8a',
    backgroundColor: 'rgba(219, 234, 254, 0.9)',
    border: '1px solid rgba(30, 58, 138, 0.18)',
    padding: '2px 8px',
    borderRadius: 999,
  },
  miniToolsRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
  },
  miniToolBtn: {
    borderRadius: 10,
    border: '1px solid rgba(15, 23, 42, 0.12)',
    padding: '7px 9px',
    fontSize: 12,
    fontWeight: 800,
    cursor: 'pointer',
    backgroundColor: 'rgba(255,255,255,0.82)',
  },
  opacityRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    paddingTop: 2,
  },
  opacityLabel: {
    fontSize: 12,
    fontWeight: 800,
    color: '#0f172a',
  },
  muniSearch: {
    width: '100%',
    borderRadius: 10,
    border: '1px solid rgba(15, 23, 42, 0.12)',
    padding: '9px 10px',
    fontSize: 13,
    outline: 'none',
    backgroundColor: 'rgba(255,255,255,0.88)',
  },
  muniList: {
    overflow: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    paddingRight: 2,
  },
  muniBtn: {
    borderRadius: 12,
    border: '1px solid rgba(15, 23, 42, 0.12)',
    padding: '10px 10px',
    textAlign: 'left',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    transition: 'transform 0.06s, background 0.15s, border 0.15s',
  },
  muniName: {
    fontSize: 13,
    fontWeight: 800,
    color: '#0f172a',
    lineHeight: 1.1,
  },
  muniType: {
    fontSize: 11,
    fontWeight: 700,
    color: '#334155',
    opacity: 0.9,
  },
  muniLabel: {
    position: 'absolute',
    transform: 'translate(-50%, -50%)',
    borderRadius: 999,
    border: '1px solid rgba(15, 23, 42, 0.18)',
    padding: '4px 8px',
    fontSize: 11,
    fontWeight: 800,
    letterSpacing: '0.2px',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    boxShadow: '0 8px 18px rgba(2, 6, 23, 0.12)',
    maxWidth: 180,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    userSelect: 'none',
  },
  pinTools: {
    position: 'absolute',
    top: 14,
    left: 14,
    display: 'flex',
    gap: 8,
    zIndex: 5,
  },
  toolBtn: {
    borderRadius: 12,
    border: '1px solid rgba(15, 23, 42, 0.18)',
    padding: '8px 10px',
    fontSize: 12,
    fontWeight: 800,
    cursor: 'pointer',
    backdropFilter: 'blur(8px)',
    boxShadow: '0 12px 28px rgba(2, 6, 23, 0.14)',
  },
  opacityPill: {
    alignSelf: 'center',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    borderRadius: 999,
    border: '1px solid rgba(15, 23, 42, 0.12)',
    padding: '7px 10px',
    fontSize: 12,
    color: '#0f172a',
    backgroundColor: 'rgba(255,255,255,0.72)',
    backdropFilter: 'blur(8px)',
    boxShadow: '0 12px 28px rgba(2, 6, 23, 0.12)',
  },
  activePinPill: {
    alignSelf: 'center',
    borderRadius: 999,
    border: '1px solid rgba(15, 23, 42, 0.12)',
    padding: '7px 10px',
    fontSize: 12,
    fontWeight: 800,
    color: '#0f172a',
    backgroundColor: 'rgba(255,255,255,0.72)',
    backdropFilter: 'blur(8px)',
    boxShadow: '0 12px 28px rgba(2, 6, 23, 0.12)',
    maxWidth: 260,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
}
