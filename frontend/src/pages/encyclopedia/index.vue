<template>
  <view class="container">
    <PageHeader title="伊蚊科普" subtitle="学习防蚊知识" illustration="📖" />
    
    <view class="content-area">
      <!-- 搜索栏 -->
      <view class="search-bar">
        <input 
          class="search-input" 
          placeholder="搜索科普文章"
          v-model="searchKeyword"
          @confirm="handleSearch"
        />
        <view class="search-icon">🔍</view>
      </view>

      <!-- 分类标签 -->
      <view class="category-tags">
        <view 
          v-for="cat in categories" 
          :key="cat.value"
          class="tag-item"
          :class="{ active: currentCategory === cat.value }"
          @click="selectCategory(cat.value)"
        >
          <text>{{ cat.label }}</text>
        </view>
      </view>

      <!-- 文章列表 -->
      <Loading v-if="loading" />
      <EmptyState v-else-if="!loading && articles.length === 0" 
        icon="📖" 
        message="暂无科普文章" 
      />
      <view v-else class="article-list">
        <view 
          v-for="article in articles" 
          :key="article.id"
          class="article-card"
          @click="navigateToDetail(article.id)"
        >
          <image class="article-image" :src="article.image" mode="aspectFill" />
          <view class="article-info">
            <text class="article-title">{{ article.title }}</text>
            <view class="article-meta">
              <text class="author">{{ article.author }}</text>
              <text class="dot">·</text>
              <text class="read-count">{{ article.readCount }} 阅读</text>
            </view>
            <view class="article-tags" v-if="article.tags">
              <text 
                v-for="tag in article.tags" 
                :key="tag"
                class="tag"
              >#{{ tag }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { PageHeader, Loading, EmptyState } from '@/components/UI'
import { getArticles } from '@/api/article'

export default {
  components: {
    PageHeader,
    Loading,
    EmptyState
  },
  data() {
    return {
      loading: true,
      searchKeyword: '',
      currentCategory: 'all',
      categories: [
        { label: '全部', value: 'all' },
        { label: '伊蚊介绍', value: 'intro' },
        { label: '防治方法', value: 'prevention' },
        { label: '疾病预防', value: 'disease' }
      ],
      articles: []
    }
  },
  onLoad() {
    this.loadArticles()
  },
  methods: {
    async loadArticles() {
      this.loading = true
      try {
        const res = await getArticles({
          category: 'encyclopedia',
          status: 'published',
          keyword: this.searchKeyword,
          page: 1,
          pageSize: 20
        })
        
        if (res) {
          this.articles = res.content || []
        }
      } catch (error) {
        console.error('加载失败:', error)
        uni.showToast({ title: '加载失败', icon: 'none' })
      } finally {
        this.loading = false
      }
    },
    selectCategory(category) {
      this.currentCategory = category
      this.loadArticles()
    },
    handleSearch() {
      this.loadArticles()
    },
    navigateToDetail(id) {
      uni.navigateTo({ url: `/pages/article/detail?id=${id}` })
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

.search-bar {
  position: relative;
  margin-bottom: $spacing-lg;

  .search-input {
    width: 100%;
    background: $card-background;
    border-radius: $radius-round;
    padding: $spacing-md $spacing-xl $spacing-md $spacing-md;
    padding-right: 80rpx;
    font-size: $font-size-body;
  }

  .search-icon {
    position: absolute;
    right: $spacing-md;
    top: 50%;
    transform: translateY(-50%);
    font-size: 32rpx;
  }
}

.category-tags {
  display: flex;
  gap: $spacing-sm;
  margin-bottom: $spacing-lg;
  overflow-x: auto;

  .tag-item {
    flex-shrink: 0;
    padding: 12rpx 24rpx;
    background: $card-background;
    border-radius: $radius-round;
    font-size: $font-size-body;
    color: $text-secondary;

    &.active {
      background: $primary-green;
      color: #fff;
    }
  }
}

.article-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.article-card {
  background: $card-background;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-sm;
  display: flex;
  gap: $spacing-md;
  padding: $spacing-md;

  .article-image {
    width: 200rpx;
    height: 150rpx;
    border-radius: $radius-md;
    background: $background-color;
    flex-shrink: 0;
  }

  .article-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    .article-title {
      font-size: $font-size-h3;
      font-weight: 500;
      color: $text-primary;
      @include text-ellipsis(2);
      margin-bottom: $spacing-sm;
    }

    .article-meta {
      display: flex;
      align-items: center;
      gap: $spacing-sm;
      font-size: $font-size-small;
      color: $text-secondary;
      margin-bottom: $spacing-sm;

      .dot {
        opacity: 0.5;
      }
    }

    .article-tags {
      display: flex;
      gap: $spacing-xs;
      flex-wrap: wrap;

      .tag {
        font-size: $font-size-mini;
        color: $primary-green;
        background: $background-green;
        padding: 4rpx 12rpx;
        border-radius: $radius-sm;
      }
    }
  }
}
</style>
