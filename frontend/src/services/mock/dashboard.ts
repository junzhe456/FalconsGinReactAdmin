import type { StatItem, SystemStat, TodoItem } from '@/types'

export const mockStats: StatItem[] = [
  { title: '总用户数', value: '1,284', trend: '+12.5%', color: '#1677ff', bgColor: 'rgba(22,119,255,0.1)' },
  { title: '活跃用户', value: '876', trend: '+8.3%', color: '#52c41a', bgColor: 'rgba(82,196,26,0.1)' },
  { title: '今日访问', value: '2.8K', trend: '+23.1%', color: '#722ed1', bgColor: 'rgba(114,46,209,0.1)' },
  { title: '营收总额', value: '¥128,560', trend: '-2.7%', color: '#fa8c16', bgColor: 'rgba(250,140,22,0.1)' },
]

export const mockSystemStats: SystemStat[] = [
  { label: 'CPU 使用率', value: 65, color: '#1677ff', sub: '2.4 GHz · 4核' },
  { label: '内存占用', value: 78, color: '#722ed1', sub: '12.5 GB / 16 GB' },
  { label: '磁盘空间', value: 42, color: '#13c2c2', sub: '210 GB / 500 GB' },
  { label: '网络带宽', value: 55, color: '#fa8c16', sub: '240 Mbps · 12ms' },
]

export const mockTodos: TodoItem[] = [
  { id: 1, title: '系统性能优化', desc: '数据库查询索引优化，预计提升40%性能', priority: 'urgent', time: '2小时前' },
  { id: 2, title: '用户反馈处理', desc: '处理12条新功能建议和3条bug报告', priority: 'medium', time: '4小时前' },
  { id: 3, title: '季度报告编写', desc: '2026年Q2运营数据汇总与分析', priority: 'low', time: '1天前' },
  { id: 4, title: '安全漏洞修复', desc: '修复XSS和CSRF防护中发现的潜在风险', priority: 'urgent', time: '3天前' },
]
