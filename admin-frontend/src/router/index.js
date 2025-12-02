/**
 * 路由配置
 */

import { createRouter, createWebHistory } from 'vue-router'
import { useAdminStore } from '@/store/modules/admin'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    component: () => import('@/layout/index.vue'),
    redirect: '/dashboard',
    meta: { requiresAuth: true },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '仪表盘', requiresAuth: true }
      },
      {
        path: 'user-management',
        name: 'UserManagement',
        component: () => import('@/views/user-management/index.vue'),
        meta: { title: '用户管理', requiresAuth: true }
      },
      {
        path: 'point-management',
        name: 'PointManagement',
        component: () => import('@/views/point-management/index.vue'),
        meta: { title: '孳生地管理', requiresAuth: true }
      },
      {
        path: 'points-config',
        name: 'PointsConfig',
        component: () => import('@/views/points-config/index.vue'),
        meta: { title: '积分配置', requiresAuth: true }
      },
      {
        path: 'article-management',
        name: 'ArticleManagement',
        component: () => import('@/views/article-management/index.vue'),
        meta: { title: '文章管理', requiresAuth: true }
      },
      {
        path: '/article-management/create',
        name: 'ArticleCreate',
        component: () => import('@/views/article-management/editor.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/article-management/edit/:id',
        name: 'ArticleEdit',
        component: () => import('@/views/article-management/editor.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/event-management',
        name: 'EventManagement',
        component: () => import('@/views/event-management/index.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/event-management/create',
        name: 'EventCreate',
        component: () => import('@/views/event-management/editor.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/event-management/edit/:id',
        name: 'EventEdit',
        component: () => import('@/views/event-management/editor.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/volunteer-management',
        name: 'VolunteerManagement',
        component: () => import('@/views/volunteer-management/index.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/volunteer-management/create',
        name: 'VolunteerCreate',
        component: () => import('@/views/volunteer-management/editor.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/volunteer-management/edit/:id',
        name: 'VolunteerEdit',
        component: () => import('@/views/volunteer-management/editor.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/product-management',
        name: 'ProductManagement',
        component: () => import('@/views/product-management/index.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/product-management/create',
        name: 'ProductCreate',
        component: () => import('@/views/product-management/editor.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/product-management/edit/:id',
        name: 'ProductEdit',
        component: () => import('@/views/product-management/editor.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/achievement-management',
        name: 'AchievementManagement',
        component: () => import('@/views/achievement-management/index.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/faq-management',
        name: 'FaqManagement',
        component: () => import('@/views/faq-management/index.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/tool-management',
        name: 'ToolManagement',
        component: () => import('@/views/tool-management/index.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/sop-management',
        name: 'SopManagement',
        component: () => import('@/views/sop-management/index.vue'),
        meta: { requiresAuth: true }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const adminStore = useAdminStore()

  if (to.meta.requiresAuth && !adminStore.isLoggedIn) {
    next('/login')
  } else if (to.path === '/login' && adminStore.isLoggedIn) {
    next('/')
  } else {
    next()
  }
})

export default router
