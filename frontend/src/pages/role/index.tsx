import React from 'react'
import { Card, Table, Tag, Space, Button, Tree, Descriptions } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'

const Role: React.FC = () => {
  const roleColumns = [
    {
      title: '角色ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: '角色名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '权限数量',
      dataIndex: 'permissionCount',
      key: 'permissionCount',
    },
    {
      title: '用户数',
      dataIndex: 'userCount',
      key: 'userCount',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'success' : 'error'}>
          {status === 'active' ? '激活' : '禁用'}
        </Tag>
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

  const treeData = [
    {
      title: '系统设置',
      key: '0-0',
      children: [
        { title: '用户管理', key: '0-0-0' },
        { title: '角色管理', key: '0-0-1' },
        { title: '菜单管理', key: '0-0-2' },
      ],
    },
    {
      title: '内容管理',
      key: '0-1',
      children: [
        { title: '文章管理', key: '0-1-0' },
        { title: '评论管理', key: '0-1-1' },
      ],
    },
    {
      title: '监控中心',
      key: '0-2',
      children: [
        { title: '系统监控', key: '0-2-0' },
        { title: '日志审计', key: '0-2-1' },
      ],
    }
  ]

  const roleData = [
    { id: 1, name: '超级管理员', permissionCount: 25, userCount: 3, status: 'active' },
    { id: 2, name: '普通管理员', permissionCount: 15, userCount: 12, status: 'active' },
    { id: 3, name: '内容编辑', permissionCount: 8, userCount: 24, status: 'active' },
    { id: 4, name: '访客', permissionCount: 3, userCount: 156, status: 'active' },
  ]

  return (
    <Card
      title="角色管理"
      extra={
        <Button type="primary" icon={<PlusOutlined />}>
          新增角色
        </Button>
      }
    >
      <Descriptions title="角色权限分配" style={{ marginBottom: 24 }}>
        <Descriptions.Item label="角色总数">4</Descriptions.Item>
        <Descriptions.Item label="总权限数">51</Descriptions.Item>
        <Descriptions.Item label="启用角色">4</Descriptions.Item>
      </Descriptions>

      <div style={{ display: 'flex', gap: 24 }}>
        <div style={{ flex: 2 }}>
          <Table 
            columns={roleColumns} 
            dataSource={roleData} 
            rowKey="id"
            pagination={{ pageSize: 5 }}
          />
        </div>
        
        <div style={{ flex: 1 }}>
          <Card title="权限树">
            <Tree
              checkable
              defaultExpandedKeys={['0-0', '0-1']}
              defaultSelectedKeys={['0-0-0']}
              defaultCheckedKeys={['0-0-0', '0-0-1']}
              treeData={treeData}
            />
          </Card>
        </div>
      </div>
    </Card>
  )
}

export default Role
