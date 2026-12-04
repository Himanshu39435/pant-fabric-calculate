import { useState } from 'react'
import { useApp, uid } from '../context/AppContext.jsx'
import { Field, Table, useConfirm } from '../components/ui.jsx'
import { averageMeters, totalRatio } from '../utils/calculator.js'
const blank = () => ({ id: uid(), name: '', metersPerPiece: 2, active: true, sizes: [{ name: '', ratio: 10 }] })
export default function Designs() {
  const { data, update, toast } = useApp(); const [ed, setEd] = useState(null); const [ask, dlg] = useConfirm()
  const setSize = (i, k, v) => setEd({ ...ed, sizes: ed.sizes.map((s, j) => (j === i ? { ...s, [k]: v } : s)) })
  const save = () => {
    const names = ed.sizes.map((s) => s.name.trim())
    if (!ed.name.trim()) return toast('Enter a design name.', 'err')
    if (!(Number(ed.metersPerPiece) > 0)) return toast('Meters per piece must be above 0.', 'err')
    if (names.some((n) => !n) || new Set(names).size !== names.length) return toast('Each size needs a unique name.', 'err')
    if (ed.sizes.some((s) => !(Number(s.ratio) >= 0)) || totalRatio({ sizes: ed.sizes.map((s) => ({ ratio: Number(s.ratio) })) }) <= 0) return toast('Ratios must be 0 or more, and the total above 0.', 'err')
    const clean = { ...ed, name: ed.name.trim(), metersPerPiece: Number(ed.metersPerPiece), sizes: ed.sizes.map((s) => ({ name: s.name.trim(), ratio: Number(s.ratio), ...(Number(s.meters) > 0 ? { meters: Number(s.meters) } : {}) })) }
    update((d) => ({ ...d, designs: d.designs.some((x) => x.id === clean.id) ? d.designs.map((x) => (x.id === clean.id ? clean : x)) : [...d.designs, clean] }))
    toast('Design saved.'); setEd(null)
  }
  if (ed) return (<div className="card space-y-3"><h1 className="text-xl font-semibold">{data.designs.some((d) => d.id === ed.id) ? 'Edit design' : 'New design'}</h1>
    <div className="grid gap-3 sm:grid-cols-2"><Field label="Design name"><input className="inp" value={ed.name} onChange={(e) => setEd({ ...ed, name: e.target.value })} /></Field>
      <Field label="Default meters per piece"><input className="inp" type="number" min="0" step="0.01" value={ed.metersPerPiece} onChange={(e) => setEd({ ...ed, metersPerPiece: e.target.value })} /></Field></div>
    <label className="flex items-center gap-2"><input type="checkbox" checked={ed.active} onChange={(e) => setEd({ ...ed, active: e.target.checked })} /> Active</label>
    {ed.sizes.map((s, i) => <div key={i} className="grid grid-cols-[1fr_1fr_1fr_auto] gap-2">
      <input className="inp" placeholder="Size" value={s.name} onChange={(e) => setSize(i, 'name', e.target.value)} />
      <input className="inp" type="number" min="0" placeholder="Ratio" value={s.ratio} onChange={(e) => setSize(i, 'ratio', e.target.value)} />
      <input className="inp" type="number" min="0" step="0.01" placeholder="Meters (optional)" value={s.meters || ''} onChange={(e) => setSize(i, 'meters', e.target.value)} />
      <button className="btn2" disabled={ed.sizes.length < 2} onClick={() => setEd({ ...ed, sizes: ed.sizes.filter((_, j) => j !== i) })}>Remove</button></div>)}
    <div className="text-sm text-slate-500">Total ratio: {ed.sizes.reduce((a, s) => a + (Number(s.ratio) || 0), 0)}</div>
    <div className="flex gap-2"><button className="btn2" onClick={() => setEd({ ...ed, sizes: [...ed.sizes, { name: '', ratio: 0 }] })}>Add size</button><button className="btn" onClick={save}>Save design</button><button className="btn2" onClick={() => setEd(null)}>Cancel</button></div></div>)
  return (<><div className="flex items-center justify-between"><h1 className="text-xl font-semibold">Designs</h1><button className="btn" onClick={() => setEd(blank())}>New design</button></div>
    <Table cols={['Design', 'Sizes (ratio)', 'Avg m/piece', 'Status', '']}>{data.designs.map((d) => <tr key={d.id}>
      <td className="td font-medium">{d.name}</td><td className="td text-sm">{d.sizes.map((s) => `${s.name}:${s.ratio}`).join('  ')}</td>
      <td className="td">{Math.round(averageMeters(d) * 100) / 100}</td><td className="td">{d.active ? 'Active' : 'Inactive'}</td>
      <td className="td whitespace-nowrap"><button className="btn2 !py-1.5" onClick={() => setEd(JSON.parse(JSON.stringify(d)))}>Edit</button>{' '}
        <button className="btn2 !py-1.5" onClick={() => ask(`Delete "${d.name}"? Existing issue records keep their data.`, () => { update((x) => ({ ...x, designs: x.designs.filter((y) => y.id !== d.id) })); toast('Design deleted.') })}>Delete</button></td></tr>)}</Table>{dlg}</>)
}
