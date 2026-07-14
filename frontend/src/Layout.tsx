import React from 'react'
import { Layout, theme } from 'antd'
import { 
  MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined, BellOutlined,
  DashboardOutlined, UserSwitchOutlined, SettingOutlined,
  MonitorOutlined, FolderOutlined, BarChartOutlined
} from '@ant-design/icons'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'

const { Header, Sider, Content } = Layout

const menuItems = [
  { key: '/', icon: <DashboardOutlined />, label: '工作台' },
  { key: '/user', icon: <UserSwitchOutlined />, label: '用户管理' },
  { key: '/role', icon: <SettingOutlined />, label: '角色管理' },
  { key: '/system-monitor', icon: <MonitorOutlined />, label: '监控中心' },
  { key: '#', icon: <FolderOutlined />, label: '文件管理' },
  { key: '#', icon: <BarChartOutlined />, label: '数据分析' },
]

const AppLayout: React.FC = () => {
  const [collapsed, setCollapsed] = React.useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { token } = theme.useToken()

  return (
    <Layout style={{ height: '100vh' }}>
      <Header style={{ 
        padding: '0 24px', 
        background: 'linear-gradient(90deg, #1677ff, #13c2c2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '64px',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div 
            onClick={() => setCollapsed(!collapsed)}
            style={{ cursor: 'pointer', fontSize: '18px', color: 'white' }}
          >
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </div>
          <div style={{ 
            fontSize: '18px', 
            fontWeight: 'bold',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            🦅 FalconsGinReactAdmin
            <span style={{ fontSize: '14px', opacity: 0.8, fontWeight: 'normal' }}>
              如意国风科技蓝
            </span>
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{ position: 'relative', cursor: 'pointer' }}>
            <BellOutlined style={{ color: 'white', fontSize: '18px' }} />
            <span style={{
              position: 'absolute',
              top: '-5px',
              right: '-5px',
              background: '#ff4d4f',
              color: 'white',
              fontSize: '12px',
              borderRadius: '50%',
              width: '16px',
              height: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              3
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: 'linear-gradient(45deg, #13c2c2, #36cfc9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white'
            }}>
              <UserOutlined />
            </div>
            <span style={{ color: 'white', fontWeight: 500, fontSize: '14px' }}>阿哲</span>
            <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px' }}>超级管理员</span>
          </div>
        </div>
      </Header>

      <Layout style={{ marginTop: '64px', height: 'calc(100vh - 64px)' }}>
        <Sider 
          collapsible 
          collapsed={collapsed}
          onCollapse={setCollapsed}
          width={256}
          style={{
            height: 'calc(100vh - 64px)',
            position: 'fixed',
            left: 0,
            top: '64px',
            bottom: 0,
            overflow: 'auto',
            background: token.colorBgContainer,
            borderRight: '1px solid #f0f0f0'
          }}
        >
          <div style={{ padding: '24px 16px 16px' }}>
            <div style={{ 
              fontSize: '16px', 
              fontWeight: 'bold',
              color: '#1677ff',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <div style={{
                width: '4px',
                height: '16px',
                background: 'linear-gradient(180deg, #1677ff, #13c2c2)',
                borderRadius: '2px'
              }} />
              {!collapsed && '功能菜单'}
            </div>
          </div>
          
          <div style={{ padding: '0 8px' }}>
            {menuItems.map((item) => {
              const isActive = item.key !== '#' && (
                item.key === '/' ? location.pathname === '/' : location.pathname.startsWith(item.key)
              )
              return (
                <div 
                  key={item.key}
                  onClick={() => item.key !== '#' && navigate(item.key)}
                  style={{
                    padding: '12px 16px',
                    margin: '4px 0',
                    borderRadius: '8px',
                    cursor: item.key !== '#' ? 'pointer' : 'not-allowed',
                    transition: 'all 0.3s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    background: isActive ? 'rgba(22, 119, 255, 0.1)' : 'transparent',
                    color: isActive ? '#1677ff' : '#595959',
                    fontWeight: isActive ? 500 : 'normal',
                    position: 'relative',
                    opacity: item.key === '#' ? 0.5 : 1
                  }}
                >
                  {isActive && (
                    <div style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: '3px',
                      background: 'linear-gradient(180deg, #1677ff, #13c2c2)',
                      borderRadius: '0 2px 2px 0'
                    }} />
                  )}
                  <div style={{
                    width: '20px',
                    height: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isActive ? '#1677ff' : '#8c8c8c',
                    flexShrink: 0
                  }}>
                    {item.icon}
                  </div>
                  {!collapsed && (
                    <span style={{ flex: 1, fontSize: '14px' }}>
                      {item.label}
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </Sider>

        <Layout style={{ 
          marginLeft: collapsed ? '80px' : '256px',
          transition: 'margin-left 0.2s'
        }}>
          <Content
            style={{
              padding: '24px',
              height: 'calc(100vh - 64px)',
              overflow: 'auto',
              background: '#f5f5f5'
            }}
          >
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </Layout>
  )
}

export default AppLayout