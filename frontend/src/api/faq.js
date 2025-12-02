/**
 * FAQ相关接口
 */
import { get } from '@/utils/request'

/**
 * 获取所有活跃FAQ
 */
export const getActiveFaqs = () => {
    return get('/faqs/active')
}
