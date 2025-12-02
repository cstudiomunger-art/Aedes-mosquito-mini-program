<template>
  <view class="login-container">
    <view class="logo-area">
      <view class="logo-circle">
        <text class="logo-emoji">🦟</text>
      </view>
      <text class="app-name">伊蚊清剿队</text>
      <text class="app-slogan">守护社区健康，共建无蚊家园</text>
    </view>

    <!-- 登录步骤 -->
    <view class="login-content">
      <!-- 步骤1：一键登录 -->
      <view v-if="step === 1" class="step-1">
        <button 
          class="login-btn" 
          open-type="getPhoneNumber"
          @getphonenumber="handleWechatPhoneLogin"
          :loading="loading"
        >
          <text class="icon">💬</text>
          <text>微信手机号一键登录</text>
        </button>
        <view class="agreement">
          <text>登录即代表同意</text>
          <text class="link">《用户协议》</text>
          <text>和</text>
          <text class="link">《隐私政策》</text>
        </view>
      </view>

      <!-- 步骤2：完善信息 -->
      <view v-else class="step-2">
        <view class="section-title">完善个人信息</view>
        <view class="section-desc">请设置您的头像和昵称，以便在社区中展示</view>

        <view class="form-item">
          <button 
            class="avatar-wrapper" 
            open-type="chooseAvatar" 
            @chooseavatar="onChooseAvatar"
          >
            <image 
              class="avatar" 
              :src="userInfo.avatarUrl || defaultAvatar" 
              mode="aspectFill"
            />
            <view class="edit-icon">📷</view>
          </button>
          <text class="tip">点击设置头像</text>
        </view>

        <view class="form-item">
          <text class="label">昵称</text>
          <input 
            type="nickname" 
            class="nickname-input" 
            placeholder="请输入昵称" 
            v-model="userInfo.nickname"
            @blur="onNicknameBlur"
          />
        </view>

        <button 
          class="submit-btn" 
          @click="handleSubmitProfile"
          :disabled="!canSubmit"
          :class="{ disabled: !canSubmit }"
        >
          进入首页
        </button>
      </view>
    </view>
  </view>
</template>

<script>
import { useUserStore } from '@/store/user'
import { wechatLogin, wechatPhoneLogin, updateUser } from '@/api/user'

export default {
  data() {
    return {
      step: 1,
      loading: false,
      defaultAvatar: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0',
      userInfo: {
        avatarUrl: '',
        nickname: ''
      }
    }
  },
  computed: {
    canSubmit() {
      return this.userInfo.avatarUrl && this.userInfo.nickname
    }
  },
  methods: {
    async handleWechatPhoneLogin(e) {
      if (e.detail.errMsg && e.detail.errMsg !== 'getPhoneNumber:ok') {
        uni.showToast({ title: '需要授权手机号才能登录', icon: 'none' })
        return
      }

      this.loading = true
      try {
        // 1. 获取登录凭证 code (用于换取 openid)
        const { code: loginCode } = await uni.login({
          provider: 'weixin'
        })

        if (!loginCode) {
          throw new Error('获取登录凭证失败')
        }

        // 2. 获取手机号凭证 code
        const phoneCode = e.detail.code
        if (!phoneCode) {
          throw new Error('获取手机号凭证失败')
        }

        // 3. 调用后端登录接口
        const res = await wechatPhoneLogin({
          loginCode,
          phoneCode
        })

        const { token, userInfo } = res
        
        // 4. 保存登录态
        const userStore = useUserStore()
        userStore.setTokenAndUser(token, userInfo)

        // 5. 判断是否需要完善信息
        if (userInfo.nickname === 'WeChat User' || !userInfo.avatarUrl) {
          this.step = 2
          this.userInfo.avatarUrl = userInfo.avatarUrl
          this.userInfo.nickname = userInfo.nickname === 'WeChat User' ? '' : userInfo.nickname
        } else {
          uni.navigateBack()
          uni.showToast({ title: '登录成功', icon: 'success' })
        }
      } catch (error) {
        console.error('登录失败:', error)
        uni.showToast({ title: error.message || '登录失败，请重试', icon: 'none' })
      } finally {
        this.loading = false
      }
    },

    // 保留旧的登录方法作为备用（如果需要）
    async handleWechatLogin() {
      this.loading = true
      try {
        // 1. 获取临时登录凭证 code
        const { code } = await uni.login({
          provider: 'weixin'
        })

        if (!code) {
          throw new Error('获取登录凭证失败')
        }

        // 2. 调用后端登录接口
        const res = await wechatLogin(code)

        const { token, userInfo } = res
        
        // 3. 保存登录态
        const userStore = useUserStore()
        userStore.setTokenAndUser(token, userInfo)

        // 4. 判断是否需要完善信息
        // 如果是默认昵称或无头像，进入步骤2
        if (userInfo.nickname === 'WeChat User' || !userInfo.avatarUrl) {
          this.step = 2
          // 预填现有信息
          this.userInfo.avatarUrl = userInfo.avatarUrl
          this.userInfo.nickname = userInfo.nickname === 'WeChat User' ? '' : userInfo.nickname
        } else {
          // 信息已完善，直接返回
          uni.navigateBack()
          uni.showToast({ title: '登录成功', icon: 'success' })
        }
      } catch (error) {
        console.error('登录失败:', error)
        uni.showToast({ title: error.message || '登录失败，请重试', icon: 'none' })
      } finally {
        this.loading = false
      }
    },

    onChooseAvatar(e) {
      const { avatarUrl } = e.detail
      this.userInfo.avatarUrl = avatarUrl
      // 注意：这里获取的是临时路径，实际项目中可能需要上传到服务器
      // 本示例中直接使用临时路径，或者您可以添加上传逻辑
    },

    onNicknameBlur(e) {
      // 微信输入法会自动填充，也可以手动输入
      const { value } = e.detail
      this.userInfo.nickname = value
    },

    async handleSubmitProfile() {
      if (!this.canSubmit) return

      try {
        const userStore = useUserStore()
        
        // 更新用户信息
        const res = await updateUser({
          nickname: this.userInfo.nickname,
          avatarUrl: this.userInfo.avatarUrl
        })

        // 更新本地存储
        userStore.updateUserInfo(res)
        
        uni.showToast({ title: '设置成功', icon: 'success' })
        setTimeout(() => {
          uni.navigateBack()
        }, 1500)
      } catch (error) {
        uni.showToast({ title: '保存失败', icon: 'none' })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;

.login-container {
  min-height: 100vh;
  background: #fff;
  padding: 0 60rpx;
  display: flex;
  flex-direction: column;
}

.logo-area {
  margin-top: 160rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 120rpx;

  .logo-circle {
    width: 160rpx;
    height: 160rpx;
    background: linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 32rpx;
    box-shadow: 0 8rpx 24rpx rgba(76, 175, 80, 0.15);

    .logo-emoji {
      font-size: 80rpx;
    }
  }

  .app-name {
    font-size: 40rpx;
    font-weight: bold;
    color: $text-primary;
    margin-bottom: 16rpx;
  }

  .app-slogan {
    font-size: 28rpx;
    color: $text-secondary;
  }
}

.login-content {
  flex: 1;
}

.login-btn {
  background: #07C160;
  color: #fff;
  border-radius: 48rpx;
  height: 96rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  font-weight: 500;
  margin-bottom: 32rpx;
  border: none;

  .icon {
    font-size: 40rpx;
    margin-right: 16rpx;
  }

  &:active {
    opacity: 0.9;
  }
}

.agreement {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 24rpx;
  color: $text-secondary;

  .link {
    color: #576B95;
  }
}

.step-2 {
  .section-title {
    font-size: 36rpx;
    font-weight: bold;
    color: $text-primary;
    margin-bottom: 16rpx;
    text-align: center;
  }

  .section-desc {
    font-size: 28rpx;
    color: $text-secondary;
    margin-bottom: 60rpx;
    text-align: center;
  }

  .form-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 48rpx;

    .avatar-wrapper {
      width: 160rpx;
      height: 160rpx;
      padding: 0;
      background: none;
      border-radius: 50%;
      position: relative;
      margin-bottom: 24rpx;

      &::after {
        border: none;
      }

      .avatar {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background: #f5f5f5;
      }

      .edit-icon {
        position: absolute;
        bottom: 0;
        right: 0;
        background: rgba(0,0,0,0.5);
        color: #fff;
        width: 48rpx;
        height: 48rpx;
        border-radius: 50%;
        font-size: 24rpx;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }

    .tip {
      font-size: 24rpx;
      color: $text-secondary;
    }

    .label {
      align-self: flex-start;
      font-size: 28rpx;
      color: $text-primary;
      margin-bottom: 16rpx;
      margin-left: 32rpx;
    }

    .nickname-input {
      width: 100%;
      height: 96rpx;
      background: #F5F5F5;
      border-radius: 16rpx;
      padding: 0 32rpx;
      font-size: 30rpx;
      box-sizing: border-box;
    }
  }

  .submit-btn {
    margin-top: 60rpx;
    background: $primary-green;
    color: #fff;
    border-radius: 48rpx;
    height: 96rpx;
    line-height: 96rpx;
    font-size: 32rpx;
    font-weight: bold;

    &.disabled {
      background: #ccc;
      color: #fff;
    }
  }
}
</style>
