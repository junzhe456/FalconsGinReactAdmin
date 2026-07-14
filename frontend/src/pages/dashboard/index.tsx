import React from 'react'
import { Card, Row, Col, Statistic, Progress, Button, List, Avatar, Tag, Alert, Timeline } from 'antd'
import { 
  UserOutlined, 
  TeamOutlined, 
  EyeOutlined, 
  DollarOutlined, 
  ArrowUpOutlined, 
  ArrowDownOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons'
import '@/styles/dashboard.scss'

const Dashboard: React.FC = () => {
  const statsData = [
    { title: '总用户数', value: 1284, trend: '+12%', icon: <UserOutlined />, color: '#1677ff' },
    { title: '活跃用户', value: 876, trend: '+8%', icon: <TeamOutlined />, color: '#52c41a' },
    { title: '总访问量', value: '2.8K', trend: '+23%', icon: <EyeOutlined />, color: '#722ed1' },
    { title: '销售额', value: '¥128,560', trend: '-3%', icon: <DollarOutlined />, color: '#fa8c16' }
  ]

  const systemStats = [
    { label: 'CPU使用率', value: 65 },
    { label: '内存使用', value: 78 },
    { label: '磁盘空间', value: 42 }
  ]

  const todoList = [
    { id: 1, title: '系统性能优化', desc: '数据库查询性能调优', priority: 'urgent', status: 'pending' },
    { id: 2, title: '用户反馈处理', desc: '收集并处理新功能建议', priority: 'medium', status: 'in-progress' },
    { id: 3, title: '季度报告编写', desc: '2026年Q1运营报告', priority: 'low', status: 'pending' }
  ]

  const recentActivities = [
    { time: '10:30', desc: '系统更新 - 发布版本 v1.2.0', icon: <CheckCircleOutlined /> },
    { time: '09:15', desc: '用户管理 - 新增用户「测试账号」', icon: <UserOutlined /> },
    { time: '昨天 16:45', desc: '安全审计 - 检测到异常登录尝试', icon: <ExclamationCircleOutlined /> },
    { time: '昨天 14:20', desc: '数据备份 - 完成数据库自动备份', icon: <CheckCircleOutlined /> }
  ]

  return (
    <div className="dashboard">
      <Alert
        message="欢迎使用 FalconsGinReactAdmin 后台管理系统"
        description="基于 Gin + React 的企业级后台管理系统，采用如意国风科技蓝主题设计，提供完善的用户、权限、菜单和监控管理功能。"
        type="info"
        showIcon
        style={{ marginBottom: 24 }}
      />

      <Row gutter={[16, 16]} className="dashboard-stats">
        {statsData.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card className="stat-card">
              <div className="stat-icon" style={{ background: `${stat.color}15`, color: stat.color }}>
                {stat.icon}
              </div>
              <div className="stat-title">{stat.title}</div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-trend" style={{ color: stat.trend.startsWith('+') ? '#52c41a' : '#f5222d' }}>
                {stat.trend.startsWith('+') ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                {stat.trend}
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="系统状态监控" style={{ marginBottom: 16 }}>
            {systemStats.map((item, index) => (
              <div key={index} style={{ marginBottom: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: '#666' }}>{item.label}</span>
                  <span style={{ fontWeight: 500 }}>{item.value}%</span>
                </div>
                <Progress 
                  percent={item.value} 
                  strokeColor={item.value > 80 ? '#f5222d' : item.value > 60 ? '#fa8c16' : '#52c41a'}
                  showInfo={false}
                />
              </div>
            ))}
          </Card>

          <Card title="最近操作">
            <Timeline
              items={recentActivities.map((activity, index) => ({
                dot: activity.icon,
                children: (
                  <div>
                    <div style={{ fontSize: '12px', color: '#999' }}>{activity.time}</div>
                    <div>{activity.desc}</div>
                  </div>
                )
              }))}
            />
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="待办事项" style={{ marginBottom: 16 }}>
            <List
              dataSource={todoList}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={
                      <Avatar 
                        style={{ 
                          backgroundColor: 
                            item.priority === 'urgent' ? '#f5222d' : 
                            item.priority === 'medium' ? '#fa8c16' : '#52c41a'
                        }}
                      >
                        {item.priority === 'urgent' ? '急' : item.priority === 'medium' ? '中' : '低'}
                      </Avatar>
                    }
                    title={item.title}
                    description={item.desc}
                  />
                  <Tag color={item.status === 'pending' ? 'default' : 'processing'}>
                    {item.status === 'pending' ? '待处理' : '进行中'}
                  </Tag>
                </List.Item>
              )}
            />
          </Card>

          <Card title="快速操作">
            <Row gutter={[8, 8]}>
              <Col span={12}>
                <Button type="primary" block icon={<UserOutlined />}>
                  新增用户
                </Button>
              </Col>
              <Col span={12}>
                <Button block icon={<DollarOutlined />}>
                  数据导出
                </Button>
              </Col>
              <Col span={12}>
                <Button block icon={<EyeOutlined />}>
                  生成报表
                </Button>
              </Col>
              <Col span={12}>
                <Button block icon={<TeamOutlined />}>
                  权限管理
                </Button>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Dashboard
