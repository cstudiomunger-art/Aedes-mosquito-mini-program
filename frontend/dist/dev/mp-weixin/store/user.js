"use strict";
const common_vendor = require("../common/vendor.js");
const useUserStore = common_vendor.defineStore("user", {
  state: () => ({
    token: common_vendor.index.getStorageSync("token") || "",
    userInfo: common_vendor.index.getStorageSync("userInfo") || null
  }),
  getters: {
    isLoggedIn: (state) => !!state.token,
    userId: (state) => {
      var _a;
      return ((_a = state.userInfo) == null ? void 0 : _a.id) || null;
    },
    userNickname: (state) => {
      var _a;
      return ((_a = state.userInfo) == null ? void 0 : _a.nickname) || "未登录";
    },
    userAvatar: (state) => {
      var _a;
      return ((_a = state.userInfo) == null ? void 0 : _a.avatarUrl) || "";
    },
    userPoints: (state) => {
      var _a;
      return ((_a = state.userInfo) == null ? void 0 : _a.points) || 0;
    },
    userLevel: (state) => {
      var _a;
      return ((_a = state.userInfo) == null ? void 0 : _a.level) || 1;
    }
  },
  actions: {
    /**
     * 设置token和用户信息
     */
    setTokenAndUser(token, userInfo) {
      this.token = token;
      this.userInfo = userInfo;
      common_vendor.index.setStorageSync("token", token);
      common_vendor.index.setStorageSync("userInfo", userInfo);
    },
    /**
     * 更新用户信息
     */
    updateUserInfo(userInfo) {
      this.userInfo = { ...this.userInfo, ...userInfo };
      common_vendor.index.setStorageSync("userInfo", this.userInfo);
    },
    /**
     * 清除登录信息
     */
    clearUserInfo() {
      this.token = "";
      this.userInfo = null;
      common_vendor.index.removeStorageSync("token");
      common_vendor.index.removeStorageSync("userInfo");
    },
    /**
     * 增加积分
     */
    addPoints(points) {
      if (this.userInfo) {
        this.userInfo.points = (this.userInfo.points || 0) + points;
        common_vendor.index.setStorageSync("userInfo", this.userInfo);
      }
    }
  }
});
exports.useUserStore = useUserStore;
