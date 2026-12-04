import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useApp } from '../context/AppContext.jsx'
import { Empty, Stat } from '../components/ui.jsx'
export const sum = (o) => Object.values(o || {}).reduce((a, b) => a + b, 0)
const fmt = (n) => Math.round(n * 100) / 100
export default function Dashboard() {
  const { user, data } = useApp(); const owner = user.role === 'owner'
  const issues = owner ? data.issues : data.issues.filter((i) => i.employeeId === user.id)
  const target = issues.reduce((a, i) => a + i.total, 0), done = issues.reduce((a, i) => a + sum(i.done), 0)
  const stats = [['Total Fabric Issued', `${fmt(issues.reduce((a, i) => a + i.fabric, 0))} m`], ['Total Target Pieces', target], ['Completed Pieces', done, 'good'],
    ['Pending Pieces', target - done], ['Leftover Fabric', `${fmt(issues.reduce((a, i) => a + i.leftover, 0))} m`]]
  if (owner) stats.push(['Total Employees', data.users.filter((u) => u.role === 'employee').length], ['Active Designs', data.designs.filter((d) => d.active).length])
  const chart = data.users.filter((u) => u.role === 'employee').map((u) => { const m = issues.filter((i) => i.employeeId === u.id)
    return { name: u.name, Completed: m.reduce((a, i) => a + sum(i.done), 0), Pending: m.reduce((a, i) => a + i.total - sum(i.done), 0) } })
  return (<>
    <h1 className="text-xl font-semibold">{owner ? 'Owner Dashboard' : 'My Assignments'}</h1>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{stats.map(([l, v, t]) => <Stat key={l} label={l} value={v} tone={t} />)}</div>
    {owner && chart.length > 0 && <div className="card h-72"><div className="mb-2 font-medium">Employee-wise production</div>
      <ResponsiveContainer width="100%" height="90%"><BarChart data={chart}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip /><Legend />
        <Bar dataKey="Completed" stackId="a" fill="#059669" /><Bar dataKey="Pending" stackId="a" fill="#14284b" /></BarChart></ResponsiveContainer></div>}
    {!owner && issues.length === 0 && <Empty title="No fabric assigned yet" hint="When the owner issues fabric to you, your size-wise targets appear here." />}
    {!owner && issues.map((i) => <div key={i.id} className="card overflow-x-auto"><div className="mb-2 font-medium">{i.designName} <span className="text-sm font-normal text-slate-500">{i.date} · {i.fabric} m issued · {i.leftover} m leftover</span></div>
      <table className="w-full min-w-[360px]"><thead><tr><th className="th">Size</th><th className="th">Target</th><th className="th">Done</th><th className="th">Remaining</th></tr></thead><tbody>
        {Object.keys(i.targets).map((s) => <tr key={s}><td className="td">{s}</td><td className="td">{i.targets[s]}</td><td className="td">{i.done[s] || 0}</td><td className="td">{i.targets[s] - (i.done[s] || 0)}</td></tr>)}
        <tr className="font-semibold"><td className="td">Total</td><td className="td">{i.total}</td><td className="td">{sum(i.done)}</td><td className="td">{i.total - sum(i.done)}</td></tr></tbody></table></div>)}
    {owner && data.users.length === 1 && <Empty title="Start by adding an employee" hint="Go to Employees, or load sample data from Settings." />}
  </>)
}
