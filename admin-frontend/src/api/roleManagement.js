/**
 * 角色管理相关接口
 */

import request from '@/utils/request'

/**
 * 获取所有角色信息
 */
export const getRoles = () => {
  return request({
    url: '/admin/roles',
    method: 'get'
  })
}

