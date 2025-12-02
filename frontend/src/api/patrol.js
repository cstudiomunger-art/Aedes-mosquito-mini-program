/**
 * 巡逻相关接口
 */

import { get, post } from '@/utils/request'

/**
 * 上报孳生地
 */
export const reportPoint = (data) => {
  return post('/community/reports', data)
}

/**
 * 获取附近的孳生地
 */
export const getNearbyPoints = (latitude, longitude, radius = 1000) => {
  return get('/community/reports/nearby', { latitude, longitude, radius })
}

/**
 * 获取我上报的列表
 */
export const getMyReports = (page = 0, size = 10) => {
  return get('/community/reports/my', { page, size })
}

/**
 * 获取单个上报点详情
 */
export const getPointDetail = (id) => {
  return get(`/community/reports/${id}`)
}

/**
 * 获取最近的工具投放点
 */
export const getNearestToolPoint = (latitude, longitude, radius = 5000) => {
  return get('/tool-points/nearest', { latitude, longitude, radius })
}

/**
 * 完成清理（上传清理后照片和工具归还照片）
 */
export const completeCleaning = (pointId, cleanedPhotoUrl, toolReturnPhotoUrl) => {
  return post(`/community/reports/${pointId}/complete`, {
    cleanedPhotoUrl,
    toolReturnPhotoUrl
  })
}

