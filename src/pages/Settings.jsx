import { useApp } from '../context/AppContext.jsx'
import { exportBackup, parseBackup, clearData } from '../utils/storage.js'
import { useConfirm } from '../components/ui.jsx'
export default function Settings() {
  const { user, data, setData, toast, toggleTheme, loadDemo } = useApp(); const [ask, dlg] = useConfirm(); const owner = user.role === 'owner'
  const restore = (e) => { const f = e.target.files[0]; if (!f) return; const r = new FileReader()
    r.onload = () => { try { setData({ ...parseBackup(r.result), theme: data.theme }); toast('Backup restored. Log in again if your account changed.') } catch { toast('That file is not a valid backup.', 'err') } }
    r.readAsText(f); e.target.value = '' }
  return (<><h1 className="text-xl font-semibold">Settings</h1>
    <div className="card space-y-2"><div className="font-medium">Appearance</div><button className="btn2" onClick={toggleTheme}>Switch to {data.theme === 'dark' ? 'light' : 'dark'} theme</button></div>
    {owner && <div className="card space-y-3"><div className="font-medium">Data</div>
      <div className="flex flex-wrap gap-2"><button className="btn" onClick={() => { exportBackup(data); toast('Backup downloaded.') }}>Download JSON backup</button>
        <label className="btn2 cursor-pointer">Restore backup<input type="file" accept="application/json" className="hidden" onChange={restore} /></label>
        <button className="btn2" onClick={() => { loadDemo(); toast('Sample data added. Employees ramesh and sunil use password demo123.') }}>Load sample data</button>
        <button className="btn2 !border-red-400 text-red-600" onClick={() => ask('Erase ALL data and return to first-time setup? This cannot be undone.', () => { clearData(); sessionStorage.clear(); localStorage.clear(); location.reload() })}>Erase all data</button></div>
      <p className="text-sm text-slate-500">Data lives only in this browser. Back it up regularly. Authentication is demo-only and not secure.</p></div>}{dlg}</>)
}
