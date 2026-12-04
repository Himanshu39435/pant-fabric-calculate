import { useMemo, useState } from 'react'
import * as XLSX from 'xlsx'
import { jsPDF } from 'jspdf'
import { useApp } from '../context/AppContext.jsx'
import usePaged from '../hooks/usePaged.js'
import { Empty, Pager, Table } from '../components/ui.jsx'
import { sum } from './Dashboard.jsx'
export default function Reports() {
  const { data, toast } = useApp(); const [emp, setEmp] = useState(''); const [des, setDes] = useState(''); const [from, setFrom] = useState(''); const [to, setTo] = useState('')
  const name = (id) => data.users.find((u) => u.id === id)?.name || 'Unknown'
  const rows = useMemo(() => data.issues.filter((i) => (!emp || i.employeeId === emp) && (!des || i.designId === des) && (!from || i.date >= from) && (!to || i.date <= to))
    .map((i) => ({ Date: i.date, Employee: name(i.employeeId), Design: i.designName, 'Fabric (m)': i.fabric, Target: i.total, Completed: sum(i.done), Pending: i.total - sum(i.done), 'Leftover (m)': i.leftover })), [data, emp, des, from, to]) // eslint-disable-line
  const pg = usePaged(rows); const keys = ['Date', 'Employee', 'Design', 'Fabric (m)', 'Target', 'Completed', 'Pending', 'Leftover (m)']
  const xl = () => { const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), 'Report'); XLSX.writeFile(wb, 'pant-fabric-report.xlsx'); toast('Excel exported.') }
  const pdf = () => { const d = new jsPDF({ orientation: 'landscape' }); d.setFontSize(14); d.text('Pant Fabric Report', 14, 14); d.setFontSize(9)
    keys.forEach((k, i) => d.text(k, 14 + i * 34, 24)); rows.slice(0, 28).forEach((r, y) => keys.forEach((k, i) => d.text(String(r[k]).slice(0, 18), 14 + i * 34, 32 + y * 6)))
    if (rows.length > 28) d.text(`Showing first 28 of ${rows.length} rows. Use Excel for the full list.`, 14, 32 + 28 * 6 + 4); d.save('pant-fabric-report.pdf'); toast('PDF exported.') }
  return (<><h1 className="text-xl font-semibold">Reports</h1>
    <div className="flex flex-wrap gap-2">
      <select className="inp !w-auto" value={emp} onChange={(e) => setEmp(e.target.value)}><option value="">All employees</option>{data.users.filter((u) => u.role === 'employee').map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}</select>
      <select className="inp !w-auto" value={des} onChange={(e) => setDes(e.target.value)}><option value="">All designs</option>{data.designs.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}</select>
      <input className="inp !w-auto" type="date" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="From date" /><input className="inp !w-auto" type="date" value={to} onChange={(e) => setTo(e.target.value)} aria-label="To date" />
      <button className="btn" disabled={!rows.length} onClick={xl}>Export Excel</button><button className="btn" disabled={!rows.length} onClick={pdf}>Export PDF</button></div>
    {rows.length === 0 ? <Empty title="No records match" hint="Change the filters or issue fabric first." /> : <><Table cols={keys}>{pg.items.map((r, n) => <tr key={n}>{keys.map((k) => <td key={k} className="td">{r[k]}</td>)}</tr>)}
      <tr className="font-semibold"><td className="td" colSpan={3}>Totals</td><td className="td">{Math.round(rows.reduce((a, r) => a + r['Fabric (m)'], 0) * 100) / 100}</td><td className="td">{rows.reduce((a, r) => a + r.Target, 0)}</td><td className="td">{rows.reduce((a, r) => a + r.Completed, 0)}</td><td className="td">{rows.reduce((a, r) => a + r.Pending, 0)}</td><td className="td">{Math.round(rows.reduce((a, r) => a + r['Leftover (m)'], 0) * 100) / 100}</td></tr></Table><Pager p={pg} /></>}</>)
}
