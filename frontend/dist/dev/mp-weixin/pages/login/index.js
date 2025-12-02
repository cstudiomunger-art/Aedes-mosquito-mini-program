"use strict";
const common_vendor = require("../../common/vendor.js");
const store_user = require("../../store/user.js");
const api_user = require("../../api/user.js");
const _sfc_main = {
  data() {
    return {
      step: 1,
      loading: false,
      defaultAvatar: "https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0",
      userInfo: {
        avatarUrl: "",
        nickname: ""
      }
    };
  },
  computed: {
    canSubmit() {
      return this.userInfo.avatarUrl && this.userInfo.nickname;
    }
  },
  methods: {
    async handleWechatPhoneLogin(e) {
      if (e.detail.errMsg && e.detail.errMsg !== "getPhoneNumber:ok") {
        common_vendor.index.showToast({ title: "需要授权手机号才能登录", icon: "none" });
        return;
      }
      this.loading = true;
      try {
        const { code: loginCode } = await common_vendor.index.login({
          provider: "weixin"
        });
        if (!loginCode) {
          throw new Error("获取登录凭证失败");
        }
        const phoneCode = e.detail.code;
        if (!phoneCode) {
          throw new Error("获取手机号凭证失败");
        }
        const res = await api_user.wechatPhoneLogin({
          loginCode,
          phoneCode
        });
        const { token, userInfo } = res;
        const userStore = store_user.useUserStore();
        userStore.setTokenAndUser(token, userInfo);
        if (userInfo.nickname === "WeChat User" || !userInfo.avatarUrl) {
          this.step = 2;
          this.userInfo.avatarUrl = userInfo.avatarUrl;
          this.userInfo.nickname = userInfo.nickname === "WeChat User" ? "" : userInfo.nickname;
        } else {
          common_vendor.index.navigateBack();
          common_vendor.index.showToast({ title: "登录成功", icon: "success" });
        }
      } catch (error) {
        console.error("登录失败:", error);
        common_vendor.index.showToast({ title: error.message || "登录失败，请重试", icon: "none" });
      } finally {
        this.loading = false;
      }
    },
    // 保留旧的登录方法作为备用（如果需要）
    async handleWechatLogin() {
      this.loading = true;
      try {
        const { code } = await common_vendor.index.login({
          provider: "weixin"
        });
        if (!code) {
          throw new Error("获取登录凭证失败");
        }
        const res = await api_user.wechatLogin(code);
        const { token, userInfo } = res;
        const userStore = store_user.useUserStore();
        userStore.setTokenAndUser(token, userInfo);
        if (userInfo.nickname === "WeChat User" || !userInfo.avatarUrl) {
          this.step = 2;
          this.userInfo.avatarUrl = userInfo.avatarUrl;
          this.userInfo.nickname = userInfo.nickname === "WeChat User" ? "" : userInfo.nickname;
        } else {
          common_vendor.index.navigateBack();
          common_vendor.index.showToast({ title: "登录成功", icon: "success" });
        }
      } catch (error) {
        console.error("登录失败:", error);
        common_vendor.index.showToast({ title: error.message || "登录失败，请重试", icon: "none" });
      } finally {
        this.loading = false;
      }
    },
    onChooseAvatar(e) {
      const { avatarUrl } = e.detail;
      this.userInfo.avatarUrl = avatarUrl;
    },
    onNicknameBlur(e) {
      const { value } = e.detail;
      this.userInfo.nickname = value;
    },
    async handleSubmitProfile() {
      if (!this.canSubmit)
        return;
      try {
        const userStore = store_user.useUserStore();
        const res = await api_user.updateUser({
          nickname: this.userInfo.nickname,
          avatarUrl: this.userInfo.avatarUrl
        });
        userStore.updateUserInfo(res);
        common_vendor.index.showToast({ title: "设置成功", icon: "success" });
        setTimeout(() => {
          common_vendor.index.navigateBack();
        }, 1500);
      } catch (error) {
        common_vendor.index.showToast({ title: "保存失败", icon: "none" });
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.step === 1
  }, $data.step === 1 ? {
    b: common_vendor.o((...args) => $options.handleWechatPhoneLogin && $options.handleWechatPhoneLogin(...args)),
    c: $data.loading
  } : {
    d: $data.userInfo.avatarUrl || $data.defaultAvatar,
    e: common_vendor.o((...args) => $options.onChooseAvatar && $options.onChooseAvatar(...args)),
    f: common_vendor.o((...args) => $options.onNicknameBlur && $options.onNicknameBlur(...args)),
    g: $data.userInfo.nickname,
    h: common_vendor.o(($event) => $data.userInfo.nickname = $event.detail.value),
    i: common_vendor.o((...args) => $options.handleSubmitProfile && $options.handleSubmitProfile(...args)),
    j: !$options.canSubmit,
    k: !$options.canSubmit ? 1 : ""
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-45258083"]]);
wx.createPage(MiniProgramPage);
