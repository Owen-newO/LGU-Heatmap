import fs from 'node:fs'

const generated = JSON.parse(fs.readFileSync('.pins.generated.json', 'utf8'))
const currentSrc = fs.readFileSync('src/data/municipalityPins.ts', 'utf8')

// Extract existing explicit entries from the file (so we preserve them).
const currentPins = {}
const bodyMatch = currentSrc.match(/MUNICIPALITY_PINS:[^=]*=\s*\{([\s\S]*?)\n\}/)
if (bodyMatch) {
  const body = bodyMatch[1]
  for (const line of body.split(/\r?\n/)) {
    const m = line.match(/"([^"]+)"\s*:\s*\{\s*top:\s*"([^"]+)"\s*,\s*left:\s*"([^"]+)"\s*\}/)
    if (m) currentPins[m[1]] = { top: m[2], left: m[3] }
  }
}

const merged = { ...generated, ...currentPins } // keep user's values
const keys = Object.keys(merged).sort()

let out = ''
out += 'export type MunicipalityPin = { top: string; left: string }\n\n'
out += `/**\n * Manual municipality label coordinates (percentages) for the map image.\n *\n * - **top/left** are percentages relative to the map container.\n * - Example:\n *   "cebu-city": { top: "55.20%", left: "41.80%" }\n *\n * Tip: Use the in-app **Edit pins** mode to place labels, then copy the JSON\n * and paste it into this object for permanent, version-controlled accuracy.\n */\n`
out += 'export const MUNICIPALITY_PINS: Record<string, MunicipalityPin> = {\n'
for (const k of keys) {
  out += `  "${k}": { top: "${merged[k].top}", left: "${merged[k].left}" },\n`
}
out += '}\n'

fs.writeFileSync('src/data/municipalityPins.ts', out)

