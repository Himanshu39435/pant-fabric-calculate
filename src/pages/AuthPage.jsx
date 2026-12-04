import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { Field } from '../components/ui.jsx'
export default function AuthPage({ setup }) {
  const { login, setupOwner } = useApp()
  const [f, setF] = useState({ name: '', username: '', password: '', confirm: '' }); const [show, setShow] = useState(false)
  const [remember, setRemember] = useState(false); const [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    if (setup) {
      if (!f.name.trim() || !f.username.trim()) return setErr('Enter your name and a username.')
      if (f.password.length < 6) return setErr('Password must be at least 6 characters.')
      if (f.password !== f.confirm) return setErr('Passwords do not match.')
      return setupOwner(f)
    }
    setErr(login(f.username, f.password, remember) || '')
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-navy p-4">
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4">
        <h1 className="text-xl font-semibold">{setup ? 'Set up the Owner account' : 'Log in'}</h1>
        {setup && <p className="text-sm text-slate-500">First-time setup. This demo stores data in your browser only. Do not use a real password.</p>}
        {setup && <Field label="Full name"><input className="inp" value={f.name} onChange={set('name')} /></Field>}
        <Field label="Mobile number or username"><input className="inp" autoComplete="username" value={f.username} onChange={set('username')} /></Field>
        <Field label="Password"><div className="flex gap-2"><input className="inp" type={show ? 'text' : 'password'} autoComplete="current-password" value={f.password} onChange={set('password')} />
          <button type="button" className="btn2" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button></div></Field>
        {setup && <Field label="Confirm password"><input className="inp" type={show ? 'text' : 'password'} value={f.confirm} onChange={set('confirm')} /></Field>}
        {!setup && <label className="flex items-center gap-2"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me</label>}
        {err && <p className="text-sm text-red-600" role="alert">{err}</p>}
        <button className="btn w-full">{setup ? 'Create Owner account' : 'Log in'}</button>
        <p className="text-xs text-slate-500">Demo authentication only. It is not secure server-side login.</p>
      </form></div>)
}
