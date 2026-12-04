import { useState } from 'react'
import { useApp, uid } from '../context/AppContext.jsx'
import { Empty, Field } from '../components/ui.jsx'
export default function ProductionEntry() {
  const { user, data, update, toast } = useApp()
  const mine = data.issues.filter((i) => i.employeeId === user.id)
  const [id, setId] = useState(''); const [q, setQ] = useState({})
  const issue = mine.find((i) => i.id === id)
  if (!mine.length) return <Empty title="No fabric assigned yet" hint="You can enter production once the owner issues fabric to you." />
  const save = () => {
    const add = Object.fromEntries(Object.keys(issue.targets).map((s) => [s, q[s] === '' || q[s] == null ? 0 : Number(q[s])]))
    for (const s of Object.keys(add)) {
      if (!Number.isInteger(add[s]) || add[s] < 0) return toast(`${s}: enter a whole number, 0 or more.`, 'err')
      if ((issue.done[s] || 0) + add[s] > issue.targets[s]) return toast(`${s}: only ${issue.targets[s] - (issue.done[s] || 0)} pieces remaining.`, 'err')
    }
    if (!Object.values(add).some((v) => v > 0)) return toast('Enter at least one completed quantity.', 'err')
    update((d) => ({ ...d,
      issues: d.issues.map((i) => (i.id === issue.id ? { ...i, done: Object.fromEntries(Object.keys(i.targets).map((s) => [s, (i.done[s] || 0) + add[s]])) } : i)),
      productions: [{ id: uid(), issueId: issue.id, employeeId: user.id, designName: issue.designName, date: new Date().toISOString().slice(0, 10), entries: add }, ...d.productions] }))
    toast('Production saved.'); setQ({})
  }
  return (<><h1 className="text-xl font-semibold">Enter Production</h1>
    <Field label="Assignment"><select className="inp" value={id} onChange={(e) => { setId(e.target.value); setQ({}) }}><option value="">Select</option>
      {mine.map((i) => <option key={i.id} value={i.id}>{i.designName} · {i.date} · {i.total} pcs</option>)}</select></Field>
    {issue && <div className="card space-y-3"><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{Object.keys(issue.targets).map((s) => <Field key={s} label={`${s} (remaining ${issue.targets[s] - (issue.done[s] || 0)})`}>
      <input className="inp" type="number" min="0" step="1" value={q[s] ?? ''} onChange={(e) => setQ({ ...q, [s]: e.target.value })} /></Field>)}</div>
      <button className="btn" onClick={save}>Save production</button></div>}</>)
}
