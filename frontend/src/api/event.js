/**
 * 活动相关接口
 */
import { get, post, put } from '@/utils/request'

/**
 * 获取活动列表
 */
export const getEvents = (params) => {
    return get('/events', params)
}

/**
 * 获取活动详情
 */
export const getEvent = (id) => {
    return get(`/events/${id}`)
}

/**
 * 报名活动
 */
export const registerEvent = (eventId) => {
    return post('/events/registrations', { eventId })
}

/**
 * 检查报名状态
 */
export const checkRegistrationStatus = (eventId) => {
    return get('/events/registrations/check', { eventId })
}

/**
 * 获取我的报名记录
 */
export const getMyRegistrations = (userId) => {
    return get(`/events/registrations/user/${userId}`)
}

/**
 * 取消报名
 */
export const cancelRegistration = (registrationId) => {
    return put(`/events/registrations/${registrationId}/cancel`)
}
