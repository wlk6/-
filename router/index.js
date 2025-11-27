import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FeedbackView from '@/views/FeedbackView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import(/* webpackChunkName: "login" */ '../views/LoginView.vue')
  },
  {
    path: '/register',
    name: 'register',
    component: () => import(/* webpackChunkName: "register" */ '../views/RegisterView.vue')
  },
  {
    path: '/resume',
    name: 'resume',
    component: () => import(/* webpackChunkName: "resume" */ '../views/ResumeView.vue')
  },
  {
    path: '/interview',
    name: 'InterviewDetail',
    component: () => import('@/views/InterviewDetailView.vue')
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('@/views/ProfileView.vue')
  },
  {
    path: '/personalized-questions',
    name: 'PersonalizedQuestions',
    component: () => import('@/views/PersonalizedQuestionsView.vue')
  },
  {
    path: '/report',
    name: 'ReportView',
    component: () => import('@/views/ReportView.vue')
  },
  {
    path: '/grow',
    name: 'GrowTrack',
    component: () => import('@/views/GrowTrack.vue')
  },
  {
    path: '/report-compare',
    name: 'ReportCompare',
    component: () => import('@/views/ReportCompareView.vue')
  },
  {
    path: '/tips',
    name: 'TipsView',
    component: () => import('@/views/TipsView.vue')
  },
  {
    path: '/feedback',
    name: 'Feedback',
    component: FeedbackView
  },
  {
    path: '/ai-assistant',
    name: 'AiAssistant',
    component: () => import('@/views/AiAssistantView.vue')
  },
  {
    path: '/improve',
    name: 'ImprovePlan',
    component: () => import('@/views/ImprovePlan.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  
  // 定义白名单：无需登录即可访问的页面
  const whiteList = ['/login', '/register']
  
  // 如果访问白名单页面或已登录，直接放行
  if (whiteList.includes(to.path) || token) {
    next()
  } else {
    // 未登录且访问需要权限的页面，重定向到登录页
    next('/login')
  }
})

export default router