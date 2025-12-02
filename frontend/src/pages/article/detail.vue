<template>
  <view class="container">
    <!-- 沉浸式导航栏 -->
    <view class="custom-nav" :style="{ paddingTop: statusBarHeight + 'px', opacity: navOpacity }">
      <view class="nav-content">
        <text class="nav-title">资讯详情</text>
      </view>
    </view>
    
    <!-- 返回按钮 (始终显示) -->
    <view class="back-btn" :style="{ top: statusBarHeight + 10 + 'px' }" @click="goBack">
      <text class="back-icon">←</text>
    </view>

    <Loading v-if="loading" />
    
    <ErrorState 
      v-else-if="error" 
      title="加载失败" 
      :message="errorMessage" 
      @retry="loadArticle" 
    />
    
    <view v-else-if="article" class="article-content">
      <!-- 顶部大图 -->
      <view class="hero-image-wrapper">
        <image 
          class="hero-image" 
          :src="article.image" 
          mode="aspectFill"
        />
        <view class="hero-overlay"></view>
      </view>

      <!-- 文章主体 -->
      <view class="main-body">
        <view class="header-section">
          <text class="title">{{ article.title }}</text>
          
          <view class="author-info">
            <image class="avatar" :src="article.authorAvatar" mode="aspectFill" />
            <view class="info-text">
              <text class="author-name">{{ article.author }}</text>
              <view class="meta-row">
                <text class="date">{{ article.date }}</text>
                <text class="read-count">阅读 {{ article.readCount }}</text>
              </view>
            </view>
            <button class="follow-btn">关注</button>
          </view>
        </view>

        <view class="divider"></view>

        <!-- 正文内容 -->
        <view class="rich-content">
          <rich-text :nodes="article.content"></rich-text>
        </view>

        <!-- 标签 -->
        <view class="tags-section" v-if="article.tags && article.tags.length">
          <text class="tag" v-for="(tag, index) in article.tags" :key="index"># {{ tag }}</text>
        </view>

        <!-- 相关推荐 -->
        <view class="related-section" v-if="relatedArticles.length">
          <view class="section-header">
            <text class="section-title">相关推荐</text>
          </view>
          <view 
            class="related-item" 
            v-for="item in relatedArticles" 
            :key="item.id"
            @click="navigateToArticle(item.id)"
          >
            <image class="related-image" :src="item.image" mode="aspectFill" />
            <view class="related-info">
              <text class="related-title">{{ item.title }}</text>
              <view class="related-meta">
                <text>{{ item.author }}</text>
                <text>{{ item.date }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部互动栏 -->
    <view class="interaction-bar" v-if="article">
      <view class="input-box">
        <text class="placeholder">说点什么...</text>
      </view>
      <view class="actions">
        <view class="action-item" @click="handleLike">
          <text class="icon">{{ isLiked ? '❤️' : '🤍' }}</text>
          <text class="count">{{ article.likes + (isLiked ? 1 : 0) }}</text>
        </view>
        <view class="action-item">
          <text class="icon">💬</text>
          <text class="count">{{ article.comments }}</text>
        </view>
        <view class="action-item">
          <text class="icon">🔗</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { getArticleDetail, getRelatedArticles } from '@/api/article'
import { Loading, ErrorState } from '@/components/UI'

export default {
  components: {
    Loading,
    ErrorState
  },
  data() {
    return {
      id: null,
      loading: true,
      error: false,
      errorMessage: '',
      article: null,
      relatedArticles: [],
      statusBarHeight: 20,
      navOpacity: 0,
      isLiked: false
    }
  },
  onLoad(options) {
    // 获取状态栏高度
    const sysInfo = uni.getSystemInfoSync()
    this.statusBarHeight = sysInfo.statusBarHeight

    if (options.id) {
      this.id = options.id
      this.loadArticle()
    } else {
      this.error = true
      this.errorMessage = '参数错误'
      this.loading = false
    }
  },
  onPageScroll(e) {
    // 滚动时改变导航栏透明度
    const scrollTop = e.scrollTop
    if (scrollTop > 100) {
      this.navOpacity = Math.min(1, (scrollTop - 100) / 100)
    } else {
      this.navOpacity = 0
    }
  },
  methods: {
    async loadArticle() {
      this.loading = true
      this.error = false
      try {
        const [detail, related] = await Promise.all([
          getArticleDetail(this.id),
          getRelatedArticles(this.id)
        ])
        
        this.article = detail
        this.relatedArticles = related
      } catch (err) {
        this.error = true
        this.errorMessage = err.message || '加载失败'
      } finally {
        this.loading = false
      }
    },
    navigateToArticle(id) {
      uni.navigateTo({
        url: `/pages/article/detail?id=${id}`
      })
    },
    goBack() {
      uni.navigateBack()
    },
    handleLike() {
      this.isLiked = !this.isLiked
      uni.showToast({
        title: this.isLiked ? '已点赞' : '取消点赞',
        icon: 'none'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;
@use '@/styles/_mixins.scss' as *;

.container {
  min-height: 100vh;
  background: $background-color;
  padding-bottom: calc(120rpx + env(safe-area-inset-bottom));
}

/* 导航栏 */
.custom-nav {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0,0,0,0.05);
  
  .nav-content {
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    
    .nav-title {
      font-size: 32rpx;
      font-weight: bold;
      color: $text-primary;
    }
  }
}

.back-btn {
  position: fixed;
  left: 30rpx;
  z-index: 101;
  width: 64rpx;
  height: 64rpx;
  background: rgba(0,0,0,0.5);
  backdrop-filter: blur(4px);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  
  .back-icon {
    color: #fff;
    font-size: 36rpx;
    font-weight: bold;
  }
}

/* 顶部大图 */
.hero-image-wrapper {
  position: relative;
  width: 100%;
  height: 500rpx;
  
  .hero-image {
    width: 100%;
    height: 100%;
  }
  
  .hero-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100rpx;
    background: linear-gradient(to bottom, transparent, $card-background);
  }
}

/* 主体内容 */
.main-body {
  position: relative;
  margin-top: -40rpx;
  background: $card-background;
  border-radius: 40rpx 40rpx 0 0;
  padding: $spacing-lg;
  min-height: 500rpx;
}

.header-section {
  margin-bottom: $spacing-lg;
  
  .title {
    font-size: 40rpx;
    font-weight: bold;
    color: $text-primary;
    line-height: 1.4;
    margin-bottom: $spacing-lg;
  }
  
  .author-info {
    display: flex;
    align-items: center;
    
    .avatar {
      width: 80rpx;
      height: 80rpx;
      border-radius: 50%;
      margin-right: $spacing-md;
      background: $background-color;
    }
    
    .info-text {
      flex: 1;
      
      .author-name {
        font-size: 28rpx;
        font-weight: bold;
        color: $text-primary;
        margin-bottom: 4rpx;
        display: block;
      }
      
      .meta-row {
        font-size: 24rpx;
        color: $text-secondary;
        
        .date {
          margin-right: $spacing-md;
        }
      }
    }
    
    .follow-btn {
      font-size: 24rpx;
      color: $primary-green;
      background: rgba($primary-green, 0.1);
      border-radius: 30rpx;
      padding: 0 30rpx;
      height: 56rpx;
      line-height: 56rpx;
      border: none;
      
      &::after { border: none; }
    }
  }
}

.divider {
  height: 1px;
  background: $divider-color;
  margin: $spacing-lg 0;
  opacity: 0.5;
}

.rich-content {
  font-size: 30rpx;
  color: #333;
  line-height: 1.8;
  margin-bottom: $spacing-xl;
  
  :deep(img) {
    max-width: 100%;
    border-radius: $radius-md;
    margin: $spacing-md 0;
    box-shadow: $shadow-sm;
  }
  
  :deep(p) {
    margin-bottom: $spacing-md;
    text-align: justify;
  }
  
  :deep(h3) {
    font-size: 34rpx;
    font-weight: bold;
    margin: 40rpx 0 20rpx;
    color: $primary-green;
    position: relative;
    padding-left: 20rpx;
    
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 8rpx;
      height: 28rpx;
      background: $primary-green;
      border-radius: 4rpx;
    }
  }
}

.tags-section {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-sm;
  margin-bottom: $spacing-xl;

  .tag {
    font-size: 24rpx;
    color: $text-secondary;
    background: $background-color;
    padding: 8rpx 20rpx;
    border-radius: 30rpx;
  }
}

.related-section {
  .section-header {
    margin-bottom: $spacing-md;
    
    .section-title {
      font-size: 32rpx;
      font-weight: bold;
      color: $text-primary;
    }
  }

  .related-item {
    display: flex;
    gap: $spacing-md;
    margin-bottom: $spacing-md;
    padding: $spacing-md;
    background: $background-color;
    border-radius: $radius-md;
    
    .related-image {
      width: 180rpx;
      height: 135rpx;
      border-radius: $radius-sm;
      flex-shrink: 0;
    }
    
    .related-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      
      .related-title {
        font-size: 28rpx;
        color: $text-primary;
        font-weight: 500;
        line-height: 1.4;
        @include text-ellipsis(2);
      }
      
      .related-meta {
        display: flex;
        justify-content: space-between;
        font-size: 22rpx;
        color: $text-secondary;
      }
    }
  }
}

/* 底部互动栏 */
.interaction-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background: #fff;
  padding: 16rpx 30rpx;
  padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
  display: flex;
  align-items: center;
  box-shadow: 0 -2rpx 10rpx rgba(0,0,0,0.05);
  z-index: 99;
  
  .input-box {
    flex: 1;
    height: 72rpx;
    background: $background-color;
    border-radius: 36rpx;
    display: flex;
    align-items: center;
    padding: 0 30rpx;
    margin-right: 30rpx;
    
    .placeholder {
      font-size: 26rpx;
      color: $text-secondary;
    }
  }
  
  .actions {
    display: flex;
    gap: 40rpx;
    
    .action-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      
      .icon {
        font-size: 40rpx;
      }
      
      .count {
        position: absolute;
        top: -6rpx;
        right: -10rpx;
        font-size: 20rpx;
        color: $text-secondary;
        background: #fff;
        padding: 0 4rpx;
      }
    }
  }
}
</style>
