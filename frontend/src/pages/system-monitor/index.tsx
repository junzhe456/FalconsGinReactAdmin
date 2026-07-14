import React from 'react'
import { Row, Col, Progress, Timeline, Statistic, Table, Tag } from 'antd'
import { 
  DesktopOutlined, DatabaseOutlined, CloudOutlined, ApiOutlined,
  CheckCircleOutlined, ExclamationCircleOutlined, ClockCircleOutlined,
  UserOutlined, MonitorOutlined, AlertOutlined, ThunderboltOutlined
} from '@ant-design/icons'

const SystemMonitor: React.FC = () => {
  const serverData = [
    { key: '1', server: 'Web服务器', status: '运行中', cpu: 45, memory: 62, disk: 38 },
    { key: '2', server: '数据库服务器', status: '运行中', cpu: 72, memory: 85, disk: 45 },
    { key: '3', server: '缓存服务器', status: '运行中', cpu: 32, memory: 28, disk: 24 },
    { key: '4', server: '文件服务器', status: '维护中', cpu: 15, memory: 42, disk: 68 },
  ]

  const columns = [
    {
      title: '服务器',
      dataIndex: 'server',
      key: 'server',
      render: (text: string) => (
        <span style={{ color: '#fff' }}>
          <DesktopOutlined style={{ marginRight: 8, color: '#1677ff' }} />
          {text}
        </span>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag 
          color={status === '运行中' ? 'success' : 'warning'}
          style={{ 
            borderRadius: '6px',
            background: status === '运行中' ? 'rgba(82,196,26,0.15)' : 'rgba(250,140,22,0.15)',
            border: `1px solid ${status === '运行中' ? 'rgba(82,196,26,0.3)' : 'rgba(250,140,22,0.3)'}`,
            color: status === '运行中' ? '#52c41a' : '#fa8c16',
          }}
        >
          {status === '运行中' ? '✅' : '🔄'} {status}
        </Tag>
      )
    },
    {
      title: 'CPU使用率',
      dataIndex: 'cpu',
      key: 'cpu',
      render: (value: number) => (
        <Progress 
          percent={value} 
          size="small" 
          strokeColor={value > 80 ? '#f5222d' : value > 60 ? '#fa8c16' : '#52c41a'}
          trailColor="rgba(255,255,255,0.06)"
          format={() => `${value}%`}
        />
      )
    },
    {
      title: '内存使用',
      dataIndex: 'memory',
      key: 'memory',
      render: (value: number) => (
        <Progress 
          percent={value} 
          size="small" 
          strokeColor={value > 80 ? '#f5222d' : value > 60 ? '#fa8c16' : '#722ed1'}
          trailColor="rgba(255,255,255,0.06)"
          format={() => `${value}%`}
        />
      )
    },
    {
      title: '磁盘使用',
      dataIndex: 'disk',
      key: 'disk',
      render: (value: number) => (
        <Progress 
          percent={value} 
          size="small" 
          strokeColor={value > 80 ? '#f5222d' : value > 60 ? '#fa8c16' : '#13c2c2'}
          trailColor="rgba(255,255,255,0.06)"
          format={() => `${value}%`}
        />
      )
    }
  ]

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <div style={{ fontSize: '20px', fontWeight: 600, color: '#fff', marginBottom: '4px' }}>
          📊 监控中心
        </div>
        <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>
          系统运行状态实时监控
        </div>
      </div>

      {/* 顶部门户指标 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        {[
          { title: '系统可用性', value: 99.9, suffix: '%', color: '#52c41a', icon: <CheckCircleOutlined /> },
          { title: '平均响应时间', value: 156, suffix: 'ms', color: '#1677ff', icon: <ClockCircleOutlined /> },
          { title: '错误率', value: 0.3, suffix: '%', color: '#fa8c16', icon: <ExclamationCircleOutlined /> },
          { title: '并发用户', value: 287, suffix: '', color: '#722ed1', icon: <UserOutlined /> },
        ].map((item, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <div style={{
              padding: '20px',
              borderRadius: '16px',
              background: 'rgba(255,255,255,0.04)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.08)',
              height: '100%',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s',
            }}
              className="stat-item"
            >
              <div style={{
                position: 'absolute', right: '16px', top: '16px',
                width: '40px', height: '40px', borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '18px',
                background: `${item.color}15`,
                color: item.color,
              }}>
                {item.icon}
              </div>
              <Statistic
                title={<span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px' }}>{item.title}</span>}
                value={item.value}
                suffix={item.suffix}
                valueStyle={{ color: '#fff', fontWeight: 700, fontSize: '28px' }}
              />
            </div>
          </Col>
        ))}
      </Row>

      {/* 服务器监控列表 */}
      <div style={{
        padding: '24px',
        borderRadius: '16px',
        marginBottom: '24px',
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        <div style={{ fontSize: '16px', fontWeight: 600, color: '#fff', marginBottom: '16px' }}>
          <MonitorOutlined style={{ marginRight: '8px', color: '#1677ff' }} />
          服务器实时监控
        </div>
        <Table columns={columns} dataSource={serverData} pagination={false} />
      </div>

      {/* 资源趋势 + 系统事件 */}
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={12}>
          <div style={{
            padding: '24px',
            borderRadius: '16px',
            background: 'rgba(255,255,255,0.04)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div style={{ fontSize: '16px', fontWeight: 600, color: '#fff', marginBottom: '20px' }}>
              <ThunderboltOutlined style={{ marginRight: '8px', color: '#fa8c16' }} />
              资源使用趋势
            </div>
            {[
              { label: 'CPU使用率', value: 45, color: '#1677ff' },
              { label: '内存使用', value: 68, color: '#13c2c2' },
              { label: '网络带宽', value: 60, suffix: '240 Mbps', color: '#722ed1' },
            ].map((item, index) => (
              <div key={index} style={{ marginBottom: index < 2 ? '20px' : 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>{item.label}</span>
                  <span style={{ color: '#fff', fontWeight: 500, fontSize: '13px' }}>
                    {item.value}% {item.suffix && `| ${item.suffix}`}
                  </span>
                </div>
                <Progress 
                  percent={item.value} 
                  strokeColor={item.color}
                  trailColor="rgba(255,255,255,0.06)"
                  showInfo={false}
                />
              </div>
            ))}
          </div>
        </Col>

        <Col xs={24} lg={12}>
          <div style={{
            padding: '24px',
            borderRadius: '16px',
            background: 'rgba(255,255,255,0.04)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div style={{ fontSize: '16px', fontWeight: 600, color: '#fff', marginBottom: '20px' }}>
              <AlertOutlined style={{ marginRight: '8px', color: '#f5222d' }} />
              系统事件
            </div>
            <Timeline
              items={[
                {
                  dot: <DatabaseOutlined style={{ color: '#52c41a', fontSize: '14px' }} />,
                  children: <div><div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>02:30</div><div style={{ color: 'rgba(255,255,255,0.8)' }}>数据库备份完成</div></div>,
                },
                {
                  dot: <ApiOutlined style={{ color: '#1677ff', fontSize: '14px' }} />,
                  children: <div><div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>15:20</div><div style={{ color: 'rgba(255,255,255,0.8)' }}>API请求峰值 1,234/s</div></div>,
                },
                {
                  dot: <CloudOutlined style={{ color: '#722ed1', fontSize: '14px' }} />,
                  children: <div><div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>09:00-09:15</div><div style={{ color: 'rgba(255,255,255,0.8)' }}>服务器重启维护</div></div>,
                },
                {
                  dot: <DesktopOutlined style={{ color: '#fa8c16', fontSize: '14px' }} />,
                  children: <div><div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>昨天 22:00</div><div style={{ color: 'rgba(255,255,255,0.8)' }}>安全漏洞扫描完成</div></div>,
                },
              ]}
            />
          </div>
        </Col>
      </Row>

      {/* 系统状态总览 */}
      <div style={{
        marginTop: '24px',
        padding: '20px 24px',
        borderRadius: '12px',
        background: 'rgba(82,196,26,0.08)',
        border: '1px solid rgba(82,196,26,0.15)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <CheckCircleOutlined style={{ color: '#52c41a', fontSize: '16px' }} />
          <span style={{ color: '#52c41a', fontWeight: 600, fontSize: '14px' }}>系统运行状态</span>
        </div>
        <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8 }}>
          ✅ 所有系统服务运行正常 · 📊 磁盘使用率合理 · 🔒 安全扫描无高风险漏洞 · ⚡ 系统性能稳定
        </div>
      </div>
    </div>
  )
}

export default SystemMonitor