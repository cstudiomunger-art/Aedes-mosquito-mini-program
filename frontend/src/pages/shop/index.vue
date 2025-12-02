<template>
  <view class="container">
    <PageHeader title="种子商城" subtitle="用积分兑换种子" illustration="🌱" />
    
    <view class="content-area">
      <!-- 用户积分卡片 -->
      <view class="points-card">
        <view class="points-info">
          <text class="label">我的积分</text>
          <text class="points">{{ userPoints }}</text>
        </view>
        <view class="my-orders-btn" @click="navigateToMyOrders">
          <text>兑换记录</text>
          <text class="arrow">→</text>
        </view>
      </view>

      <!-- 分类筛选 -->
      <view class="category-filter">
        <view 
          v-for="cat in categories" 
          :key="cat.value"
          class="category-item"
          :class="{ active: currentCategory === cat.value }"
          @click="selectCategory(cat.value)"
        >
          <text>{{ cat.label }}</text>
        </view>
      </view>

      <!-- 商品列表 -->
      <Loading v-if="loading" />
      <EmptyState v-else-if="!loading && productList.length === 0" 
        icon="🌱" 
        message="暂无商品" 
      />
      <view v-else class="product-grid">
        <view 
          v-for="product in productList" 
          :key="product.id"
          class="product-card"
          @click="navigateToDetail(product.id)"
        >
          <image class="product-image" :src="product.image" mode="aspectFill" />
          <view class="product-info">
            <text class="product-name">{{ product.name }}</text>
            <view class="product-footer">
              <view class="points-cost">
                <text class="icon">💎</text>
                <text class="value">{{ product.pointsCost }}</text>
              </view>
              <text class="stock">库存 {{ product.stock }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { PageHeader, Loading, EmptyState } from '@/components/UI'
import { useUserStore } from '@/store/user'
import { getProducts, exchangeProduct } from '../../api/shop'

export default {
  components: {
    PageHeader,
    Loading,
    EmptyState
  },
  data() {
    return {
      loading: true,
      userPoints: 0,
      currentCategory: 'all',
      productList: [],
      categories: [
        { label: '全部', value: 'all' },
        { label: '花卉', value: 'flower' },
        { label: '蔬菜', value: 'vegetable' },
        { label: '果树', value: 'fruit' }
      ]
    }
  },
  onShow() {
    this.loadUserPoints()
    this.loadProducts()
  },
  methods: {
    loadUserPoints() {
      const userStore = useUserStore()
      this.userPoints = userStore.userInfo?.points || 0
    },
    async loadProducts() {
      this.loading = true
      try {
        const res = await getProducts({
          category: this.currentCategory === 'all' ? '' : this.currentCategory,
          status: 'available',
          page: 1,
          pageSize: 20
        })
        
        if (res) {
          this.productList = res.content || []
        }
      } catch (error) {
        console.error('加载商品失败:', error)
        uni.showToast({ title: '加载失败', icon: 'none' })
      } finally {
        this.loading = false
      }
    },
    selectCategory(category) {
      this.currentCategory = category
      this.loadProducts()
    },
    handleExchange(product) {
      const userStore = useUserStore()
      if (!userStore.isLoggedIn) {
        uni.navigateTo({ url: '/pages/login/index' })
        return
      }

      if (this.userPoints < product.pointsCost) {
        uni.showToast({ title: '积分不足', icon: 'none' })
        return
      }

      uni.showModal({
        title: '确认兑换',
        content: `确定消耗 ${product.pointsCost} 积分兑换 "${product.name}" 吗？`,
        success: async (res) => {
          if (res.confirm) {
            try {
              await exchangeProduct({
                userId: userStore.userId,
                productId: product.id,
                quantity: 1
              })
              
              uni.showToast({ title: '兑换成功', icon: 'success' })
              // 更新积分
              userStore.deductPoints(product.pointsCost)
              this.userPoints = userStore.userInfo.points
              // 刷新商品列表（库存可能变化）
              this.loadProducts()
            } catch (error) {
              uni.showToast({ title: '兑换失败', icon: 'none' })
            }
          }
        }
      })
    },
    navigateToDetail(id) {
      uni.navigateTo({ url: `/pages/shop/detail?id=${id}` })
    },
    navigateToMyOrders() {
      uni.navigateTo({ url: '/pages/shop/my-orders' })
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
  padding-bottom: env(safe-area-inset-bottom);
}

.content-area {
  padding: $spacing-md;
}

.points-card {
  background: linear-gradient(135deg, $primary-green 0%, #4CAF50 100%);
  border-radius: $radius-lg;
  padding: $padding-card;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $spacing-lg;
  box-shadow: $shadow-card;

  .points-info {
    .label {
      display: block;
      color: rgba(255, 255, 255, 0.9);
      font-size: $font-size-small;
      margin-bottom: 4rpx;
    }

    .points {
      display: block;
      color: #fff;
      font-size: 48rpx;
      font-weight: bold;
    }
  }

  .my-orders-btn {
    display: flex;
    align-items: center;
    gap: 4rpx;
    color: #fff;
    font-size: $font-size-body;

    .arrow {
      font-size: 24rpx;
    }
  }
}

.category-filter {
  display: flex;
  gap: $spacing-sm;
  margin-bottom: $spacing-lg;
  overflow-x: auto;

  .category-item {
    flex-shrink: 0;
    padding: 12rpx 24rpx;
    background: $card-background;
    border-radius: $radius-round;
    font-size: $font-size-body;
    color: $text-secondary;
    transition: all $transition-normal;

    &.active {
      background: $primary-green;
      color: #fff;
    }
  }
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $spacing-md;
}

.product-card {
  background: $card-background;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-sm;

  .product-image {
    width: 100%;
    height: 280rpx;
    background: $background-color;
  }

  .product-info {
    padding: $spacing-md;

    .product-name {
      display: block;
      font-size: $font-size-body;
      font-weight: 500;
      color: $text-primary;
      margin-bottom: $spacing-sm;
      @include text-ellipsis(2);
    }

    .product-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .points-cost {
        display: flex;
        align-items: center;
        gap: 4rpx;
        color: $primary-green;
        font-weight: bold;

        .icon {
          font-size: 24rpx;
        }

        .value {
          font-size: $font-size-h3;
        }
      }

      .stock {
        font-size: $font-size-small;
        color: $text-secondary;
      }
    }
  }
}
</style>
