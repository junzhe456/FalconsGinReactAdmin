import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import Layout from './Layout'
import Dashboard from './pages/dashboard'
import User from './pages/user'
import Role from './pages/role'
import SystemMonitor from './pages/system-monitor'

const App: React.FC = () => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1677ff',
          colorLink: '#13c2c2',
          borderRadius: 8,
          colorBgLayout: '#f5f5f5'
        },
        components: {
          Layout: {
            headerBg: '#1677ff',
            siderBg: '#ffffff',
            triggerBg: '#ffffff',
            triggerColor: '#1677ff'
          }
        }
      }}
    >
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="user" element={<User />} />
            <Route path="role" element={<Role />} />
            <Route path="system-monitor" element={<SystemMonitor />} />
          </Route>
        </Routes>
      </Router>
    </ConfigProvider>
  )
}

export default App
