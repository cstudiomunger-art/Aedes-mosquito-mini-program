/**
 * 管理员信息和Token管理 (Pinia)
 */

import { defineStore } from 'pinia'

export const useAdminStore = defineStore('admin', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    adminInfo: JSON.parse(localStorage.getItem('adminInfo') || 'null')
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    adminName: (state) => state.adminInfo?.nickname || '管理员'
  },

  actions: {
    /**
     * 设置token和管理员信息
     */
    setTokenAndAdmin(token, adminInfo) {
      this.token = token
      this.adminInfo = adminInfo
      localStorage.setItem('token', token)
      localStorage.setItem('adminInfo', JSON.stringify(adminInfo))
    },

    /**
     * 清除登录信息
     */
    clearAdminInfo() {
      this.token = ''
      this.adminInfo = null
      localStorage.removeItem('token')
      localStorage.removeItem('adminInfo')
    }
  }
})

