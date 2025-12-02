/**
 * 文章管理相关接口
 */
import request from '@/utils/request'

/**
 * 获取文章列表
 */
export const getArticles = (params) => {
    return request({
        url: '/articles',
        method: 'get',
        params
    })
}

/**
 * 获取文章详情
 */
export const getArticle = (id) => {
    return request({
        url: `/articles/${id}`,
        method: 'get'
    })
}

/**
 * 创建文章
 */
export const createArticle = (data) => {
    return request({
        url: '/articles',
        method: 'post',
        data
    })
}

/**
 * 更新文章
 */
export const updateArticle = (id, data) => {
    return request({
        url: `/articles/${id}`,
        method: 'put',
        data
    })
}

/**
 * 删除文章
 */
export const deleteArticle = (id) => {
    return request({
        url: `/articles/${id}`,
        method: 'delete'
    })
}
