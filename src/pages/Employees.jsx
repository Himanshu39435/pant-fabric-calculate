import { useState } from 'react'
import { useApp, uid } from '../context/AppContext.jsx'
import { demoHash } from '../utils/storage.js'
import { Empty, Field, Table } from '../components/ui.jsx'
export default function Employees() {
  const { data, update, toast } = useApp(); const [f, setF] = useState({ name: '', username: '', password: '' })
  const emps = data.users.filter((u) => u.role === 'employee')
  const add = (e) => {
    e.preventDefault(); const username = f.username.trim().toLowerCase()
    if (!f.name.trim() || !username) return toast('Enter a name and a username or mobile number.', 'err')
    if (f.password.length < 6) return toast('Password must be at least 6 characters.', 'err')
    if (data.users.some((u) => u.username === username)) return toast('That username is already taken.', 'err')
    update((d) => ({ ...d, users: [...d.users, { id: uid(), name: f.name.trim(), username, pass: demoHash(f.password), role: 'employee', active: true }] }))
    setF({ name: '', username: '', password: '' }); toast('Employee created.')
  }
  const patch = (id, p) => update((d) => ({ ...d, users: d.users.map((u) => (u.id === id ? { ...u, ...p } : u)) }))
  const reset = (u) => { const pw = window.prompt(`New password for ${u.name} (min 6 characters):`); if (pw == null) return
    if (pw.length < 6) return toast('Password must be at least 6 characters.', 'err'); patch(u.id, { pass: demoHash(pw) }); toast('Password reset.') }
  return (<><h1 className="text-xl font-semibold">Employees</h1>
    <form onSubmit={add} className="card grid gap-3 sm:grid-cols-4 sm:items-end">
      <Field label="Name"><input className="inp" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
      <Field label="Mobile or username"><input className="inp" value={f.username} onChange={(e) => setF({ ...f, username: e.target.value })} /></Field>
      <Field label="Password"><input className="inp" type="text" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></Field>
      <button className="btn">Create employee</button></form>
    {emps.length === 0 ? <Empty title="No employees yet" hint="Create the first employee above." /> :
      <Table cols={['Name', 'Username', 'Status', '']}>{emps.map((u) => <tr key={u.id}><td className="td">{u.name}</td><td className="td">{u.username}</td>
        <td className="td">{u.active ? 'Active' : 'Disabled'}</td><td className="td whitespace-nowrap">
          <button className="btn2 !py-1.5" onClick={() => { patch(u.id, { active: !u.active }); toast(u.active ? 'Employee disabled.' : 'Employee enabled.') }}>{u.active ? 'Disable' : 'Enable'}</button>{' '}
          <button className="btn2 !py-1.5" onClick={() => reset(u)}>Reset password</button></td></tr>)}</Table>}</>)
}
