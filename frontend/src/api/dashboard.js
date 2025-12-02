/**
 * 指挥中心相关接口
 */

import { get } from '@/utils/request'

/**
 * 获取首页综合数据
 */
export const getDashboardSummary = () => {
  return get('/dashboard/summary')
}

/**
 * 获取排行榜
 */
export const getLeaderboard = (type = 'points') => {
  return get('/dashboard/leaderboard', { type })
}

