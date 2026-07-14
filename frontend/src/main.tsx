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
          colorBgContainer: 'rgba(255,255,255,0.85)',
          colorBgElevated: 'rgba(255,255,255,0.95)',
          colorText: '#262626',
          colorTextSecondary: '#8c8c8c',
          colorBorder: '#e8e8e8',
          colorBgLayout: '#fff5ed',
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif",
        },
        components: {
          Layout: {
            bodyBg: '#fff5ed',
            headerBg: 'transparent',
            siderBg: 'transparent',
            triggerBg: 'transparent',
            headerHeight: 64,
          },
          Card: {
            colorBgContainer: 'rgba(255,255,255,0.85)',
          },
          Table: {
            colorBgContainer: 'rgba(255,255,255,0.85)',
            headerBg: '#fafafa',
            borderColor: '#f0f0f0',
          },
          Menu: {
            colorItemBg: 'transparent',
            colorItemBgSelected: 'rgba(22,119,255,0.1)',
            colorItemText: '#595959',
            colorItemTextSelected: '#1677ff',
            colorItemBgHover: 'rgba(22,119,255,0.06)',
          },
          Button: {
            primaryColor: '#fff',
            defaultColor: '#262626',
            defaultBorderColor: '#d9d9d9',
            defaultBg: '#fff',
          },
          Progress: {
            colorText: '#262626',
          },
          Tag: {
            colorText: '#262626',
          },
          Timeline: {
            tailColor: '#f0f0f0',
          },
          Pagination: {
            colorText: '#262626',
          },
          Select: {
            colorText: '#262626',
          },
          Input: {
            colorText: '#262626',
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
