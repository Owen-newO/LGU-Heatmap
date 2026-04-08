export type MunicipalityPin = { top: string; left: string }

/**
 * Manual municipality label coordinates (percentages) for the map image.
 *
 * - **top/left** are percentages relative to the map container.
 * - Example:
 *   "cebu-city": { top: "55.20%", left: "41.80%" }
 *
 * Tip: Use the in-app **Edit pins** mode to place labels, then copy the JSON
 * and paste it into this object for permanent, version-controlled accuracy.
 */
export const MUNICIPALITY_PINS: Record<string, MunicipalityPin> = {
  "alcantara": { top: "69.29%", left: "44.94%" },
  "alcoy": { top: "8.68%", left: "37.74%" },
  "alegria": { top: "36.94%", left: "57.08%" },
  "aloguinsan": { top: "89.46%", left: "38.98%" },
  "argao": { top: "14.96%", left: "56.92%" },
  "asturias": { top: "45.46%", left: "41.68%" },
  "badian": { top: "22.64%", left: "42.80%" },
  "balamban": { top: "58.15%", left: "44.46%" },
  "bantayan": { top: "34.24%", left: "44.58%" },
  "barili": { top: "52.65%", left: "53.02%" },
  "bogo-city": { top: "79.00%", left: "38.69%" },
  "boljoon": { top: "26.26%", left: "53.01%" },
  "borbon": { top: "10.29%", left: "45.28%" },
  "carcar-city": { top: "40.78%", left: "48.50%" },
  "carmen": { top: "44.03%", left: "56.47%" },
  "catmon": { top: "75.45%", left: "43.81%" },
  "cebu-city": { top: "18.59%", left: "47.24%" },
  "compostela": { top: "16.48%", left: "39.57%" },
  "consolacion": { top: "50.93%", left: "44.95%" },
  "cordova": { top: "23.07%", left: "58.33%" },
  "daanbantayan": { top: "63.72%", left: "46.11%" },
  "dalaguete": { top: "59.14%", left: "50.59%" },
  "danao-city": { top: "33.70%", left: "51.71%" },
  "dumanjug": { top: "62.28%", left: "40.41%" },
  "ginatilan": { top: "28.81%", left: "61.19%" },
  "lapu-lapu-city": { top: "27.45%", left: "47.49%" },
  "liloan": { top: "14.41%", left: "50.19%" },
  "madridejos": { top: "84.06%", left: "40.53%" },
  "malabuyoc": { top: "45.79%", left: "46.83%" },
  "mandaue-city": { top: "18.95%", left: "53.60%" },
  "medellin": { top: "39.25%", left: "42.83%" },
  "minglanilla": { top: "30.03%", left: "44.32%" },
  "moalboal": { top: "54.20%", left: "47.94%" },
  "naga-city": { top: "72.83%", left: "39.79%" },
  "oslob": { top: "53.43%", left: "42.04%" },
  "pilar": { top: "22.13%", left: "51.50%" },
  "pinamungajan": { top: "14.85%", left: "44.66%" },
  "poro": { top: "29.85%", left: "56.42%" },
  "ronda": { top: "39.79%", left: "53.34%" },
  "samboan": { top: "67.98%", left: "40.71%" },
  "san-fernando": { top: "9.83%", left: "49.51%" },
  "san-francisco": { top: "12.33%", left: "54.24%" },
  "san-remigio": { top: "47.71%", left: "51.35%" },
  "santa-fe": { top: "11.65%", left: "41.11%" },
  "santander": { top: "43.70%", left: "51.58%" },
  "sibonga": { top: "22.43%", left: "39.16%" },
  "sogod": { top: "26.87%", left: "41.65%" },
  "tabogon": { top: "19.59%", left: "42.07%" },
  "tabuelan": { top: "58.20%", left: "47.94%" },
  "talisay-city": { top: "77.76%", left: "41.74%" },
  "toledo-city": { top: "8.49%", left: "53.91%" },
  "tuburan": { top: "23.99%", left: "47.36%" },
  "tudela": { top: "29.73%", left: "52.64%" },
}
