/**
 * 文件上传相关接口
 */

import { get } from '@/utils/request'

/**
 * 获取腾讯云COS上传临时密钥
 */
export const getCosSts = () => {
  return get('/files/cos/sts')
}

