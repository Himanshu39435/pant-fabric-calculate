const KEY = 'pfc_data_v1'
export const loadData = () => { try { const r = localStorage.getItem(KEY); return r ? JSON.parse(r) : null } catch { return null } }
export const saveData = (d) => { try { localStorage.setItem(KEY, JSON.stringify(d)); return true } catch { return false } }
export const clearData = () => { try { localStorage.removeItem(KEY) } catch { /* ignore */ } }
export const exportBackup = (d) => { const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' }))
  a.download = `pfc-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click() }
export const parseBackup = (text) => { const d = JSON.parse(text)
  if (!d || !Array.isArray(d.users) || !Array.isArray(d.designs) || !Array.isArray(d.issues)) throw new Error('Invalid backup file')
  return d }
// DEMO ONLY: not secure hashing. Never store real passwords.
export const demoHash = (s) => { let h = 5381; for (const c of s) h = ((h << 5) + h + c.charCodeAt(0)) | 0; return 'demo$' + h }
