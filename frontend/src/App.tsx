import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import Dashboard from './pages/dashboard'
import User from './pages/user'
import Role from './pages/role'
import SystemMonitor from './pages/system-monitor'

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="user" element={<User />} />
        <Route path="role" element={<Role />} />
        <Route path="system-monitor" element={<SystemMonitor />} />
      </Route>
    </Routes>
  )
}

export default App