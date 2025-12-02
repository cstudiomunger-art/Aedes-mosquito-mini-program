/**
 * axios 封装，含拦截器
 */

import axios from 'axios'

const service = axios.create({
  baseURL: import.meta.env.VITE_BASE_API || 'http://localhost:8080/api/v1',
  timeout: 10000
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    // 从localStorage获取token
    const token = localStorage.getItem('token')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  error => {
    console.error('请求错误:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    const res = response.data
    
    // 如果返回的是统一响应格式
    if (res.code !== undefined) {
      if (res.code !== 0) {
        // Token失效，跳转到登录
        if (res.code === 41001 || res.code === 41002) {
          localStorage.removeItem('token')
          localStorage.removeItem('adminInfo')
          window.location.href = '/login'
        }
        
        return Promise.reject(new Error(res.message || '请求失败'))
      }
      return res.data
    }
    
    return res
  },
  error => {
    console.error('响应错误:', error)
    
    // 处理 403 Forbidden 错误（未认证）
    if (error.response && error.response.status === 403) {
      localStorage.removeItem('token')
      localStorage.removeItem('adminInfo')
      // 避免在登录页面重复跳转
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
      return Promise.reject(new Error('未授权，请先登录'))
    }
    
    // 处理 401 Unauthorized 错误（token 无效）
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('adminInfo')
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
      return Promise.reject(new Error('登录已过期，请重新登录'))
    }
    
    return Promise.reject(error)
  }
)

export default service

