import React from 'react'
import { Card, Row, Col, Progress, List, Avatar, Timeline, Tag, Space, Typography } from 'antd'
import {
  UserOutlined, TeamOutlined, EyeOutlined, DollarOutlined,
  ArrowUpOutlined, ArrowDownOutlined, CheckCircleOutlined,
  ClockCircleOutlined, ExclamationCircleOutlined, ThunderboltOutlined,
  GithubOutlined, ApiOutlined, SafetyCertificateOutlined,
  RocketOutlined, SettingOutlined, FileTextOutlined,
  MoreOutlined
} from '@ant-design/icons'

const { Text, Title } = Typography

const Dashboard: React.FC = () => {
  const statsData = [
    { title: '总用户数', value: '1,284', trend: '+12.5%', icon: <UserOutlined />, color: '#1677ff', bgColor: 'rgba(22,119,255,0.1)' },
    { title: '活跃用户', value: '876', trend: '+8.3%', icon: <TeamOutlined />, color: '#52c41a', bgColor: 'rgba(82,196,26,0.1)' },
    { title: '今日访问', value: '2.8K', trend: '+23.1%', icon: <EyeOutlined />, color: '#722ed1', bgColor: 'rgba(114,46,209,0.1)' },
    { title: '营收总额', value: '¥128,560', trend: '-2.7%', icon: <DollarOutlined />, color: '#fa8c16', bgColor: 'rgba(250,140,22,0.1)' },
  ]

  return (
    <div style={{
      animation: 'fade-in 0.5s ease-out',
    }}>
      {/* 欢迎横幅 */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(22,119,255,0.08), rgba(19,194,194,0.08))',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: 16,
        padding: '20px 24px',
        marginBottom: 24,
        border: '1px solid rgba(22,119,255,0.12)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* 装饰光晕 */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-10%',
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(22,119,255,0.08), transparent)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-30%',
          left: '20%',
          width: 150,
          height: 150,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(19,194,194,0.06), transparent)',
          pointerEvents: 'none',
        }} />

        <Row align="middle" justify="space-between">
          <Col>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: 'linear-gradient(135deg, #1677ff, #13c2c2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
                boxShadow: '0 8px 24px rgba(22,119,255,0.25)',
                animation: 'pulse-glow 3s ease-in-out infinite',
              }}>
                🦅
              </div>
              <div>
                <Title level={4} style={{ margin: 0, color: '#1a1a2e' }}>
                  欢迎回来，阿哲
                </Title>
                <Text type="secondary" style={{ fontSize: 13 }}>
                  系统运行正常 · 今日有 12 条待处理事项 · 上次登录：09:15 AM
                </Text>
              </div>
            </div>
          </Col>
          <Col>
            <Space>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 14px',
                borderRadius: 8,
                background: 'rgba(82,196,26,0.1)',
                color: '#52c41a',
                fontSize: 12,
                fontWeight: 500,
              }}>
                <CheckCircleOutlined />
                系统健康
              </span>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 14px',
                borderRadius: 8,
                background: 'rgba(22,119,255,0.1)',
                color: '#1677ff',
                fontSize: 12,
                fontWeight: 500,
                cursor: 'pointer',
              }}>
                <RocketOutlined />
                查看详情
              </span>
            </Space>
          </Col>
        </Row>
      </div>

      {/* 统计卡片 - 3D玻璃拟态 */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {statsData.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <div
              className="glass-card"
              style={{
                padding: '20px 24px',
                animation: `slide-in-up 0.5s ease-out ${index * 0.1}s forwards`,
                opacity: 0,
              }}
            >
              {/* 图标 */}
              <div style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: stat.bgColor,
                color: stat.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 22,
                marginBottom: 16,
                position: 'relative',
                overflow: 'hidden',
              }}>
                {stat.icon}
                <div style={{
                  position: 'absolute',
                  top: -4,
                  right: -4,
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${stat.color}40, transparent)`,
                }} />
              </div>

              {/* 值 */}
              <div style={{
                fontSize: 28,
                fontWeight: 700,
                color: '#1a1a2e',
                lineHeight: 1,
                marginBottom: 8,
                fontFamily: 'Inter, -apple-system, sans-serif',
              }}>
                {stat.value}
              </div>

              {/* 标题和趋势 */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <span style={{ fontSize: 14, color: '#8c8c8c' }}>{stat.title}</span>
                <span style={{
                  fontSize: 12,
                  fontWeight: 500,
                  color: stat.trend.startsWith('+') ? '#52c41a' : '#f5222d',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                }}>
                  {stat.trend.startsWith('+') ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                  {stat.trend}
                </span>
              </div>
            </div>
          </Col>
        ))}
      </Row>

      {/* 主内容区域 */}
      <Row gutter={[16, 16]}>
        {/* 左侧 - 系统监控 + 待办事项 */}
        <Col xs={24} lg={16}>
          {/* 系统监控卡片 */}
          <div className="glass-card" style={{ padding: 24, marginBottom: 16 }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 20,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: 'linear-gradient(135deg, #1677ff, #13c2c2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontSize: 16,
                }}>
                  <ThunderboltOutlined />
                </div>
                <span style={{ fontSize: 16, fontWeight: 600, color: '#1a1a2e' }}>
                  系统状态监控
                </span>
              </div>
              <span style={{
                fontSize: 12, color: '#1677ff', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 4,
              }}>
                查看全部 <MoreOutlined />
              </span>
            </div>

            {[
              { label: 'CPU 使用率', value: 65, color: '#1677ff', sub: '2.4 GHz · 4核' },
              { label: '内存占用', value: 78, color: '#722ed1', sub: '12.5 GB / 16 GB' },
              { label: '磁盘空间', value: 42, color: '#13c2c2', sub: '210 GB / 500 GB' },
              { label: '网络带宽', value: 55, color: '#fa8c16', sub: '240 Mbps · 延迟 12ms' },
            ].map((item, i) => (
              <div key={i} style={{
                marginBottom: i < 3 ? 20 : 0,
                animation: `slide-in-up 0.4s ease-out ${(i + 4) * 0.1}s forwards`,
                opacity: 0,
              }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  marginBottom: 8,
                }}>
                  <span style={{ fontSize: 13, color: '#595959' }}>{item.label}</span>
                  <span style={{ fontSize: 12, color: '#8c8c8c' }}>{item.sub}</span>
                </div>
                <div style={{
                  height: 6,
                  borderRadius: 3,
                  background: 'rgba(0,0,0,0.04)',
                  overflow: 'hidden',
                  position: 'relative',
                }}>
                  <div style={{
                    width: `${item.value}%`,
                    height: '100%',
                    borderRadius: 3,
                    background: `linear-gradient(90deg, ${item.color}, ${item.color}cc)`,
                    transition: 'width 1s ease-out',
                    boxShadow: `inset 0 0 6px ${item.color}40`,
                    position: 'relative',
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: 0, right: 0,
                      width: 12, height: '100%',
                      borderRadius: 3,
                      background: `${item.color}40`,
                    }} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 待办事项 */}
          <div className="glass-card" style={{ padding: 24 }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 16,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: 'linear-gradient(135deg, #13c2c2, #36cfc9)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontSize: 16,
                }}>
                  <FileTextOutlined />
                </div>
                <span style={{ fontSize: 16, fontWeight: 600, color: '#1a1a2e' }}>
                  待办事项
                </span>
              </div>
              <Tag color="blue" style={{ borderRadius: 6 }}>3 条待处理</Tag>
            </div>

            <List
              dataSource={[
                { title: '系统性能优化', desc: '数据库查询索引优化，预计提升 40% 性能', priority: 'urgent', time: '2小时前' },
                { title: '用户反馈处理', desc: '处理 12 条新功能建议和 3 条bug报告', priority: 'medium', time: '4小时前' },
                { title: '季度报告编写', desc: '2026年Q2运营数据汇总与分析', priority: 'low', time: '1天前' },
                { title: '安全漏洞修复', desc: '修复 XSS 和 CSRF 防护中发现的潜在风险', priority: 'urgent', time: '3天前' },
              ]}
              renderItem={(item) => {
                const colorMap: Record<string, string> = { urgent: '#f5222d', medium: '#fa8c16', low: '#52c41a' }
                const labelMap: Record<string, string> = { urgent: '紧急', medium: '中等', low: '一般' }
                return (
                  <List.Item
                    style={{
                      padding: '12px 0',
                      borderBottom: '1px solid rgba(0,0,0,0.04)',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                    }}
                    className="hover-lift"
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(22,119,255,0.02)'; e.currentTarget.style.paddingLeft = '8px' }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.paddingLeft = '0' }}
                  >
                    <List.Item.Meta
                      avatar={
                        <div style={{
                          width: 8, height: 8, borderRadius: '50%',
                          background: colorMap[item.priority],
                          marginTop: 6,
                          boxShadow: `0 0 8px ${colorMap[item.priority]}60`,
                        }} />
                      }
                      title={
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: 14, fontWeight: 500 }}>{item.title}</span>
                          <Tag color={colorMap[item.priority]} style={{
                            fontSize: 10, lineHeight: '16px', padding: '0 6px',
                            borderRadius: 4, border: 'none',
                          }}>
                            {labelMap[item.priority]}
                          </Tag>
                        </div>
                      }
                      description={
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <Text type="secondary" style={{ fontSize: 12 }}>{item.desc}</Text>
                          <Text type="secondary" style={{ fontSize: 11 }}>{item.time}</Text>
                        </div>
                      }
                    />
                  </List.Item>
                )
              }}
            />
          </div>
        </Col>

        {/* 右侧 - 操作日志 + 快速操作 */}
        <Col xs={24} lg={8}>
          {/* 最近操作 */}
          <div className="glass-card" style={{ padding: 24, marginBottom: 16 }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 16,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: 'linear-gradient(135deg, #722ed1, #eb2f96)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontSize: 16,
                }}>
                  <ClockCircleOutlined />
                </div>
                <span style={{ fontSize: 16, fontWeight: 600, color: '#1a1a2e' }}>
                  最近操作
                </span>
              </div>
            </div>

            <Timeline
              items={[
                {
                  dot: <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 14 }} />,
                  children: (
                    <div>
                      <div style={{ fontSize: 11, color: '#8c8c8c' }}>10:30 AM</div>
                      <div style={{ fontSize: 13, color: '#1a1a2e' }}>系统更新 v1.2.0 发布</div>
                    </div>
                  )
                },
                {
                  dot: <UserOutlined style={{ color: '#1677ff', fontSize: 14 }} />,
                  children: (
                    <div>
                      <div style={{ fontSize: 11, color: '#8c8c8c' }}>09:15 AM</div>
                      <div style={{ fontSize: 13, color: '#1a1a2e' }}>新增用户「测试账号」</div>
                    </div>
                  )
                },
                {
                  dot: <ExclamationCircleOutlined style={{ color: '#fa8c16', fontSize: 14 }} />,
                  children: (
                    <div>
                      <div style={{ fontSize: 11, color: '#8c8c8c' }}>昨天 16:45</div>
                      <div style={{ fontSize: 13, color: '#1a1a2e' }}>安全审计 - 发现异常登录</div>
                    </div>
                  )
                },
                {
                  dot: <SafetyCertificateOutlined style={{ color: '#13c2c2', fontSize: 14 }} />,
                  children: (
                    <div>
                      <div style={{ fontSize: 11, color: '#8c8c8c' }}>昨天 14:20</div>
                      <div style={{ fontSize: 13, color: '#1a1a2e' }}>数据库自动备份完成</div>
                    </div>
                  )
                },
              ]}
            />
          </div>

          {/* 快速操作 */}
          <div className="glass-card" style={{ padding: 24 }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 16,
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: 'linear-gradient(135deg, #fa8c16, #fadb14)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', fontSize: 18,
              }}>
                <RocketOutlined />
              </div>
              <span style={{ fontSize: 16, fontWeight: 600, color: '#1a1a2e' }}>
                快速操作
              </span>
            </div>

            <Row gutter={[8, 8]}>
              {[
                { icon: <UserOutlined />, label: '新增用户', color: '#1677ff' },
                { icon: <FileTextOutlined />, label: '数据导出', color: '#13c2c2' },
                { icon: <ApiOutlined />, label: '生成报表', color: '#722ed1' },
                { icon: <SettingOutlined />, label: '权限管理', color: '#fa8c16' },
                { icon: <SafetyCertificateOutlined />, label: '安全检查', color: '#52c41a' },
                { icon: <GithubOutlined />, label: 'Git 部署', color: '#1a1a2e' },
              ].map((btn, i) => (
                <Col span={12} key={i}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '10px 14px',
                      borderRadius: 10,
                      background: 'rgba(0,0,0,0.02)',
                      border: '1px solid rgba(0,0,0,0.04)',
                      cursor: 'pointer',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                    className="hover-lift"
                    onMouseEnter={e => {
                      e.currentTarget.style.background = `${btn.color}10`
                      e.currentTarget.style.borderColor = `${btn.color}30`
                      e.currentTarget.style.transform = 'translateY(-2px)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(0,0,0,0.02)'
                      e.currentTarget.style.borderColor = 'rgba(0,0,0,0.04)'
                      e.currentTarget.style.transform = 'translateY(0)'
                    }}
                  >
                    <span style={{ color: btn.color, fontSize: 16 }}>{btn.icon}</span>
                    <span style={{ fontSize: 13, color: '#595959', fontWeight: 500 }}>{btn.label}</span>
                  </div>
                </Col>
              ))}
            </Row>
          </div>
        </Col>
      </Row>
    </div>
  )
}

export default Dashboard