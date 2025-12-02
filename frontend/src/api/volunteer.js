/**
 * 志愿者相关接口
 */
import { get, post } from '@/utils/request'

/**
 * 获取志愿者信息
 */
export const getVolunteerInfo = (userId) => {
    return get(`/volunteers/user/${userId}`, { skipErrorToast: true })
}

/**
 * 获取志愿活动列表
 */
export const getVolunteerActivities = (params) => {
    return get('/volunteers/activities', params)
}

/**
 * 注册成为志愿者
 */
export const registerVolunteer = (userId) => {
    return post('/volunteers/register', { userId })
}

/**
 * 获取志愿活动详情
 */
export const getVolunteerActivity = (id) => {
    return get(`/volunteers/activities/${id}`)
}

/**
 * 检查活动参与状态
 */
export const checkParticipationStatus = (activityId, userId) => {
    return get(`/volunteers/activities/${activityId}/participation`, { userId, skipErrorToast: true })
}

/**
 * 报名参加活动
 */
export const joinActivity = (activityId, userId) => {
    return post(`/volunteers/activities/${activityId}/join`, { userId })
}

/**
 * 获取用户参与的活动列表
 */
export const getUserParticipations = (userId) => {
    return get(`/volunteers/users/${userId}/participations`)
}
