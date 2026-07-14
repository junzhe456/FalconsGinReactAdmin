// 通用类型定义
export interface StatItem {
  title: string; value: string | number; trend: string
  icon: React.ReactNode; color: string; bgColor: string
}
export interface SystemStat {
  label: string; value: number; color: string; sub: string
}
export interface TodoItem {
  id: number; title: string; desc: string
  priority: 'urgent' | 'medium' | 'low'; time: string
}
export interface ActivityLog {
  time: string; desc: string
  type: 'success' | 'info' | 'warning' | 'error'
}
export interface ApiResponse<T> { code: number; message: string; data: T }
