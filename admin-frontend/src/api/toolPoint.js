/**
 * 工具投放点管理相关接口
 */

import request from '@/utils/request'

/**
 * 获取工具投放点列表
 */
export const getToolPointList = (params) => {
  return request({
    url: '/tool-points',
    method: 'get',
    params
  })
}

/**
 * 创建工具投放点
 */
export const createToolPoint = (data) => {
  return request({
    url: '/tool-points',
    method: 'post',
    data
  })
}

/**
 * 更新工具投放点
 */
export const updateToolPoint = (id, data) => {
  return request({
    url: `/tool-points/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除工具投放点
 */
export const deleteToolPoint = (id) => {
  return request({
    url: `/tool-points/${id}`,
    method: 'delete'
  })
}

