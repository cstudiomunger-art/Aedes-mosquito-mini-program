/**
 * 商品/积分商城相关接口
 */
import { get, post } from '@/utils/request'

/**
 * 获取商品列表
 */
export const getProducts = (params) => {
    return get('/products', params)
}

/**
 * 获取商品详情
 */
export const getProduct = (id) => {
    return get(`/products/${id}`)
}

/**
 * 兑换商品
 */
export const exchangeProduct = (data) => {
    return post('/products/exchange', data)
}
