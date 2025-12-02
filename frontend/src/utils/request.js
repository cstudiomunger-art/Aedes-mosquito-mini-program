/**
 * uni.request 封装，含拦截器
 */

// API Base URL - 在生产环境需要修改为实际的API地址
const BASE_URL = 'http://localhost:8080/api/v1'

// 请求拦截器
const requestInterceptor = (config) => {
  // 从store获取token
  const token = uni.getStorageSync('token')
  if (token) {
    config.header = config.header || {}
    config.header['Authorization'] = `Bearer ${token}`
  }

  // 设置默认header
  config.header = {
    'Content-Type': 'application/json',
    ...config.header
  }

  return config
}

// 响应拦截器
const responseInterceptor = (response) => {
  const { statusCode, data } = response

  // HTTP状态码检查
  if (statusCode !== 200) {
    // 403 错误不显示 toast，由调用方处理
    if (statusCode !== 403 && !response.config?.skipErrorToast) {
      uni.showToast({
        title: `请求失败: ${statusCode}`,
        icon: 'none'
      })
    }
    return Promise.reject(new Error(`HTTP Error: ${statusCode}`))
  }

  // 业务状态码检查
  // 处理两种返回格式：
  // 1. 包装格式：{code: 0, data: ...}
  // 2. 直接返回：[...] 或 {...}
  if (data && typeof data === 'object' && 'code' in data) {
    // 包装格式
    if (data.code !== 0) {
      // Token失效，跳转到登录
      if (data.code === 41001 || data.code === 41002) {
        uni.removeStorageSync('token')
        uni.removeStorageSync('userInfo')
        uni.reLaunch({
          url: '/pages/index/index'
        })
      }

      uni.showToast({
        title: data.message || '请求失败',
        icon: 'none'
      })
      return Promise.reject(new Error(data.message || '请求失败'))
    }
    return data.data
  }

  // 直接返回数据（后端直接返回ResponseEntity）
  return data
}

/**
 * 封装的请求方法
 */
const request = (options) => {
  return new Promise((resolve, reject) => {
    // 请求拦截
    const config = requestInterceptor({
      url: options.url.startsWith('http') ? options.url : `${BASE_URL}${options.url}`,
      method: options.method || 'GET',
      data: options.data,
      header: options.header || {},
      timeout: options.timeout || 10000,
      skipErrorToast: options.skipErrorToast // 透传自定义配置
    })

    uni.request({
      ...config,
      success: (res) => {
        try {
          const data = responseInterceptor(res)
          resolve(data)
        } catch (error) {
          reject(error)
        }
      },
      fail: (error) => {
        uni.showToast({
          title: '网络请求失败',
          icon: 'none'
        })
        reject(error)
      }
    })
  })
}

// 便捷方法
export const get = (url, params = {}) => {
  // 提取配置选项
  const { skipErrorToast, ...queryParams } = params

  const queryString = Object.keys(queryParams)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(queryParams[key])}`)
    .join('&')
  const fullUrl = queryString ? `${url}?${queryString}` : url

  return request({
    url: fullUrl,
    method: 'GET',
    skipErrorToast // 传递配置选项
  })
}

export const post = (url, data = {}) => {
  return request({ url, method: 'POST', data })
}

export const put = (url, data = {}) => {
  return request({ url, method: 'PUT', data })
}

export const del = (url, data = {}) => {
  return request({ url, method: 'DELETE', data })
}

export default request

