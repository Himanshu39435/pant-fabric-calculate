import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { loadData, saveData, demoHash } from '../utils/storage.js'
import { defaultDesigns } from '../data/defaultDesigns.js'
import { calculate } from '../utils/calculator.js'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)
export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
const fresh = () => ({ users: [], designs: defaultDesigns, issues: [], productions: [], theme: 'light' })
const SKEY = 'pfc_session'
const readSession = () => { try { return localStorage.getItem(SKEY) || sessionStorage.getItem(SKEY) } catch { return null } }

export function AppProvider({ children }) {
  const [data, setData] = useState(() => loadData() || fresh())
  const [sessionId, setSessionId] = useState(readSession)
  const [toasts, setToasts] = useState([])
  const [saveError, setSaveError] = useState(false)

  useEffect(() => { setSaveError(!saveData(data)) }, [data])
  useEffect(() => { document.documentElement.classList.toggle('dark', data.theme === 'dark') }, [data.theme])

  const toast = useCallback((msg, type = 'ok') => {
    const id = uid(); setToasts((t) => [...t, { id, msg, type }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500)
  }, [])
  const update = useCallback((fn) => setData((d) => fn(d)), [])
  const user = data.users.find((u) => u.id === sessionId && u.active) || null

  const api = useMemo(() => ({
    data, user, toasts, saveError, toast, update, setData,
    toggleTheme: () => update((d) => ({ ...d, theme: d.theme === 'dark' ? 'light' : 'dark' })),
    setupOwner: ({ name, username, password }) => {
      const owner = { id: uid(), name, username: username.toLowerCase(), pass: demoHash(password), role: 'owner', active: true }
      update((d) => ({ ...d, users: [owner] })); setSessionId(owner.id); sessionStorage.setItem(SKEY, owner.id)
    },
    login: (username, password, remember) => {
      const u = data.users.find((x) => x.username === username.trim().toLowerCase() && x.pass === demoHash(password))
      if (!u) return 'Wrong username or password.'
      if (!u.active) return 'This account is disabled. Ask the owner to enable it.'
      try { localStorage.removeItem(SKEY); sessionStorage.removeItem(SKEY); (remember ? localStorage : sessionStorage).setItem(SKEY, u.id) } catch { /* ignore */ }
      setSessionId(u.id); return null
    },
    logout: () => { try { localStorage.removeItem(SKEY); sessionStorage.removeItem(SKEY) } catch { /* ignore */ } setSessionId(null) },
    loadDemo: () => update((d) => {
      const emps = [['Ramesh Kumar', 'ramesh'], ['Sunil Verma', 'sunil']].map(([name, username]) => ({ id: uid(), name, username, pass: demoHash('demo123'), role: 'employee', active: true }))
      const users = [...d.users.filter((u) => !emps.some((e) => e.username === u.username)), ...emps]
      const mk = (e, des, f) => { const c = calculate(des, f); return { id: uid(), date: new Date().toISOString().slice(0, 10), employeeId: e.id, designId: des.id, designName: des.name, fabric: f, total: c.total, leftover: c.leftover, targets: c.targets, done: Object.fromEntries(Object.keys(c.targets).map((k) => [k, 0])) } }
      return { ...d, users, issues: [...d.issues, mk(emps[0], d.designs[0], 100), mk(emps[1], d.designs[1], 500)] }
    }),
  }), [data, user, toasts, saveError, toast, update])
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}
