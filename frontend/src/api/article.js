/**
 * 文章/资讯相关接口
 */
import { get } from '@/utils/request'

/**
 * 获取文章列表
 */
export const getArticles = (params) => {
    return get('/articles', params)
}

/**
 * 获取文章详情
 * @param {string|number} id 文章ID
 */
export const getArticleDetail = (id) => {
    return get(`/articles/${id}`)
}

/**
 * 获取相关文章推荐
 */
export const getRelatedArticles = (currentId) => {
    return get('/articles', {
        status: 'published',
        pageSize: 3
    }).then(res => {
        // 过滤掉当前文章并只取前2篇
        const list = res.content || []
        return list
            .filter(item => String(item.id) !== String(currentId))
            .slice(0, 2)
    })
}
