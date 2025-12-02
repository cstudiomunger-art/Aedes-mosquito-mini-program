import request from '@/utils/request';

// 获取成就列表
export function getAchievements(params) {
    return request({
        url: '/achievements',
        method: 'get',
        params
    });
}

// 获取所有活跃成就
export function getActiveAchievements() {
    return request({
        url: '/achievements/active',
        method: 'get'
    });
}

// 获取成就详情
export function getAchievement(id) {
    return request({
        url: `/achievements/${id}`,
        method: 'get'
    });
}

// 创建成就
export function createAchievement(data) {
    return request({
        url: '/achievements',
        method: 'post',
        data
    });
}

// 更新成就
export function updateAchievement(id, data) {
    return request({
        url: `/achievements/${id}`,
        method: 'put',
        data
    });
}

// 删除成就
export function deleteAchievement(id) {
    return request({
        url: `/achievements/${id}`,
        method: 'delete'
    });
}
