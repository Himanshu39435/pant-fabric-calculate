import { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import usePaged from '../hooks/usePaged.js'
import { Empty, Pager, Table } from '../components/ui.jsx'
import { sum } from './Dashboard.jsx'
export default function History() {
  const { user, data } = useApp(); const owner = user.role === 'owner'; const [q, setQ] = useState(''); const [date, setDate] = useState('')
  const name = (id) => data.users.find((u) => u.id === id)?.name || 'Unknown'
  const rows = useMemo(() => data.productions.filter((p) => (owner || p.employeeId === user.id) && (!date || p.date === date) && `${p.designName} ${name(p.employeeId)}`.toLowerCase().includes(q.toLowerCase())),
    [data, owner, user.id, q, date]) // eslint-disable-line
  const pg = usePaged(rows)
  return (<><h1 className="text-xl font-semibold">Production History</h1>
    <div className="flex flex-wrap gap-2"><input className="inp !w-auto" placeholder="Search design or employee" value={q} onChange={(e) => setQ(e.target.value)} /><input className="inp !w-auto" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
    {rows.length === 0 ? <Empty title="No production recorded" hint="Entries appear here after employees save production." /> : <><Table cols={['Date', ...(owner ? ['Employee'] : []), 'Design', 'Sizes', 'Total']}>
      {pg.items.map((p) => <tr key={p.id}><td className="td">{p.date}</td>{owner && <td className="td">{name(p.employeeId)}</td>}<td className="td">{p.designName}</td>
        <td className="td text-sm">{Object.entries(p.entries).filter(([, v]) => v > 0).map(([k, v]) => `${k}:${v}`).join('  ')}</td><td className="td font-medium">{sum(p.entries)}</td></tr>)}</Table><Pager p={pg} /></>}</>)
}
