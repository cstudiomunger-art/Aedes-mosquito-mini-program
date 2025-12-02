/**
 * 成就相关接口
 */
import { get } from '@/utils/request'

/**
 * 获取所有活跃成就
 */
export const getActiveAchievements = () => {
    return get('/achievements/active')
}

/**
 * 获取成就详情
 */
export const getAchievement = (id) => {
    return get(`/achievements/${id}`)
}
