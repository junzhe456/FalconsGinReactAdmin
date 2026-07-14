import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import App from './App'
import './styles/theme.css'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: '#1677ff',
          colorLink: '#13c2c2',
          borderRadius: 8,
          colorBgContainer: 'transparent',
          colorBgElevated: 'rgba(255,255,255,0.06)',
          colorText: 'rgba(255,255,255,0.85)',
          colorTextSecondary: 'rgba(255,255,255,0.6)',
          colorBorder: 'rgba(255,255,255,0.08)',
          colorBgLayout: 'transparent',
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif",
        },
        components: {
          Layout: {
            bodyBg: 'transparent',
            headerBg: 'transparent',
            siderBg: 'transparent',
            triggerBg: 'transparent',
            headerHeight: 64,
          },
          Card: {
            colorBgContainer: 'transparent',
          },
          Table: {
            colorBgContainer: 'transparent',
            headerBg: 'rgba(255,255,255,0.04)',
            borderColor: 'rgba(255,255,255,0.06)',
          },
          Menu: {
            colorItemBg: 'transparent',
            colorItemBgSelected: 'rgba(22,119,255,0.15)',
            colorItemText: 'rgba(255,255,255,0.7)',
            colorItemTextSelected: '#fff',
            colorItemBgHover: 'rgba(255,255,255,0.06)',
          },
          Button: {
            primaryColor: '#fff',
            defaultColor: 'rgba(255,255,255,0.8)',
            defaultBorderColor: 'rgba(255,255,255,0.15)',
            defaultBg: 'rgba(255,255,255,0.06)',
          },
          Progress: {
            colorText: 'rgba(255,255,255,0.6)',
          },
          Tag: {
            colorText: '#fff',
          },
          Timeline: {
            tailColor: 'rgba(255,255,255,0.08)',
          },
        },
      }}
    >
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ConfigProvider>
  </React.StrictMode>,
)