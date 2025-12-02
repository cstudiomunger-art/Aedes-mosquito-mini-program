/**
 * 用户相关接口
 */

import { get, post, put } from '@/utils/request'

/**
 * 微信登录/注册
 */
export const wechatLogin = (code) => {
  return post('/auth/login/wechat', { code })
}

/**
 * 微信手机号一键登录
 */
export const wechatPhoneLogin = (data) => {
  return post('/auth/login/wechat-phone', data)
}

/**
 * 获取当前用户信息
 */
export const getCurrentUser = () => {
  return get('/users/me')
}

/**
 * 更新用户信息
 */
export const updateUser = (data) => {
  return put('/users/me', data)
}

/**
 * 获取用户成就列表
 */
export const getUserAchievements = () => {
  return get('/users/me/achievements')
}

