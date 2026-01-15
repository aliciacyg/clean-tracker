import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import AppShell from './layout/AppShell'
import TodayPage from './pages/Today'
import TasksPage from './pages/Tasks'
import SettingsPage from './pages/Settings'

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppShell />}>
        <Route index element={<Navigate to="today" replace />} />
        <Route path="today" element={<TodayPage />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Routes>

  )
}

export default App