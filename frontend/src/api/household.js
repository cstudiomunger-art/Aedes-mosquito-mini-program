/**
 * 家庭防线相关接口
 */

import { get, post } from '@/utils/request'

/**
 * 获取所有SOP任务
 */
export const getAllSopTasks = () => {
  return get('/sop-tasks')
}

/**
 * 执行SOP任务
 */
export const executeSopTask = (data) => {
  return post('/sop-tasks/logs', data)
}

/**
 * 获取今日SOP执行日志
 */
export const getTodaySopLogs = () => {
  return get('/sop-tasks/logs/today')
}

