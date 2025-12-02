import request from '@/utils/request';

// 获取FAQ列表
export function getFaqs(params) {
    return request({
        url: '/faqs',
        method: 'get',
        params
    });
}

// 获取所有活跃FAQ
export function getActiveFaqs() {
    return request({
        url: '/faqs/active',
        method: 'get'
    });
}

// 获取FAQ详情
export function getFaq(id) {
    return request({
        url: `/faqs/${id}`,
        method: 'get'
    });
}

// 创建FAQ
export function createFaq(data) {
    return request({
        url: '/faqs',
        method: 'post',
        data
    });
}

// 更新FAQ
export function updateFaq(id, data) {
    return request({
        url: `/faqs/${id}`,
        method: 'put',
        data
    });
}

// 删除FAQ
export function deleteFaq(id) {
    return request({
        url: `/faqs/${id}`,
        method: 'delete'
    });
}
