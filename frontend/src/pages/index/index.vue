<template>
  <view class="home-page">
    <!-- 1. Hero Section with Swiper -->
    <view class="hero-section">
      <swiper 
        class="hero-swiper" 
        circular 
        autoplay 
        interval="4000" 
        duration="500"
        @change="onSwiperChange"
      >
        <swiper-item v-for="(item, index) in bannerList" :key="index">
          <image class="hero-bg" :src="item.image" mode="aspectFill"></image>
        </swiper-item>
      </swiper>
      
      <!-- Gradient Overlay for transition effect -->
      <view class="hero-overlay"></view>
      <!-- Gradient Blur for smooth transition -->
      <view class="hero-gradient-blur"></view>
      
      <view class="hero-content">
        <view class="zoo-logo">
          <text class="logo-text-en">MOSQUITO DEFENSE</text>
          <text class="logo-text-cn">社区伊蚊清剿队</text>
        </view>
        <view class="image-counter">
          <text>{{ currentSwiperIndex + 1 }}/{{ bannerList.length }}</text>
        </view>
      </view>
    </view>

    <!-- 2. Floating Card Section -->
    <view class="floating-card-container">
      <view class="floating-card">
        <view class="card-header">
          <text class="header-title">全天候守护 24小时响应</text>
          <view class="header-tags">
            <text class="tag">安全</text>
            <text class="tag">高效</text>
          </view>
        </view>
        
        <view class="main-actions">
          <!-- Action 1: 家庭防线 -->
          <view class="action-box left-action" @click="navigateTo('/pages/household/index')">
            <view class="action-content">
              <text class="action-title">家庭防线</text>
              <text class="action-desc"># 清理积水 · 居家防蚊 #</text>
              <view class="action-decoration">
                <text class="decoration-icon">🏠</text>
              </view>
            </view>
          </view>
          
          <!-- Action 2: 社区巡逻队 -->
          <view class="action-box right-action" @click="navigateTo('/pages/patrol/index')">
             <view class="action-content">
              <text class="action-title">社区巡逻队</text>
              <text class="action-desc"># 巡查死角 · 上报隐患 #</text>
              <view class="action-decoration">
                 <text class="decoration-icon">🚶</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 3. Icon Grid Section -->
    <view class="icon-nav-section">
      <view 
        class="nav-item" 
        v-for="(item, index) in navIcons" 
        :key="index"
        @click="handleNavClick(item)"
      >
        <view class="nav-icon-wrapper" :style="{ background: item.color }">
           <text class="nav-icon-text">{{ item.icon }}</text>
        </view>
        <text class="nav-label">{{ item.label }}</text>
      </view>
    </view>

    <!-- 4. Waterfall Content Section -->
    <view class="waterfall-section">
      <view class="section-header">
        <text class="section-title">社区动态</text>
      </view>
      
      <view class="waterfall-grid">
        <!-- Left Column -->
        <view class="waterfall-column">
          <view class="content-card" v-for="(item, index) in leftColumnData" :key="index" @click="handleContentClick(item)">
            <image class="card-image" :src="item.image" mode="widthFix"></image>
            <view class="card-info">
              <text class="card-title">{{ item.title }}</text>
              <view class="card-tags" v-if="item.tags">
                <text class="card-tag" v-for="(tag, tIndex) in item.tags" :key="tIndex">{{ tag }}</text>
              </view>
            </view>
          </view>
        </view>
        
        <!-- Right Column -->
        <view class="waterfall-column">
           <view class="content-card" v-for="(item, index) in rightColumnData" :key="index" @click="handleContentClick(item)">
            <image class="card-image" :src="item.image" mode="widthFix"></image>
            <view class="card-info">
              <text class="card-title">{{ item.title }}</text>
               <view class="card-tags" v-if="item.tags">
                <text class="card-tag" v-for="(tag, tIndex) in item.tags" :key="tIndex">{{ tag }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
    
    <view class="tabbar-spacing"></view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      currentSwiperIndex: 0,
      bannerList: [
        { image: 'https://picsum.photos/750/500?random=10' },
        { image: 'https://picsum.photos/750/500?random=11' },
        { image: 'https://picsum.photos/750/500?random=12' }
      ],
      navIcons: [
        { label: '种子商城', icon: '🌱', color: '#E8F5E9', path: '/pages/shop/index' },
        { label: '志愿者', icon: '🙋', color: '#FFF3E0', path: '/pages/volunteer/index' },
        { label: '活动报名', icon: '🚩', color: '#E3F2FD', path: '/pages/event/index' },
        { label: '伊蚊科普', icon: '📖', color: '#F3E5F5', path: '/pages/encyclopedia/index' }
      ],
      waterfallData: [
        { 
          id: 1,
          title: '除了看动物，国庆来红山还能做什么？', 
          image: 'https://picsum.photos/300/400?random=1',
          tags: ['热门', '活动']
        },
        { 
          id: 2,
          title: '致敬珍·古道尔博士：与自然共生', 
          image: 'https://picsum.photos/300/350?random=2',
          tags: ['人物']
        },
        { 
          id: 3,
          title: '社区防蚊大作战启动仪式圆满举行', 
          image: 'https://picsum.photos/300/300?random=3',
          tags: ['新闻']
        },
        { 
          id: 4,
          title: '如何正确使用驱蚊液？专家来支招', 
          image: 'https://picsum.photos/300/450?random=4',
          tags: ['科普']
        }
      ]
    };
  },
  computed: {
    leftColumnData() {
      return this.waterfallData.filter((_, index) => index % 2 === 0);
    },
    rightColumnData() {
      return this.waterfallData.filter((_, index) => index % 2 !== 0);
    }
  },
  methods: {
    onSwiperChange(e) {
      this.currentSwiperIndex = e.detail.current;
    },
    navigateTo(url) {
      uni.navigateTo({ url });
    },
    handleNavClick(item) {
      if (item.path) {
        if (item.path.includes('/pages/profile/index')) {
          uni.switchTab({ url: item.path });
        } else {
          uni.navigateTo({ url: item.path });
        }
      } else {
        uni.showToast({ title: '功能开发中', icon: 'none' });
      }
    },
    handleContentClick(item) {
      if (item.id) {
        uni.navigateTo({
          url: `/pages/article/detail?id=${item.id}`
        });
      } else {
        console.log('Clicked content:', item.title);
      }
    }
  }
};
</script>

<style lang="scss" scoped>
@use '@/styles/_variables.scss' as *;

.home-page {
  min-height: 100vh;
  background-color: #F8F9FA;
  padding-bottom: env(safe-area-inset-bottom);
}

/* Hero Section */
.hero-section {
  position: relative;
  height: 520rpx;
  width: 100%;
  overflow: hidden;
  
  .hero-swiper {
    width: 100%;
    height: 100%;
  }
  
  .hero-bg {
    width: 100%;
    height: 100%;
  }
  
  .hero-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    /* Gradient transition from transparent to dark at bottom */
    background: linear-gradient(to bottom, rgba(0,0,0,0) 60%, rgba(0,0,0,0.4) 100%);
    pointer-events: none;
    z-index: 1;
  }

  .hero-gradient-blur {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 300rpx; /* Increased height to be visible above the card */
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    /* Mask to fade in the blur from top to bottom */
    mask-image: linear-gradient(to bottom, transparent, black 70%);
    -webkit-mask-image: linear-gradient(to bottom, transparent, black 70%);
    /* Optional: Add a subtle white gradient to enhance the 'misty' look */
    background: linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0.1));
    pointer-events: none;
    z-index: 1;
  }
  
  .hero-content {
    position: absolute;
    top: 100rpx;
    left: 30rpx;
    right: 30rpx;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    pointer-events: none; /* Allow clicks to pass through to swiper if needed, though header is usually non-interactive */
    
    .zoo-logo {
      display: flex;
      flex-direction: column;
      
      .logo-text-en {
        color: rgba(255,255,255,0.9);
        font-size: 24rpx;
        font-weight: bold;
        letter-spacing: 2rpx;
      }
      
      .logo-text-cn {
        color: #fff;
        font-size: 40rpx;
        font-weight: bold;
        text-shadow: 0 2rpx 4rpx rgba(0,0,0,0.3);
      }
    }
    
    .image-counter {
      background: rgba(0,0,0,0.4);
      padding: 4rpx 16rpx;
      border-radius: 20rpx;
      
      text {
        color: #fff;
        font-size: 24rpx;
      }
    }
  }
}

/* Floating Card */
.floating-card-container {
  padding: 0 24rpx;
  margin-top: -100rpx;
  position: relative;
  z-index: 10;
}

.floating-card {
  background: rgba(46, 66, 50, 0.95);
  backdrop-filter: blur(4px);
  border-radius: 24rpx;
  padding: 30rpx;
  box-shadow: 0 10rpx 30rpx rgba(0,0,0,0.1);
  color: #fff;
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30rpx;
    
    .header-title {
      font-size: 32rpx;
      font-weight: bold;
      color: #fff;
    }
    
    .header-tags {
      display: flex;
      gap: 16rpx;
      
      .tag {
        font-size: 24rpx;
        color: #FFD54F;
      }
    }
  }
  
  .main-actions {
    display: flex;
    gap: 20rpx;
    
    .action-box {
      flex: 1;
      height: 180rpx;
      border-radius: 16rpx;
      padding: 24rpx;
      position: relative;
      overflow: hidden;
      
      &.left-action {
        background: #F1F8E9;
        .action-title { color: #33691E; }
        .action-desc { color: #558B2F; }
      }
      
      &.right-action {
        background: #F9FBE7;
        .action-title { color: #33691E; }
        .action-desc { color: #558B2F; }
      }
      
      .action-content {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        height: 100%;
      }
      
      .action-title {
        font-size: 32rpx;
        font-weight: bold;
        margin-bottom: 8rpx;
      }
      
      .action-desc {
        font-size: 22rpx;
        opacity: 0.8;
      }
      
      .action-decoration {
        position: absolute;
        bottom: -10rpx;
        right: -10rpx;
        opacity: 0.2;
        
        .decoration-icon {
          font-size: 100rpx;
        }
      }
    }
  }
}

/* Icon Nav */
.icon-nav-section {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24rpx;
  padding: 40rpx 40rpx;
  
  .nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16rpx;
    
    .nav-icon-wrapper {
      width: 100rpx;
      height: 100rpx;
      border-radius: 20rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.08);
      transition: all 0.3s ease;
      
      .nav-icon-text {
        font-size: 48rpx;
      }
    }
    
    .nav-label {
      font-size: 26rpx;
      color: #333;
      font-weight: 500;
    }
    
    &:active .nav-icon-wrapper {
      transform: scale(0.95);
      box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.1);
    }
  }
}

/* Waterfall Section */
.waterfall-section {
  padding: 0 24rpx 40rpx;
  
  .section-header {
    margin-bottom: 24rpx;
    display: flex;
    align-items: center;
    
    .section-title {
      font-size: 34rpx;
      font-weight: bold;
      color: #333;
      position: relative;
      padding-left: 20rpx;
      
      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 8rpx;
        height: 32rpx;
        background: #7CB342;
        border-radius: 4rpx;
      }
    }
  }
  
  .waterfall-grid {
    display: flex;
    gap: 20rpx;
    align-items: flex-start;
    
    .waterfall-column {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 20rpx;
    }
  }
  
  .content-card {
    background: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    box-shadow: 0 4rpx 16rpx rgba(0,0,0,0.05);
    
    .card-image {
      width: 100%;
      display: block;
    }
    
    .card-info {
      padding: 20rpx;
      
      .card-title {
        font-size: 28rpx;
        color: #333;
        line-height: 1.4;
        margin-bottom: 12rpx;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
      }
      
      .card-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 10rpx;
        
        .card-tag {
          font-size: 20rpx;
          color: #7CB342;
          background: #F1F8E9;
          padding: 4rpx 12rpx;
          border-radius: 8rpx;
        }
      }
    }
  }
}

.tabbar-spacing {
  height: 100rpx;
}
</style>
