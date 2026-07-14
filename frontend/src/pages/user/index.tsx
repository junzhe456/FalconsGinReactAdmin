import React from 'react'
import { Card, Alert, Table, Space, Button, Input } from 'antd'
import { SearchOutlined, UserAddOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'

const { Search } = Input

const User: React.FC = () => {
  const columns = [
    {
      title: '用户ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: '用户名',
      dataIndex: 'username',
      key: 'username',
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <span style={{ color: status === 'active' ? '#52c41a' : '#f5222d' }}>
          {status === 'active' ? '激活' : '禁用'}
        </span>
      )
    },
    {
      title: '操作',
      key: 'actions',
      render: () => (
        <Space size="small">
          <Button type="link" icon={<EditOutlined />} size="small">编辑</Button>
          <Button type="link" danger icon={<DeleteOutlined />} size="small">删除</Button>
        </Space>
      )
    }
  ]

  const mockData = [
    { id: 1, username: 'admin', email: 'admin@example.com', role: '超级管理员', status: 'active' },
    { id: 2, username: 'user1', email: 'user1@example.com', role: '普通用户', status: 'active' },
    { id: 3, username: 'user2', email: 'user2@example.com', role: '测试用户', status: 'active' },
    { id: 4, username: 'user3', email: 'user3@example.com', role: '访客', status: 'disabled' },
  ]

  return (
    <Card
      title="用户管理"
      extra={
        <Space>
          <Search
            placeholder="搜索用户"
            onSearch={() => console.log('搜索')}
            style={{ width: 200 }}
          />
          <Button type="primary" icon={<UserAddOutlined />}>
            新增用户
          </Button>
        </Space>
      }
    >
      <Table 
        columns={columns} 
        dataSource={mockData} 
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />
    </Card>
  )
}

export default User
