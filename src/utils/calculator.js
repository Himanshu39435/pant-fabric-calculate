const EPS = 1e-9
const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0)
export const sizeMeters = (design, s) => (num(s.meters) > 0 ? num(s.meters) : num(design.metersPerPiece))
export const totalRatio = (d) => d.sizes.reduce((a, s) => a + num(s.ratio), 0)
export function averageMeters(d) {
  const t = totalRatio(d)
  return t > 0 ? d.sizes.reduce((a, s) => a + num(s.ratio) * sizeMeters(d, s), 0) / t : 0
}
export function calculate(design, fabricGiven) {
  const fabric = num(fabricGiven), avg = averageMeters(design), tr = totalRatio(design)
  const empty = { valid: false, fabric, avg, total: 0, targets: {}, used: 0, leftover: Math.max(fabric, 0) }
  if (fabric <= 0 || avg <= 0 || tr <= 0) return empty
  const used = (t) => t.reduce((a, x) => a + x.q * x.m, 0)
  let total = Math.floor(fabric / avg + EPS), rows
  for (;;) {
    rows = design.sizes.map((s) => {
      const exact = (total * num(s.ratio)) / tr
      return { name: s.name, q: Math.floor(exact + EPS), r: exact - Math.floor(exact + EPS), m: sizeMeters(design, s) }
    })
    let rest = total - rows.reduce((a, x) => a + x.q, 0)
    ;[...rows].sort((a, b) => b.r - a.r).forEach((x) => { if (rest > 0) { x.q++; rest-- } })
    if (used(rows) <= fabric + EPS || total === 0) break
    total--
  }
  const u = used(rows)
  return { valid: true, fabric, avg, total, targets: Object.fromEntries(rows.map((x) => [x.name, x.q])),
    used: u, leftover: Math.max(0, Math.round((fabric - u) * 1e6) / 1e6) }
}
