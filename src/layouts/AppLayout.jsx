import { NavLink, Outlet } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import useInactivity from '../hooks/useInactivity.js'
const OWNER = [['/', 'Dashboard'], ['/designs', 'Designs'], ['/employees', 'Employees'], ['/issue', 'Issue Fabric'], ['/history', 'History'], ['/reports', 'Reports'], ['/settings', 'Settings']]
const EMP = [['/', 'Dashboard'], ['/production', 'Enter Production'], ['/history', 'History'], ['/settings', 'Settings']]
export default function AppLayout() {
  const { user, logout, toggleTheme, data, saveError } = useApp()
  useInactivity(true, logout)
  const nav = user.role === 'owner' ? OWNER : EMP
  const cls = ({ isActive }) => `block rounded-lg px-3 py-2.5 ${isActive ? 'bg-white/15 font-semibold' : 'hover:bg-white/10'}`
  return (
    <div className="min-h-screen md:flex">
      <aside className="hidden w-60 shrink-0 bg-navy p-4 text-white md:block">
        <div className="mb-6 text-lg font-semibold">Pant Fabric Calculator</div>
        <nav className="space-y-1">{nav.map(([to, l]) => <NavLink key={to} to={to} end className={cls}>{l}</NavLink>)}</nav></aside>
      <div className="min-w-0 flex-1 pb-20 md:pb-0">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-800">
          <div><span className="font-medium">{user.name}</span> <span className="text-sm text-slate-500">({user.role})</span></div>
          <div className="flex gap-2"><button className="btn2 !py-1.5" onClick={toggleTheme}>{data.theme === 'dark' ? 'Light' : 'Dark'}</button><button className="btn !py-1.5" onClick={logout}>Log out</button></div></header>
        {saveError && <div className="bg-red-600 p-2 text-center text-white">Storage is full or blocked. Changes are not being saved. Export a backup now.</div>}
        <main className="mx-auto max-w-5xl space-y-4 p-4"><Outlet /></main></div>
      <nav className="fixed inset-x-0 bottom-0 flex overflow-x-auto bg-navy text-white md:hidden">
        {nav.map(([to, l]) => <NavLink key={to} to={to} end className={({ isActive }) => `flex-1 whitespace-nowrap px-3 py-3.5 text-center text-sm ${isActive ? 'bg-white/15 font-semibold' : ''}`}>{l}</NavLink>)}</nav>
    </div>)
}
