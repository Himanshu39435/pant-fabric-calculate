import { calculate } from './calculator.js'
import { defaultDesigns } from '../data/defaultDesigns.js'
let fail = 0
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fail++ }
for (const d of defaultDesigns) {
  for (const [f, exp] of [[100, 50], [500, 250], [101, 50], [0, 0], [-5, 0], ['abc', 0]]) {
    const r = calculate(d, f), sum = Object.values(r.targets).reduce((a, b) => a + b, 0)
    ok(r.total === exp && sum === r.total && r.used <= Math.max(Number(f) || 0, 0), `${d.name}: ${f} m -> ${r.total} pcs (expected ${exp}), size sum ${sum}, leftover ${r.leftover} m`)
  }
}
console.log('Flex Pant 100 m:', JSON.stringify(calculate(defaultDesigns[0], 100).targets))
process.exit(fail ? 1 : 0)
