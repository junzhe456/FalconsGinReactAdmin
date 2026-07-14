import React from 'react'
import { Card, Row, Col, Progress, Button, Tag, Timeline, Alert, Space } from 'antd'
import { 
  UserOutlined, TeamOutlined, EyeOutlined, DollarOutlined,
  ArrowUpOutlined, ArrowDownOutlined, PlusOutlined,
  FileTextOutlined, DownloadOutlined, BarChartOutlined,
  SafetyCertificateOutlined, CloudServerOutlined, ApiOutlined,
  CheckCircleOutlined, ClockCircleOutlined, ExclamationCircleOutlined
} from '@ant-design/icons'

const Dashboard: React.FC = () => {
  const statsData = [
    { title: '总用户数', value: '1,284', trend: '+12%', icon: <UserOutlined />, color: '#1677ff', bgColor: 'rgba(22,119,255,0.15)' },
    { title: '活跃用户', value: '876', trend: '+8%', icon: <TeamOutlined />, color: '#52c41a', bgColor: 'rgba(82,196,26,0.15)' },
    { title: '总访问量', value: '2.8K', trend: '+23%', icon: <EyeOutlined />, color: '#722ed1', bgColor: 'rgba(114,46,209,0.15)' },
    { title: '销售额', value: '¥128,560', trend: '-3%', icon: <DollarOutlined />, color: '#fa8c16', bgColor: 'rgba(250,140,22,0.15)' },
  ]

  const systemStats = [
    { label: 'CPU使用率', value: 65, color: '#1677ff' },
    { label: '内存使用', value: 78, color: '#722ed1' },
    { label: '磁盘空间', value: 42, color: '#52c41a' },
    { label: '网络带宽', value: 60, color: '#13c2c2' },
  ]

  const todoList = [
    { id: 1, title: '系统性能优化', desc: '数据库查询性能调优', status: 'urgent' as const },
    { id: 2, title: '用户反馈处理', desc: '收集并处理新功能建议', status: 'medium' as const },
    { id: 3, title: '季度报告编写', desc: '2026年Q1运营报告', status: 'low' as const },
  ]

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      {/* 欢迎横幅 - 玻璃拟态 */}
      <div style={{
        padding: '24px 32px',
        borderRadius: '16px',
        marginBottom: '24px',
        background: 'linear-gradient(135deg, rgba(22,119,255,0.12), rgba(19,194,194,0.08))',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(22,119,255,0.15)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* 装饰光效 */}
        <div style={{
          position: 'absolute',
          top: '-50%', right: '-20%',
          width: '300px', height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(22,119,255,0.15) 0%, transparent 60%)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-30%', left: '-10%',
          width: '200px', height: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(19,194,194,0.1) 0%, transparent 60%)',
          pointerEvents: 'none'
        }} />
        
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '8px', color: '#fff' }}>
            🦅 欢迎回来，阿哲
          </div>
          <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8 }}>
            今天是美好的一天！系统运行正常，共有 <span style={{ color: '#1677ff', fontWeight: 600 }}>1,284</span> 位用户，
            今日活跃 <span style={{ color: '#52c41a', fontWeight: 600 }}>876</span> 人。
          </div>
        </div>
      </div>

      {/* 数据统计卡片 - 玻璃拟态 + 3D悬浮效果 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        {statsData.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <div style={{
              padding: '24px',
              borderRadius: '16px',
              background: 'rgba(255,255,255,0.04)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.08)',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              cursor: 'default',
              position: 'relative',
              overflow: 'hidden'
            }}
              className="stat-item"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                e.currentTarget.style.borderColor = 'rgba(22,119,255,0.2)';
                e.currentTarget.style.boxShadow = '0 16px 48px rgba(22,119,255,0.15), 0 0 30px rgba(19,194,194,0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* 图标 */}
              <div style={{
                position: 'absolute',
                right: '20px',
                top: '20px',
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '22px',
                background: stat.bgColor,
                color: stat.color,
                boxShadow: `0 4px 16px ${stat.color}20`
              }}>
                {stat.icon}
              </div>
              
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '4px' }}>
                {stat.title}
              </div>
              <div style={{ 
                fontSize: '36px', 
                fontWeight: 700, 
                color: '#fff',
                marginBottom: '8px',
                lineHeight: 1.2
              }}>
                {stat.value}
              </div>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '4px',
                color: stat.trend.startsWith('+') ? '#52c41a' : '#f5222d',
                fontSize: '13px',
                fontWeight: 500
              }}>
                {stat.trend.startsWith('+') ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                <span>{stat.trend} 较昨日</span>
              </div>
            </div>
          </Col>
        ))}
      </Row>

      {/* 主要内容区 - 双栏布局 */}
      <Row gutter={[24, 24]}>
        {/* 左栏 - 系统状态 + 最近操作 */}
        <Col xs={24} lg={16}>
          {/* 系统状态监控 */}
          <div style={{
            padding: '24px',
            borderRadius: '16px',
            marginBottom: '24px',
            background: 'rgba(255,255,255,0.04)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.08)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div>
                <div style={{ fontSize: '16px', fontWeight: 600, color: '#fff' }}>
                  <CloudServerOutlined style={{ marginRight: '8px', color: '#1677ff' }} />
                  系统状态监控
                </div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>
                  实时系统资源使用情况
                </div>
              </div>
              <Button 
                type="link" 
                style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}
              >
                查看详情 →
              </Button>
            </div>

            <Row gutter={[24, 16]}>
              {systemStats.map((item, index) => (
                <Col xs={24} sm={12} key={index}>
                  <div style={{ marginBottom: index < 2 ? '16px' : 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>{item.label}</span>
                      <span style={{ color: '#fff', fontWeight: 500, fontSize: '13px' }}>{item.value}%</span>
                    </div>
                    <Progress 
                      percent={item.value} 
                      strokeColor={item.color}
                      trailColor="rgba(255,255,255,0.06)"
                      showInfo={false}
                      size="small"
                    />
                  </div>
                </Col>
              ))}
            </Row>
          </div>

          {/* 最近操作时间线 */}
          <div style={{
            padding: '24px',
            borderRadius: '16px',
            background: 'rgba(255,255,255,0.04)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.08)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <div style={{ fontSize: '16px', fontWeight: 600, color: '#fff' }}>
                  <ClockCircleOutlined style={{ marginRight: '8px', color: '#13c2c2' }} />
                  最近操作
                </div>
              </div>
              <Button type="link" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>
                查看全部 →
              </Button>
            </div>
            
            <Timeline
              items={[
                {
                  dot: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
                  children: (
                    <div>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>10:30</div>
                      <div style={{ color: 'rgba(255,255,255,0.85)' }}>系统更新 - 发布版本 <Tag color="blue" style={{ fontSize: '11px' }}>v1.2.0</Tag></div>
                    </div>
                  )
                },
                {
                  dot: <UserOutlined style={{ color: '#1677ff' }} />,
                  children: (
                    <div>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>09:15</div>
                      <div style={{ color: 'rgba(255,255,255,0.85)' }}>用户管理 - 新增用户「测试账号」</div>
                    </div>
                  )
                },
                {
                  dot: <ExclamationCircleOutlined style={{ color: '#fa8c16' }} />,
                  children: (
                    <div>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>昨天 16:45</div>
                      <div style={{ color: 'rgba(255,255,255,0.85)' }}>安全审计 - 检测到异常登录尝试 <Tag color="orange" style={{ fontSize: '11px' }}>已处理</Tag></div>
                    </div>
                  )
                },
                {
                  dot: <SafetyCertificateOutlined style={{ color: '#52c41a' }} />,
                  children: (
                    <div>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>昨天 14:20</div>
                      <div style={{ color: 'rgba(255,255,255,0.85)' }}>数据备份 - 完成数据库自动备份</div>
                    </div>
                  )
                },
              ]}
            />
          </div>
        </Col>

        {/* 右栏 - 待办事项 + 快速操作 */}
        <Col xs={24} lg={8}>
          {/* 待办事项 */}
          <div style={{
            padding: '24px',
            borderRadius: '16px',
            marginBottom: '24px',
            background: 'rgba(255,255,255,0.04)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.08)'
          }}>
            <div style={{ fontSize: '16px', fontWeight: 600, color: '#fff', marginBottom: '16px' }}>
              <FileTextOutlined style={{ marginRight: '8px', color: '#fa8c16' }} />
              待办事项
            </div>
            
            {todoList.map((todo, index) => (
              <div 
                key={todo.id}
                style={{
                  padding: '16px 0',
                  borderBottom: index < todoList.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  transition: 'all 0.3s'
                }}
              >
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  marginTop: '6px',
                  flexShrink: 0,
                  background: todo.status === 'urgent' ? '#f5222d' : todo.status === 'medium' ? '#fa8c16' : '#52c41a',
                  boxShadow: `0 0 8px ${todo.status === 'urgent' ? 'rgba(245,34,45,0.4)' : todo.status === 'medium' ? 'rgba(250,140,22,0.4)' : 'rgba(82,196,26,0.4)'}`
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ color: '#fff', fontWeight: 500, fontSize: '14px', marginBottom: '2px' }}>{todo.title}</div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px' }}>{todo.desc}</div>
                </div>
                <Tag 
                  color={todo.status === 'urgent' ? 'red' : todo.status === 'medium' ? 'orange' : 'green'}
                  style={{ borderRadius: '6px', flexShrink: 0 }}
                >
                  {todo.status === 'urgent' ? '紧急' : todo.status === 'medium' ? '中等' : '低优先级'}
                </Tag>
              </div>
            ))}
          </div>

          {/* 快速操作 */}
          <div style={{
            padding: '24px',
            borderRadius: '16px',
            background: 'rgba(255,255,255,0.04)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.08)'
          }}>
            <div style={{ fontSize: '16px', fontWeight: 600, color: '#fff', marginBottom: '16px' }}>
              <BarChartOutlined style={{ marginRight: '8px', color: '#722ed1' }} />
              快速操作
            </div>
            
            <Space direction="vertical" style={{ width: '100%' }} size={12}>
              <Button 
                type="primary"
                icon={<PlusOutlined />}
                block
                size="large"
                style={{
                  height: '44px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #1677ff, #13c2c2)',
                  border: 'none',
                  boxShadow: '0 4px 16px rgba(22,119,255,0.3)',
                  fontWeight: 500,
                  fontSize: '14px'
                }}
              >
                新增用户
              </Button>
              
              <Button 
                icon={<DownloadOutlined />}
                block
                size="large"
                style={{
                  height: '44px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.8)',
                  fontWeight: 500,
                  fontSize: '14px'
                }}
              >
                数据导出
              </Button>
              
              <Button 
                icon={<BarChartOutlined />}
                block
                size="large"
                style={{
                  height: '44px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.8)',
                  fontWeight: 500,
                  fontSize: '14px'
                }}
              >
                生成报表
              </Button>
              
              <Button 
                icon={<SafetyCertificateOutlined />}
                block
                size="large"
                style={{
                  height: '44px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.8)',
                  fontWeight: 500,
                  fontSize: '14px'
                }}
              >
                权限管理
              </Button>
            </Space>
          </div>

          {/* 系统提示 */}
          <div style={{
            marginTop: '24px',
            padding: '16px 20px',
            borderRadius: '12px',
            background: 'rgba(250,173,20,0.08)',
            border: '1px solid rgba(250,173,20,0.15)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <ExclamationCircleOutlined style={{ color: '#faad14', fontSize: '16px' }} />
              <span style={{ color: '#faad14', fontWeight: 500, fontSize: '13px' }}>系统提示</span>
            </div>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8 }}>
              • 建议定期备份系统数据，避免数据丢失<br />
              • 请及时更新系统补丁，保持系统安全<br />
              • 监控系统性能，确保用户体验
            </div>
          </div>
        </Col>
      </Row>
    </div>
  )
}

export default Dashboard