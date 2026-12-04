import { useMemo, useState } from 'react'
import { useApp, uid } from '../context/AppContext.jsx'
import { calculate } from '../utils/calculator.js'
import { Empty, Field } from '../components/ui.jsx'
export default function FabricIssue() {
  const { data, update, toast } = useApp()
  const emps = data.users.filter((u) => u.role === 'employee' && u.active), designs = data.designs.filter((d) => d.active)
  const [emp, setEmp] = useState(''); const [des, setDes] = useState(''); const [fab, setFab] = useState('')
  const design = designs.find((d) => d.id === des)
  const calc = useMemo(() => (design ? calculate(design, fab) : null), [design, fab])
  if (!emps.length || !designs.length) return <Empty title="Add an active employee and design first" hint="You need at least one of each before you can issue fabric." />
  const issue = () => {
    if (!emp || !design) return toast('Select an employee and a design.', 'err')
    if (!calc.valid || calc.total < 1) return toast('Enter fabric that makes at least 1 piece.', 'err')
    update((d) => ({ ...d, issues: [{ id: uid(), date: new Date().toISOString().slice(0, 10), employeeId: emp, designId: design.id, designName: design.name, fabric: Number(fab), total: calc.total, leftover: calc.leftover, targets: calc.targets, done: Object.fromEntries(Object.keys(calc.targets).map((k) => [k, 0])) }, ...d.issues] }))
    toast('Fabric issued.'); setFab('')
  }
  return (<><h1 className="text-xl font-semibold">Issue Fabric</h1>
    <div className="card grid gap-3 sm:grid-cols-3">
      <Field label="Employee"><select className="inp" value={emp} onChange={(e) => setEmp(e.target.value)}><option value="">Select</option>{emps.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}</select></Field>
      <Field label="Design"><select className="inp" value={des} onChange={(e) => setDes(e.target.value)}><option value="">Select</option>{designs.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}</select></Field>
      <Field label="Fabric (meters)"><input className="inp" type="number" min="0" step="0.01" value={fab} onChange={(e) => setFab(e.target.value)} /></Field></div>
    {calc && fab !== '' && (calc.valid ? <div className="card overflow-x-auto"><div className="mb-2 font-medium">{calc.total} pieces · {calc.leftover} m leftover · average {Math.round(calc.avg * 100) / 100} m per piece</div>
      <table className="w-full"><thead><tr>{Object.keys(calc.targets).map((s) => <th key={s} className="th">{s}</th>)}</tr></thead><tbody><tr>{Object.values(calc.targets).map((q, i) => <td key={i} className="td">{q}</td>)}</tr></tbody></table></div>
      : <p className="text-sm text-red-600">Enter a fabric quantity above 0.</p>)}
    <button className="btn" onClick={issue}>Issue fabric</button></>)
}
