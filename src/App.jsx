import { Navigate, Route, Routes } from 'react-router-dom'
import { useApp } from './context/AppContext.jsx'
import AppLayout from './layouts/AppLayout.jsx'
import { Toasts } from './components/ui.jsx'
import AuthPage from './pages/AuthPage.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Designs from './pages/Designs.jsx'
import Employees from './pages/Employees.jsx'
import FabricIssue from './pages/FabricIssue.jsx'
import ProductionEntry from './pages/ProductionEntry.jsx'
import History from './pages/History.jsx'
import Reports from './pages/Reports.jsx'
import Settings from './pages/Settings.jsx'
export default function App() {
  const { user, data } = useApp(); const owner = user?.role === 'owner'
  return (<><Toasts />
    {!user ? <Routes><Route path="*" element={<AuthPage setup={data.users.length === 0} />} /></Routes> :
      <Routes><Route element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="history" element={<History />} />
        <Route path="settings" element={<Settings />} />
        {owner && <><Route path="designs" element={<Designs />} /><Route path="employees" element={<Employees />} />
          <Route path="issue" element={<FabricIssue />} /><Route path="reports" element={<Reports />} /></>}
        {!owner && <Route path="production" element={<ProductionEntry />} />}
        <Route path="*" element={<Navigate to="/" />} /></Route></Routes>}</>)
}
