/**
 * 登录相关接口
 */

import request from '@/utils/request'

/**
 * 管理员登录
 */
export const adminLogin = (data) => {
  return request({
    url: '/auth/login/admin',
    method: 'post',
    data
  })
}

/**
 * 退出登录
 */
export const logout = () => {
  return request({
    url: '/auth/logout',
    method: 'post'
  })
}

