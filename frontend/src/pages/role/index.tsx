import React from 'react'
import { Card, Table, Tag, Space, Button, Tree, Descriptions } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, SafetyCertificateOutlined } from '@ant-design/icons'

const Role: React.FC = () => {
  const roleColumns = [
    {
      title: '角色ID',
      dataIndex: 'id',
      key: 'id',
      render: (text: number) => <span style={{ color: 'rgba(255,255,255,0.4)' }}>#{text}</span>,
    },
    {
      title: '角色名称',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <span style={{ color: '#fff', fontWeight: 500 }}>{text}</span>,
    },
    { title: '权限数量', dataIndex: 'permissionCount', key: 'permissionCount',
      render: (value: number) => <Tag color="blue" style={{ borderRadius: '6px' }}>{value} 项</Tag>
    },
    { title: '用户数', dataIndex: 'userCount', key: 'userCount',
      render: (value: number) => <span style={{ color: 'rgba(255,255,255,0.7)' }}>{value} 人</span>
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'success' : 'error'} style={{ borderRadius: '6px', background: status === 'active' ? 'rgba(82,196,26,0.15)' : 'rgba(245,34,45,0.15)', border: `1px solid ${status === 'active' ? 'rgba(82,196,26,0.3)' : 'rgba(245,34,45,0.3)'}`, color: status === 'active' ? '#52c41a' : '#f5222d' }}>
          {status === 'active' ? '启用' : '禁用'}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'actions',
      render: () => (
        <Space size="small">
          <Button type="link" icon={<EditOutlined />} size="small" style={{ color: 'rgba(255,255,255,0.6)' }}>编辑</Button>
          <Button type="link" danger icon={<DeleteOutlined />} size="small">删除</Button>
        </Space>
      ),
    },
  ]

  const roleData = [
    { id: 1, name: '超级管理员', permissionCount: 25, userCount: 3, status: 'active' },
    { id: 2, name: '普通管理员', permissionCount: 15, userCount: 12, status: 'active' },
    { id: 3, name: '内容编辑', permissionCount: 8, userCount: 24, status: 'active' },
    { id: 4, name: '访客', permissionCount: 3, userCount: 156, status: 'active' },
  ]

  const treeData = [
    { title: '系统设置', key: '0-0', children: [
      { title: '用户管理', key: '0-0-0' },
      { title: '角色管理', key: '0-0-1' },
      { title: '菜单管理', key: '0-0-2' },
    ]},
    { title: '内容管理', key: '0-1', children: [
      { title: '文章管理', key: '0-1-0' },
      { title: '评论管理', key: '0-1-1' },
    ]},
    { title: '监控中心', key: '0-2', children: [
      { title: '系统监控', key: '0-2-0' },
      { title: '日志审计', key: '0-2-1' },
    ]},
  ]

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <div style={{ fontSize: '20px', fontWeight: 600, color: '#fff', marginBottom: '4px' }}>
          🔧 角色管理
        </div>
        <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>
          角色权限配置与管理
        </div>
      </div>

      {/* 概览卡片 */}
      <div style={{
        padding: '24px',
        borderRadius: '16px',
        marginBottom: '24px',
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        <Descriptions column={3}>
          <Descriptions.Item label={<span style={{ color: 'rgba(255,255,255,0.5)' }}>角色总数</span>}>
            <span style={{ color: '#fff', fontWeight: 600, fontSize: '24px' }}>4</span>
          </Descriptions.Item>
          <Descriptions.Item label={<span style={{ color: 'rgba(255,255,255,0.5)' }}>总权限数</span>}>
            <span style={{ color: '#fff', fontWeight: 600, fontSize: '24px' }}>51</span>
          </Descriptions.Item>
          <Descriptions.Item label={<span style={{ color: 'rgba(255,255,255,0.5)' }}>启用角色</span>}>
            <span style={{ color: '#52c41a', fontWeight: 600, fontSize: '24px' }}>4</span>
          </Descriptions.Item>
        </Descriptions>
      </div>

      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        {/* 角色列表 */}
        <div style={{
          flex: 2,
          minWidth: '500px',
          padding: '24px',
          borderRadius: '16px',
          background: 'rgba(255,255,255,0.04)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <span style={{ color: '#fff', fontSize: '16px', fontWeight: 600 }}>
              <SafetyCertificateOutlined style={{ marginRight: '8px', color: '#1677ff' }} />
              角色列表
            </span>
            <Button type="primary" icon={<PlusOutlined />} style={{
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #1677ff, #13c2c2)',
              border: 'none',
              boxShadow: '0 4px 12px rgba(22,119,255,0.3)',
            }}>
              新增角色
            </Button>
          </div>
          <Table columns={roleColumns} dataSource={roleData} rowKey="id" pagination={false} />
        </div>

        {/* 权限树 */}
        <div style={{
          flex: 1,
          minWidth: '260px',
          padding: '24px',
          borderRadius: '16px',
          background: 'rgba(255,255,255,0.04)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div style={{ color: '#fff', fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>
            <SafetyCertificateOutlined style={{ marginRight: '8px', color: '#722ed1' }} />
            权限树
          </div>
          <Tree
            checkable
            defaultExpandedKeys={['0-0', '0-1']}
            defaultCheckedKeys={['0-0-0', '0-0-1']}
            treeData={treeData}
            style={{ color: 'rgba(255,255,255,0.7)' }}
          />
        </div>
      </div>
    </div>
  )
}

export default Role