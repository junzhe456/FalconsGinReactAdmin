import React from 'react'
import { Table, Space, Button, Input, Tag } from 'antd'
import { SearchOutlined, UserAddOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'

const { Search } = Input

const User: React.FC = () => {
  const columns = [
    {
      title: '用户ID',
      dataIndex: 'id',
      key: 'id',
      render: (text: number) => <span style={{ color: 'rgba(255,255,255,0.6)' }}>#{text}</span>,
    },
    {
      title: '用户名',
      dataIndex: 'username',
      key: 'username',
      render: (text: string) => (
        <span style={{ color: '#fff', fontWeight: 500 }}>{text}</span>
      ),
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
      render: (text: string) => <span style={{ color: 'rgba(255,255,255,0.6)' }}>{text}</span>,
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      render: (text: string) => (
        <Tag color="blue" style={{ borderRadius: '6px' }}>{text}</Tag>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag 
          color={status === 'active' ? 'green' : 'red'}
          style={{ 
            borderRadius: '6px',
            background: status === 'active' ? 'rgba(82,196,26,0.15)' : 'rgba(245,34,45,0.15)',
            border: `1px solid ${status === 'active' ? 'rgba(82,196,26,0.3)' : 'rgba(245,34,45,0.3)'}`,
            color: status === 'active' ? '#52c41a' : '#f5222d',
          }}
        >
          {status === 'active' ? '激活' : '禁用'}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'actions',
      render: () => (
        <Space size="small">
          <Button type="link" icon={<EditOutlined />} size="small" 
            style={{ color: 'rgba(255,255,255,0.6)' }}>编辑</Button>
          <Button type="link" danger icon={<DeleteOutlined />} size="small">删除</Button>
        </Space>
      ),
    },
  ]

  const mockData = [
    { id: 1, username: 'admin', email: 'admin@falcons.com', role: '超级管理员', status: 'active' },
    { id: 2, username: 'user_阿哲', email: 'zhe@falcons.com', role: '超级管理员', status: 'active' },
    { id: 3, username: 'test_ops', email: 'ops@falcons.com', role: '运维管理员', status: 'active' },
    { id: 4, username: 'test_editor', email: 'editor@falcons.com', role: '内容编辑', status: 'active' },
    { id: 5, username: 'test_guest', email: 'guest@falcons.com', role: '访客', status: 'disabled' },
  ]

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* 页面标题 */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ fontSize: '20px', fontWeight: 600, color: '#fff', marginBottom: '4px' }}>
          👤 用户管理
        </div>
        <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>
          管理系统所有用户的账号信息与权限分配
        </div>
      </div>

      {/* 搜索/操作栏 */}
      <div style={{
        padding: '16px 24px',
        borderRadius: '12px',
        marginBottom: '16px',
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.06)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <Space size={12}>
          <Search
            placeholder="搜索用户名、邮箱..."
            style={{ width: 280 }}
            prefix={<SearchOutlined style={{ color: 'rgba(255,255,255,0.3)' }} />}
            variant="borderless"
          />
        </Space>
        <Button 
          type="primary" 
          icon={<UserAddOutlined />}
          style={{
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #1677ff, #13c2c2)',
            border: 'none',
            boxShadow: '0 4px 12px rgba(22,119,255,0.3)',
            height: '38px',
            padding: '0 20px',
          }}
        >
          新增用户
        </Button>
      </div>

      {/* 数据表格 - 玻璃拟态 */}
      <div style={{
        padding: '24px',
        borderRadius: '16px',
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        <Table 
          columns={columns} 
          dataSource={mockData} 
          rowKey="id"
          pagination={{ 
            pageSize: 10,
            itemRender: (page, type) => {
              if (type === 'page') {
                return <span style={{ color: 'rgba(255,255,255,0.6)' }}>{page}</span>;
              }
              return null;
            },
          }}
        />
      </div>
    </div>
  )
}

export default User