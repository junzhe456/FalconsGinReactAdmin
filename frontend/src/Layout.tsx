import React, { useState, useCallback, memo } from 'react'
import { Layout, Avatar, Badge, Dropdown } from 'antd'
import {
  MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined, BellOutlined,
  DashboardOutlined, UserSwitchOutlined, SettingOutlined,
  MonitorOutlined, FolderOutlined, BarChartOutlined,
  LogoutOutlined, QuestionCircleOutlined, FullscreenOutlined, FullscreenExitOutlined
} from '@ant-design/icons'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import './styles/theme.css'
import './styles/layout.css'

const { Header, Sider, Content } = Layout

const menuItems = [
  { key: '/', icon: DashboardOutlined, label: '工作台' },
  { key: '/user', icon: UserSwitchOutlined, label: '用户管理' },
  { key: '/role', icon: SettingOutlined, label: '角色管理' },
  { key: '/system-monitor', icon: MonitorOutlined, label: '监控中心' },
  { key: '#', icon: FolderOutlined, label: '文件管理' },
  { key: '#', icon: BarChartOutlined, label: '数据分析' },
]

const userMenuItems = [
  { key: 'profile', icon: <UserOutlined />, label: '个人中心' },
  { key: 'settings', icon: <SettingOutlined />, label: '系统设置' },
  { type: 'divider' as const },
  { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true },
]

/* 菜单项组件 - memo 避免不必要重渲染 */
const MenuItem = memo(({ item, active, collapsed, onClick }: {
  item: typeof menuItems[0]
  active: boolean
  collapsed: boolean
  onClick: () => void
}) => {
  const Icon = item.icon
  return (
    <div
      className={`menu-item${active ? ' active' : ''}${item.key === '#' ? ' disabled' : ''}`}
      onClick={onClick}
    >
      {active && <div className="menu-active-bar" />}
      <div className={`menu-icon-box${active ? ' active' : ''}`}>
        <Icon />
      </div>
      {!collapsed && <span className="menu-label">{item.label}</span>}
      {!collapsed && item.key === '#' && <span className="menu-badge">开发中</span>}
    </div>
  )
})
MenuItem.displayName = 'MenuItem'

/* 工具栏按钮组件 - memo */
const ToolBtn = memo(({ icon, onClick }: { icon: React.ReactNode, onClick?: () => void }) => (
  <div className="tool-btn" onClick={onClick}>{icon}</div>
))
ToolBtn.displayName = 'ToolBtn'

const AppLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }, [])

  const isActive = useCallback((key: string) => {
    if (key === '#') return false
    if (key === '/') return location.pathname === '/'
    return location.pathname.startsWith(key)
  }, [location.pathname])

  return (
    <Layout className="app-layout">
      {/* 顶部导航 */}
      <Header className="app-header">
        <div className="header-left">
          <div className="tool-btn" onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </div>
          <div className="logo-section">
            <div className="logo-box">🦅</div>
            <div className="logo-text">FalconsGinReactAdmin</div>
          </div>
        </div>

        <div className="header-right">
          <ToolBtn icon={isFullscreen ? <FullscreenExitOutlined /> : <FullscreenOutlined />} onClick={toggleFullscreen} />
          <ToolBtn icon={<QuestionCircleOutlined />} />
          <Badge count={5} size="small" offset={[-2, 2]}>
            <ToolBtn icon={<BellOutlined />} />
          </Badge>
          <div className="header-divider" />
          <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" arrow>
            <div className="user-section">
              <Avatar size={32} className="user-avatar">哲</Avatar>
              <div className="user-meta">
                <div className="user-name">阿哲</div>
                <div className="user-role">超级管理员</div>
              </div>
            </div>
          </Dropdown>
        </div>
      </Header>

      {/* 主区域 */}
      <Layout className="main-layout">
        <Sider
          collapsible collapsed={collapsed} onCollapse={setCollapsed}
          width={256} collapsedWidth={80} trigger={null}
          className="app-sider"
        >
          {!collapsed && <div className="sider-section-title">导航菜单</div>}
          <div className={`sider-menu-list${collapsed ? ' collapsed' : ''}`}>
            {menuItems.map(item => (
              <MenuItem
                key={item.key}
                item={item}
                active={isActive(item.key)}
                collapsed={collapsed}
                onClick={() => item.key !== '#' && navigate(item.key)}
              />
            ))}
          </div>
          {!collapsed && <div className="sider-footer">FalconsGinReactAdmin v1.0.0</div>}
        </Sider>

        <Layout className={`content-layout${collapsed ? ' collapsed' : ''}`}>
          <Content className="app-content">
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </Layout>
  )
}

export default AppLayout