/**
 * 用户信息和Token管理 (Pinia)
 */

import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: uni.getStorageSync('token') || '',
    userInfo: uni.getStorageSync('userInfo') || null
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    userId: (state) => state.userInfo?.id || null,
    userNickname: (state) => state.userInfo?.nickname || '未登录',
    userAvatar: (state) => state.userInfo?.avatarUrl || '',
    userPoints: (state) => state.userInfo?.points || 0,
    userLevel: (state) => state.userInfo?.level || 1
  },

  actions: {
    /**
     * 设置token和用户信息
     */
    setTokenAndUser(token, userInfo) {
      this.token = token
      this.userInfo = userInfo
      uni.setStorageSync('token', token)
      uni.setStorageSync('userInfo', userInfo)
    },

    /**
     * 更新用户信息
     */
    updateUserInfo(userInfo) {
      this.userInfo = { ...this.userInfo, ...userInfo }
      uni.setStorageSync('userInfo', this.userInfo)
    },

    /**
     * 清除登录信息
     */
    clearUserInfo() {
      this.token = ''
      this.userInfo = null
      uni.removeStorageSync('token')
      uni.removeStorageSync('userInfo')
    },

    /**
     * 增加积分
     */
    addPoints(points) {
      if (this.userInfo) {
        this.userInfo.points = (this.userInfo.points || 0) + points
        uni.setStorageSync('userInfo', this.userInfo)
      }
    }
  }
})

