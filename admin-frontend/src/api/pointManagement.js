/**
 * 孳生地管理相关接口
 */

import request from '@/utils/request'

/**
 * 获取孳生地列表
 */
export const getPointList = (params) => {
  return request({
    url: '/admin/points',
    method: 'get',
    params
  })
}

/**
 * 获取孳生地详情
 */
export const getPointDetail = (id) => {
  return request({
    url: `/admin/points/${id}`,
    method: 'get'
  })
}

/**
 * 指派清理人员
 */
export const assignCleaner = (id, cleanerId) => {
  return request({
    url: `/admin/points/${id}/assign`,
    method: 'put',
    data: { cleanerId }
  })
}

/**
 * 标记为已完成（保留接口，但实际不使用，因为用户自己完成清理）
 */
export const markCompleted = (id) => {
  return request({
    url: `/admin/points/${id}/complete`,
    method: 'put'
  })
}

