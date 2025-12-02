/**
 * Dashboard 相关接口
 */

import request from '@/utils/request'

/**
 * 获取仪表盘统计数据
 */
export const getDashboardSummary = () => {
  return request({
    url: '/dashboard/summary',
    method: 'get'
  })
}
