import React from 'react'
import { Layout, theme } from 'antd'
import { 
  MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined, BellOutlined,
  DashboardOutlined, UserSwitchOutlined, SettingOutlined,
  MonitorOutlined, FolderOutlined, BarChartOutlined,
  QuestionCircleOutlined, SearchOutlined
} from '@ant-design/icons'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import './styles/global.css'

const { Header, Sider, Content } = Layout

const menuItems = [
  { key: '/', icon: <DashboardOutlined />, label: '工作台', desc: '数据概览与分析' },
  { key: '/user', icon: <UserSwitchOutlined />, label: '用户管理', desc: '账号与权限' },
  { key: '/role', icon: <SettingOutlined />, label: '角色管理', desc: '角色与权限配置' },
  { key: '/system-monitor', icon: <MonitorOutlined />, label: '监控中心', desc: '系统运行状态' },
  { key: '#', icon: <FolderOutlined />, label: '文件管理', desc: '资源文件管理' },
  { key: '#', icon: <BarChartOutlined />, label: '数据分析', desc: '数据统计报表' },
]

const AppLayout: React.FC = () => {
  const [collapsed, setCollapsed] = React.useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { token } = theme.useToken()

  return (
    <Layout style={{ height: '100vh', background: 'transparent' }}>
      {/* 动态粒子背景层 */}
      <div style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        background: `
          radial-gradient(ellipse at 20% 50%, rgba(22, 119, 255, 0.12) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 20%, rgba(19, 194, 194, 0.1) 0%, transparent 50%),
          radial-gradient(ellipse at 40% 80%, rgba(114, 46, 209, 0.08) 0%, transparent 50%),
          radial-gradient(ellipse at 0% 100%, rgba(22, 119, 255, 0.06) 0%, transparent 50%)
        `,
        pointerEvents: 'none' as const,
        zIndex: -1,
      }} />
      
      {/* 科技网格层 */}
      <div style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `
          linear-gradient(rgba(22, 119, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(22, 119, 255, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        pointerEvents: 'none' as const,
        zIndex: -1,
      }} />

      {/* 顶部固定头部 - 玻璃拟态 */}
      <Header style={{ 
        padding: '0 24px', 
        background: 'rgba(10, 22, 40, 0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '64px',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.2)'
      }}>
        {/* 左侧 - Logo + 菜单切换 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div 
            onClick={() => setCollapsed(!collapsed)}
            style={{ 
              cursor: 'pointer', 
              fontSize: '18px', 
              color: 'rgba(255,255,255,0.8)',
              padding: '8px',
              borderRadius: '8px',
              transition: 'all 0.3s',
              background: collapsed ? 'rgba(22, 119, 255, 0.15)' : 'transparent'
            }}
          >
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </div>
          
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px',
            animation: 'float 3s ease-in-out infinite'
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #1677ff, #13c2c2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              boxShadow: '0 4px 12px rgba(22, 119, 255, 0.3)'
            }}>
              🦅
            </div>
            <div>
              <div style={{ 
                fontSize: '18px', 
                fontWeight: 'bold',
                background: 'linear-gradient(135deg, #ffffff, #8ec5fc)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '0.5px'
              }}>
                FalconsGinReactAdmin
              </div>
              <div style={{ 
                fontSize: '11px', 
                color: 'rgba(255,255,255,0.5)',
                letterSpacing: '3px',
                textTransform: 'uppercase'
              }}>
                如意国风科技蓝 · 猎鹰管理平台
              </div>
            </div>
          </div>
        </div>
        
        {/* 右侧 - 搜索/通知/用户 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* 搜索框 */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            padding: '6px 16px',
            transition: 'all 0.3s',
            cursor: 'text'
          }}>
            <SearchOutlined style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }} />
            <input 
              placeholder="搜索菜单、功能..." 
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'rgba(255,255,255,0.8)',
                fontSize: '13px',
                width: '160px'
              }}
            />
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px', padding: '2px 6px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px' }}>⌘K</span>
          </div>

          {/* 帮助 */}
          <QuestionCircleOutlined style={{ color: 'rgba(255,255,255,0.6)', fontSize: '18px', cursor: 'pointer', padding: '8px', borderRadius: '8px', transition: 'all 0.3s' }} />

          {/* 通知 */}
          <div style={{ position: 'relative', cursor: 'pointer', padding: '8px', borderRadius: '8px', transition: 'all 0.3s' }}>
            <BellOutlined style={{ color: 'rgba(255,255,255,0.6)', fontSize: '18px' }} />
            <div style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #f5222d, #ff4d4f)',
              color: 'white',
              fontSize: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              boxShadow: '0 2px 8px rgba(245, 34, 45, 0.4)'
            }}>
              3
            </div>
          </div>

          {/* 用户信息 */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '10px', 
            cursor: 'pointer',
            padding: '4px 12px 4px 4px',
            borderRadius: '10px',
            transition: 'all 0.3s',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.06)'
          }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #1677ff, #13c2c2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '14px',
              boxShadow: '0 2px 8px rgba(22, 119, 255, 0.3)'
            }}>
              哲
            </div>
            <div>
              <div style={{ color: 'white', fontWeight: 500, fontSize: '13px', lineHeight: 1.2 }}>阿哲</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px', lineHeight: 1.2 }}>超级管理员</div>
            </div>
          </div>
        </div>
      </Header>

      {/* 主体区域 */}
      <Layout style={{ marginTop: '64px', height: 'calc(100vh - 64px)', background: 'transparent' }}>
        {/* 左侧固定侧边栏 - 玻璃拟态 */}
        <Sider 
          collapsible 
          collapsed={collapsed}
          onCollapse={setCollapsed}
          width={256}
          trigger={null}
          style={{
            height: 'calc(100vh - 64px)',
            position: 'fixed',
            left: 0,
            top: '64px',
            bottom: 0,
            overflow: 'auto',
            background: 'rgba(255, 255, 255, 0.04)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderRight: '1px solid rgba(255, 255, 255, 0.06)',
            zIndex: 900,
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          {/* 侧边栏标题 */}
          {!collapsed && (
            <div style={{ 
              padding: '28px 20px 20px',
              borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
              marginBottom: '12px'
            }}>
              <div style={{ 
                fontSize: '13px', 
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.4)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                letterSpacing: '2px',
                textTransform: 'uppercase'
              }}>
                <div style={{
                  width: '3px',
                  height: '14px',
                  background: 'linear-gradient(180deg, #1677ff, #13c2c2)',
                  borderRadius: '2px'
                }} />
                导航菜单
              </div>
            </div>
          )}

          {/* 菜单项 */}
          <div style={{ padding: '0 12px' }}>
            {menuItems.map((item) => {
              const isActive = item.key !== '#' && (
                item.key === '/' ? location.pathname === '/' : location.pathname.startsWith(item.key)
              )
              return (
                <div 
                  key={item.key}
                  onClick={() => item.key !== '#' && navigate(item.key)}
                  style={{
                    padding: collapsed ? '14px 0' : '14px 16px',
                    margin: '4px 0',
                    borderRadius: '12px',
                    cursor: item.key !== '#' ? 'pointer' : 'not-allowed',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    display: 'flex',
                    flexDirection: collapsed ? 'column' : 'row',
                    alignItems: 'center',
                    gap: collapsed ? '4px' : '14px',
                    background: isActive 
                      ? 'linear-gradient(135deg, rgba(22, 119, 255, 0.15), rgba(19, 194, 194, 0.1))' 
                      : 'transparent',
                    color: isActive ? '#fff' : 'rgba(255,255,255,0.6)',
                    fontWeight: isActive ? 600 : 'normal',
                    position: 'relative',
                    opacity: item.key === '#' ? 0.4 : 1,
                    border: isActive ? '1px solid rgba(22, 119, 255, 0.2)' : '1px solid transparent',
                    boxShadow: isActive ? '0 4px 20px rgba(22, 119, 255, 0.15)' : 'none',
                    textAlign: 'center' as const
                  }}
                >
                  {/* 激活指示器 */}
                  {isActive && (
                    <div style={{
                      position: 'absolute',
                      left: '-12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '3px',
                      height: '60%',
                      background: 'linear-gradient(180deg, #1677ff, #13c2c2)',
                      borderRadius: '0 3px 3px 0',
                      boxShadow: '0 0 12px rgba(22, 119, 255, 0.4)'
                    }} />
                  )}

                  {/* 图标 */}
                  <div style={{
                    width: collapsed ? '36px' : '32px',
                    height: collapsed ? '36px' : '32px',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: collapsed ? '18px' : '16px',
                    background: isActive 
                      ? 'linear-gradient(135deg, #1677ff, #13c2c2)' 
                      : 'rgba(255,255,255,0.06)',
                    boxShadow: isActive ? '0 4px 12px rgba(22,119,255,0.3)' : 'none',
                    transition: 'all 0.3s',
                    flexShrink: 0
                  }}>
                    {item.icon}
                  </div>

                  {/* 文字 */}
                  {!collapsed && (
                    <div style={{ flex: 1, textAlign: 'left' as const }}>
                      <div style={{ fontSize: '14px', lineHeight: 1.3 }}>{item.label}</div>
                      <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', lineHeight: 1.3 }}>{item.desc}</div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* 底部版本信息 */}
          {!collapsed && (
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '16px 20px',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <div style={{
                width: '8px', height: '8px',
                borderRadius: '50%',
                background: '#52c41a',
                boxShadow: '0 0 8px rgba(82, 196, 26, 0.4)',
                animation: 'pulse-glow 2s ease-in-out infinite'
              }} />
              <div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>系统运行中</div>
                <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)' }}>v1.0.0 · Mock Mode</div>
              </div>
            </div>
          )}
        </Sider>

        {/* 右侧内容区 */}
        <Layout style={{ 
          marginLeft: collapsed ? '80px' : '256px',
          transition: 'margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          background: 'transparent'
        }}>
          <Content
            style={{
              padding: '24px',
              minHeight: 'calc(100vh - 64px)',
              overflow: 'auto',
              background: 'transparent'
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