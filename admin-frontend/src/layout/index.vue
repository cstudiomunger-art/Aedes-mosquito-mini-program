<template>
  <el-container class="layout-container">
    <!-- 侧边栏 -->
    <el-aside width="240px" class="sidebar">
      <div class="logo">
        <div class="logo-icon">🦟</div>
        <h2 class="logo-text">伊蚊清剿队</h2>
      </div>
      <el-menu
        :default-active="activeMenu"
        router
        class="sidebar-menu"
        background-color="#1F2937"
        text-color="#9CA3AF"
        active-text-color="#10B981"
        :collapse-transition="false"
      >
        <el-menu-item index="/dashboard">
          <el-icon><HomeFilled /></el-icon>
          <span>仪表盘</span>
        </el-menu-item>
        
        <div class="menu-category">核心管理</div>
        
        <el-menu-item index="/user-management">
          <el-icon><User /></el-icon>
          <span>用户管理</span>
        </el-menu-item>
        <el-menu-item index="/point-management">
          <el-icon><Location /></el-icon>
          <span>孳生地管理</span>
        </el-menu-item>
        <el-menu-item index="/event-management">
          <el-icon><Calendar /></el-icon>
          <span>活动管理</span>
        </el-menu-item>
        <el-menu-item index="/volunteer-management">
          <el-icon><User /></el-icon>
          <span>志愿者活动</span>
        </el-menu-item>
        <el-menu-item index="/product-management">
          <el-icon><ShoppingCart /></el-icon>
          <span>商品管理</span>
        </el-menu-item>
        <el-menu-item index="/tool-management">
          <el-icon><Tools /></el-icon>
          <span>工具投放点</span>
        </el-menu-item>
        <el-menu-item index="/sop-management">
          <el-icon><List /></el-icon>
          <span>SOP任务管理</span>
        </el-menu-item>
        
        <div class="menu-category">系统设置</div>
        
        <el-menu-item index="/points-config">
          <el-icon><Setting /></el-icon>
          <span>积分配置</span>
        </el-menu-item>
        <el-menu-item index="/article-management">
          <el-icon><Document /></el-icon>
          <span>文章管理</span>
        </el-menu-item>
        <el-menu-item index="/achievement-management">
          <el-icon><trophy /></el-icon>
          <span>成就管理</span>
        </el-menu-item>
        <el-menu-item index="/faq-management">
          <el-icon><QuestionFilled /></el-icon>
          <span>FAQ管理</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <!-- 主内容区 -->
    <el-container>
      <!-- 头部 -->
      <el-header class="header">
        <div class="header-left">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/dashboard' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item>{{ pageTitle }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        <div class="header-right">
          <div class="notification-badge">
            <el-icon><Bell /></el-icon>
            <span class="dot"></span>
          </div>
          <el-dropdown @command="handleCommand" trigger="click">
            <span class="user-info">
              <el-avatar :size="32" class="user-avatar">{{ adminStore.adminName.charAt(0) }}</el-avatar>
              <span class="user-name">{{ adminStore.adminName }}</span>
              <el-icon class="el-icon--right"><arrow-down /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu class="user-dropdown">
                <el-dropdown-item command="profile">个人中心</el-dropdown-item>
                <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>

      <!-- 内容区 -->
      <el-main class="main-content">
        <div class="page-container">
          <router-view v-slot="{ Component }">
            <transition name="fade-transform" mode="out-in">
              <component :is="Component" />
            </transition>
          </router-view>
        </div>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAdminStore } from '@/store/modules/admin'
import { HomeFilled, User, Location, Setting, Document, Calendar, ShoppingCart, Tools, List, Bell } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const adminStore = useAdminStore()

const activeMenu = computed(() => route.path)
const pageTitle = computed(() => route.meta.title || '后台管理')

const handleCommand = (command) => {
  if (command === 'logout') {
    adminStore.clearAdminInfo()
    router.push('/login')
  }
}
</script>

<style scoped>
.layout-container {
  height: 100vh;
}

.sidebar {
  background-color: #1F2937;
  overflow-y: auto;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
  z-index: 10;
}

.logo {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  background-color: #111827;
  border-bottom: 1px solid #374151;
}

.logo-icon {
  font-size: 24px;
  margin-right: 10px;
}

.logo-text {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 1px;
}

.sidebar-menu {
  border-right: none;
  padding-top: 10px;
}

.menu-category {
  padding: 16px 20px 8px;
  font-size: 12px;
  color: #6B7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 600;
}

:deep(.el-menu-item) {
  margin: 4px 12px;
  border-radius: 8px;
  height: 48px;
  line-height: 48px;
}

:deep(.el-menu-item.is-active) {
  background-color: rgba(16, 185, 129, 0.1) !important;
  font-weight: 600;
}

:deep(.el-menu-item:hover) {
  background-color: rgba(255, 255, 255, 0.05) !important;
}

.header {
  background-color: #ffffff;
  border-bottom: 1px solid #F3F4F6;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 64px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  z-index: 9;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 24px;
}

.notification-badge {
  position: relative;
  cursor: pointer;
  color: #6B7280;
  font-size: 20px;
}

.notification-badge .dot {
  position: absolute;
  top: -2px;
  right: -2px;
  width: 8px;
  height: 8px;
  background-color: #EF4444;
  border-radius: 50%;
  border: 2px solid #fff;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 20px;
  transition: background-color 0.2s;
}

.user-info:hover {
  background-color: #F3F4F6;
}

.user-avatar {
  background-color: #10B981;
  color: white;
  font-weight: bold;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: #374151;
}

.main-content {
  background-color: #F9FAFB;
  padding: 24px;
}

.page-container {
  max-width: 1600px;
  margin: 0 auto;
}

/* Transitions */
.fade-transform-enter-active,
.fade-transform-leave-active {
  transition: all 0.3s;
}

.fade-transform-enter-from {
  opacity: 0;
  transform: translateX(-20px);
}

.fade-transform-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
