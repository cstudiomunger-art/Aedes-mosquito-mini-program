/**
 * 积分配置管理相关接口
 */

import request from '@/utils/request'

/**
 * 获取所有积分配置
 */
export const getPointsConfigs = () => {
  return request({
    url: '/admin/points-config',
    method: 'get'
  })
}

/**
 * 更新积分配置
 */
export const updatePointsConfig = (id, data) => {
  return request({
    url: `/admin/points-config/${id}`,
    method: 'put',
    data
  })
}

