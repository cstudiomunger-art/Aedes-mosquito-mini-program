/**
 * 用户管理相关接口
 */

import request from '@/utils/request'

/**
 * 获取用户列表
 */
export const getUserList = (params) => {
  return request({
    url: '/admin/users',
    method: 'get',
    params
  })
}

/**
 * 获取用户详情
 */
export const getUserDetail = (id) => {
  return request({
    url: `/admin/users/${id}`,
    method: 'get'
  })
}

/**
 * 更新用户信息
 */
export const updateUser = (id, data) => {
  return request({
    url: `/admin/users/${id}`,
    method: 'put',
    data
  })
}

/**
 * 删除用户
 */
export const deleteUser = (id) => {
  return request({
    url: `/admin/users/${id}`,
    method: 'delete'
  })
}

/**
 * 扣除用户积分
 */
export const deductPoints = (id, data) => {
  return request({
    url: `/admin/users/${id}/points/deduct`,
    method: 'put',
    data
  })
}

