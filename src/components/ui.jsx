import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
export const Stat = ({ label, value, tone }) => (
  <div className="card"><div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
    <div className={`mt-1 text-2xl font-semibold ${tone === 'good' ? 'text-emerald-600' : ''}`}>{value}</div></div>)
export const Empty = ({ title, hint }) => (
  <div className="card py-10 text-center"><div className="font-medium">{title}</div><div className="mt-1 text-sm text-slate-500">{hint}</div></div>)
export const Field = ({ label, error, children }) => (
  <label className="block"><span className="mb-1 block text-sm font-medium">{label}</span>{children}{error && <span className="mt-1 block text-sm text-red-600">{error}</span>}</label>)
export const Pager = ({ p }) => p.pages < 2 ? null : (
  <div className="mt-3 flex items-center justify-end gap-2 text-sm">
    <button className="btn2 !py-1.5" disabled={p.page === 1} onClick={() => p.setPage(p.page - 1)}>Previous</button>
    <span>Page {p.page} of {p.pages}</span>
    <button className="btn2 !py-1.5" disabled={p.page === p.pages} onClick={() => p.setPage(p.page + 1)}>Next</button></div>)
export const Table = ({ cols, children }) => (
  <div className="card overflow-x-auto !p-0"><table className="w-full min-w-[480px]"><thead><tr>{cols.map((c) => <th key={c} className="th">{c}</th>)}</tr></thead><tbody>{children}</tbody></table></div>)
export function Confirm({ text, onYes, onNo }) {
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"><div className="card w-full max-w-sm">
    <p className="mb-4">{text}</p><div className="flex justify-end gap-2"><button className="btn2" onClick={onNo}>Cancel</button><button className="btn !bg-red-600" onClick={onYes}>Confirm</button></div></div></div>
}
export function useConfirm() {
  const [s, set] = useState(null)
  return [(text, fn) => set({ text, fn }), s && <Confirm text={s.text} onNo={() => set(null)} onYes={() => { s.fn(); set(null) }} />]
}
export function Toasts() {
  const { toasts } = useApp()
  return <div className="fixed right-4 top-4 z-50 space-y-2">{toasts.map((t) => (
    <div key={t.id} role="status" className={`rounded-lg px-4 py-3 text-white shadow ${t.type === 'err' ? 'bg-red-600' : 'bg-emerald-600'}`}>{t.msg}</div>))}</div>
}
