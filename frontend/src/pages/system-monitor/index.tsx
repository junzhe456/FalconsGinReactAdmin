import React from 'react'
import { Card, Row, Col, Progress, Timeline, Statistic, Table } from 'antd'
import { 
  DesktopOutlined, 
  DatabaseOutlined, 
  CloudOutlined, 
  ApiOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  ClockCircleOutlined,
  UserOutlined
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
        <span>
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
        <span style={{ color: status === '运行中' ? '#52c41a' : '#fa8c16' }}>
          {status === '运行中' ? '✅' : '🔄'} {status}
        </span>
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
          strokeColor={value > 80 ? '#f5222d' : value > 60 ? '#fa8c16' : '#52c41a'}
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
          strokeColor={value > 80 ? '#f5222d' : value > 60 ? '#fa8c16' : '#52c41a'}
          format={() => `${value}%`}
        />
      )
    }
  ]

  return (
    <div>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="系统可用性"
              value={99.9}
              suffix="%"
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="平均响应时间"
              value={156}
              suffix="ms"
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#1677ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="错误率"
              value={0.3}
              suffix="%"
              prefix={<ExclamationCircleOutlined />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="并发用户"
              value={287}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>

      <Card title="服务器监控" style={{ marginBottom: 24 }}>
        <Table 
          columns={columns} 
          dataSource={serverData} 
          pagination={false}
        />
      </Card>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="资源使用趋势">
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>CPU使用率</span>
                <span>45%</span>
              </div>
              <Progress percent={45} strokeColor="#1677ff" />
            </div>
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>内存使用</span>
                <span>68%</span>
              </div>
              <Progress percent={68} strokeColor="#13c2c2" />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>网络带宽</span>
                <span>240 Mbps</span>
              </div>
              <Progress percent={60} strokeColor="#722ed1" />
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="系统事件">
            <Timeline
              items={[
                {
                  dot: <DatabaseOutlined style={{ color: '#52c41a' }} />,
                  children: '数据库备份完成 (02:30)',
                },
                {
                  dot: <ApiOutlined style={{ color: '#1677ff' }} />,
                  children: 'API请求峰值 1,234/s (15:20)',
                },
                {
                  dot: <CloudOutlined style={{ color: '#722ed1' }} />,
                  children: '服务器重启维护 (09:00-09:15)',
                },
                {
                  dot: <DesktopOutlined style={{ color: '#fa8c16' }} />,
                  children: '安全漏洞扫描完成 (昨天 22:00)',
                },
              ]}
            />
          </Card>
        </Col>
      </Row>

      <Card title="系统提示" style={{ marginTop: 24, background: '#f6ffed', borderColor: '#b7eb8f' }}>
        <p>✅ 所有系统服务运行正常</p>
        <p>📊 建议定期检查磁盘空间，当前使用率合理</p>
        <p>🔒 安全扫描未发现高风险漏洞</p>
        <p>🔄 系统性能稳定，响应时间在可接受范围内</p>
      </Card>
    </div>
  )
}

export default SystemMonitor