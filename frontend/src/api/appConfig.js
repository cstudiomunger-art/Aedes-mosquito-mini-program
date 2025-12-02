/**
 * 应用配置相关接口
 */
import { get } from '@/utils/request'

/**
 * 获取应用配置
 */
export const getAppConfigs = () => {
    return get('/app-configs')
}

/**
 * 提交用户反馈
 */
export const submitFeedback = (data) => {
    return post('/feedbacks', data)
}
