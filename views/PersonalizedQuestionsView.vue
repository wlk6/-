<template>
  <div class="question-bank-container"> 
    
    <!-- Parallax 动效图片层 -->
    <div id="parallax" class="parallax-bg">
      <!-- <img src="@/assets/images/parallax-layer/banner-layer-1.png" class="layer banner1" data-depth="0.35" alt="banner1" /> -->
    
      <img src="@/assets/images/parallax-layer/services_area-bg.png" class="layer services-bg" data-depth="0.18" alt="services-bg" />
    </div>
    <!-- 返回主页按钮 -->
    <button class="back-home-btn" @click="goHome" title="返回主页">
      <i class="fas fa-home"></i> 返回主页
    </button>
    <!-- 抽象背景装饰 -->
    <div class="abstract-background">
      <div class="gradient-blob blob-1"></div>
      <div class="gradient-blob blob-2"></div>
      <div class="gradient-blob blob-3"></div>
    </div>

    <div class="main-content-wrapper">
      <h1 class="page-title">
        <i class="fas fa-brain"></i>
        个性化题库
      </h1>

      <!-- 筛选区域 -->
      <QuestionFilter
        :modelValue="filters"
        @update:modelValue="val => { filters = val }"
        @apply-filters="fetchQuestions"
        :roles="roleOptions"
        :difficulties="difficultyOptions"
      />

      <!-- 题目列表或状态显示 -->
      <div v-if="isLoading" class="state-card loading-state">
        <div class="loading-spinner"></div>
        <p>{{ loadingText }}</p>
      </div>
      <div v-else-if="questions.length === 0" class="state-card empty-state">
        <div class="empty-icon">🤔</div>
        <h4>暂无题目</h4>
        <p>请尝试调整筛选条件或稍后再试。</p>
      </div>
      <div v-else class="question-list">
        <QuestionCard
          v-for="question in questions"
          :key="question.question_id"
          :question="question"
          @submit-answer="handleAnswerSubmission"
        />
      </div>

      <!-- 分页器 -->
      <div v-if="questions.length > 0 && totalPages > 1" class="pagination-controls">
        <button
          @click="goToPage(currentPage - 1)"
          :disabled="!pagination.previous"
          class="pagination-btn"
        >
          <i class="fas fa-arrow-left"></i>
          上一页
        </button>
        <span class="page-info">
          第 {{ currentPage }} 页 / 共 {{ totalPages }} 页
        </span>
        <button
          @click="goToPage(currentPage + 1)"
          :disabled="!pagination.next"
          class="pagination-btn"
        >
          下一页
          <i class="fas fa-arrow-right"></i>
        </button>
      </div>
    </div>

    <!-- 消息提示 -->
    <transition name="notification-slide">
      <div v-if="notification.show" class="app-notification" :class="notification.type">
        <i :class="notification.icon"></i>
        <span>{{ notification.message }}</span>
        <button @click="hideNotification" class="notification-close">
          <i class="fas fa-times"></i>
        </button>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue';
import QuestionFilter from '../components/QuestionFilter.vue';
import QuestionCard from '../components/QuestionCard.vue';
import api from '../assets/api'; // 确保路径正确
import { useRouter } from 'vue-router';
const router = useRouter();
const goHome = () => {
  router.push('/');
};

// 响应式数据
const questions = ref([]);
const filters = ref({
  role: '',
  keyword: '',
  difficulty: '',
});
const pagination = reactive({
  count: 0,
  next: null,
  previous: null,
});
const currentPage = ref(1);
const isLoading = ref(false);
const loadingText = ref('正在加载题目，请稍候...');
const notification = reactive({
  show: false,
  type: 'success', // 'success', 'error', 'info'
  message: '',
  icon: 'fas fa-check-circle',
});

// 计算属性
const totalPages = computed(() => {
  // 假设每页显示10个题目，根据后端返回的count计算总页数
  // 如果后端API支持自定义每页数量，这里需要调整
  return Math.ceil(pagination.count / 10);
});

// setup中新增选项映射
const roleOptions = [
  { value: 'python', label: 'Python工程师' },
  { value: 'java', label: 'Java工程师' },
  { value: 'frontend', label: '前端' },
  { value: 'devops', label: '运维' },
  { value: 'test', label: '测试' },
  { value: 'product', label: '产品' },
];
const difficultyOptions = [
  { value: 'low', label: '低' },
  { value: 'medium', label: '中' },
  { value: 'high', label: '高' },
];
// 移除 typeOptions

// 方法
const fetchQuestions = async () => {
  isLoading.value = true;
  loadingText.value = '正在加载题目，请稍候...';
  try {
    const params = {
      page: currentPage.value.toString(),
      role: filters.value.role || '',
      keyword: filters.value.keyword || '',
      difficulty: filters.value.difficulty || '',
      // 移除 type 和 type_choices
    };

    console.log('发送请求参数:', params); // 调试日志
    const response = await api.prob.getQuestionList(params);
    console.log('API响应:', response); // 调试日志

    questions.value = response.results?.recommended_questions || [];
    pagination.count = response.count;
    pagination.next = response.next;
    pagination.previous = response.previous;
    showNotification('题目加载成功！', 'success');
  } catch (error) {
    console.error('获取题目失败:', error);
    questions.value = [];
    showNotification(error.message || '获取题目失败，请稍后重试。', 'error');
  } finally {
    isLoading.value = false;
  }
};

const goToPage = (page) => {
  if (page > 0 && page <= totalPages.value) {
    currentPage.value = page;
    fetchQuestions();
  }
};

const handleAnswerSubmission = async ({ question_id, answer, onFeedback }) => {
  try {
    const result = await api.prob.postAnswer({ question_id, answer });
    if (onFeedback) onFeedback(result.data);
    showNotification('答案提交成功', 'success');
  } catch (error) {
    if (onFeedback) onFeedback(`提交失败: ${error.message}`);
    showNotification('答案提交失败', 'error');
  }
};

const showNotification = (message, type = 'success') => {
  notification.message = message;
  notification.type = type;
  notification.icon =
    type === 'success'
      ? 'fas fa-check-circle'
      : type === 'error'
      ? 'fas fa-exclamation-circle'
      : 'fas fa-info-circle';
  notification.show = true;
  setTimeout(() => {
    notification.show = false;
  }, 3500); // 延长显示时间
};

const hideNotification = () => {
  notification.show = false;
};

// 生命周期钩子
onMounted(() => {
  // 页面加载时type默认填充第一个
  // 移除类型下拉框相关逻辑
  fetchQuestions();
  if (window.Parallax) {
    const parallaxElement = document.getElementById('parallax');
    if (parallaxElement) {
      new window.Parallax(parallaxElement);
    }
  }
});
</script>

<style scoped>
/* 引入FontAwesome图标库 */
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css');

.question-bank-container {
  min-height: 100vh;
  position: relative;
  overflow: hidden; /* 防止背景溢出 */
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #f8faff; /* 整体柔和背景 */
  padding-top: 60px; /* 留出顶部空间 */
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

/* 抽象背景装饰 */
.abstract-background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.gradient-blob {
  position: absolute;
  border-radius: 50%;
  opacity: 0.6;
  filter: blur(80px); /* 柔和模糊效果 */
  animation: blob-float 18s infinite ease-in-out;
}

.blob-1 {
  width: 300px;
  height: 300px;
  background: linear-gradient(135deg, #a7bbfd, #c7d2fe);
  top: 10%;
  left: 5%;
  animation-delay: 0s;
}

.blob-2 {
  width: 400px;
  height: 400px;
  background: linear-gradient(135deg, #fecaca, #fecdd3);
  bottom: 15%;
  right: 10%;
  animation-delay: 3s;
}

.blob-3 {
  width: 250px;
  height: 250px;
  background: linear-gradient(135deg, #bfdbfe, #dbeafe);
  top: 40%;
  left: 30%;
  animation-delay: 6s;
}

@keyframes blob-float {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(20px, -30px) scale(1.05);
  }
  66% {
    transform: translate(-15px, 20px) scale(0.95);
  }
}

.main-content-wrapper {
  max-width: 1000px;
  width: 100%;
  margin: -2rem auto;
  padding: 32px 24px;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.page-title {
  font-size: 3rem;
  font-weight: 900;
  text-align: center;
  margin-bottom: 20px;
  background: linear-gradient(135deg, #6a82fb, #fc5c7d); /* 鲜明渐变 */
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  letter-spacing: -0.05em; /* 紧凑标题 */
}

.page-title i {
  font-size: 2.8rem;
  color: #6a82fb; /* 图标颜色与渐变起始色匹配 */
  -webkit-text-fill-color: initial; /* 确保图标不被透明填充 */
}

/* 状态卡片 (加载/空) */
.state-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 24px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08), 0 6px 16px rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(226, 232, 240, 0.5);
  backdrop-filter: blur(10px);
  text-align: center;
  min-height: 300px;
}

.loading-spinner {
  width: 60px;
  height: 60px;
  border: 6px solid #e0e7ff;
  border-top: 6px solid #6a82fb;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 24px;
}

.loading-state p, .empty-state p {
  color: #64748b;
  font-size: 1.1rem;
  margin-top: 10px;
}

.empty-icon {
  font-size: 80px;
  margin-bottom: 24px;
  opacity: 0.5;
}

.empty-state h4 {
  font-size: 1.8rem;
  font-weight: 700;
  color: #475569;
  margin: 0;
}

/* 题目列表样式 */
.question-list {
  display: grid;
  grid-template-columns: 1fr; /* 单列布局 */
  gap: 32px;
  margin-top: 0; /* 移除顶部外边距，由 main-content-wrapper 的 gap 控制 */
}

/* 分页器样式 */
.pagination-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;
  margin-top: 24px;
  padding: 20px 30px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(226, 232, 240, 0.5);
  backdrop-filter: blur(10px);
}

.pagination-btn {
  background: linear-gradient(135deg, #6a82fb, #8b5cf6); /* 渐变按钮 */
  color: white;
  border: none;
  padding: 14px 28px;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.05rem;
  box-shadow: 0 4px 15px rgba(106, 130, 251, 0.3);
}

.pagination-btn:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(106, 130, 251, 0.4);
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background: #cbd5e0;
  box-shadow: none;
  transform: none;
}

.page-info {
  font-size: 1.1rem;
  color: #475569;
  font-weight: 500;
}

/* 通知消息 (Toast 风格) */
.app-notification {
  position: fixed;
  top: 30px; /* 从顶部滑入 */
  right: 30px;
  background: white;
  border-radius: 16px;
  padding: 18px 28px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  gap: 15px;
  z-index: 1001;
  border: 1px solid #e2e8f0;
  max-width: 450px;
  backdrop-filter: blur(20px);
  transform: translateX(0); /* 初始位置 */
}

.app-notification.success {
  border-left: 5px solid #10b981;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.08), rgba(255, 255, 255, 0.98));
}

.app-notification.error {
  border-left: 5px solid #ef4444;
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.08), rgba(255, 255, 255, 0.98));
}

.app-notification.info {
  border-left: 5px solid #3b82f6;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.08), rgba(255, 255, 255, 0.98));
}

.app-notification i {
  font-size: 24px;
}

.app-notification.success i {
  color: #10b981;
}

.app-notification.error i {
  color: #ef4444;
}

.app-notification.info i {
  color: #3b82f6;
}

.app-notification span {
  color: #374151;
  font-weight: 600;
  flex-grow: 1;
}

.notification-close {
  margin-left: auto;
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 18px;
  color: #9ca3af;
  transition: all 0.2s ease;
  padding: 6px;
  border-radius: 6px;
}

.notification-close:hover {
  color: #374151;
  background: #f3f4f6;
}

/* 通知动画 */
.notification-slide-enter-active,
.notification-slide-leave-active {
  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55); /* 弹性动画 */
}

.notification-slide-enter-from,
.notification-slide-leave-to {
  opacity: 0;
  transform: translateX(120%);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .main-content-wrapper {
    padding: 20px 16px;
    gap: 24px;
  }
  .page-title {
    font-size: 2.5rem;
    margin-bottom: 20px;
    gap: 12px;
  }
  .page-title i {
    font-size: 2.2rem;
  }
  .pagination-controls {
    flex-direction: column;
    gap: 15px;
    padding: 15px 20px;
  }
  .pagination-btn {
    width: 100%;
    padding: 12px 20px;
  }
  .app-notification {
    left: 16px;
    right: 16px;
    top: 20px;
    padding: 15px 20px;
  }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.back-home-btn {
  position: fixed;
  top: 32px;
  right: 48px;
  z-index: 10001;
  background: linear-gradient(90deg, #e0e7ff 0%, #f8faff 100%);
  color: #6a82fb;
  border: none;
  border-radius: 18px;
  padding: 10px 24px;
  font-size: 1.08rem;
  font-weight: 700;
  box-shadow: 0 2px 12px rgba(106,130,251,0.10);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background 0.2s, color 0.2s, box-shadow 0.2s;
}
.back-home-btn:hover {
  background: linear-gradient(90deg, #6a82fb 0%, #a1c4fd 100%);
  color: #fff;
  box-shadow: 0 4px 16px rgba(106,130,251,0.18);
}

.parallax-bg {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 100vw;
  height: 500px;
  z-index: 0;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
}
.parallax-bg .layer {
  position: absolute;
  will-change: transform;
  user-select: none;
  pointer-events: none;
}
.parallax-bg .banner1 {
  right: 120px;
  bottom: 40px;
  width: 160px;
  height: 160px;
  opacity: 0.92;
}
.parallax-bg .logo {
  right: 120px;
  top: 40px;
  width: 160px;
  height: 160px;
  opacity: 0.92;
}
.parallax-bg .services-bg {
  left: 50%;
  top: 180px;
  width: 90vwvw;
  max-width: 90vw;
  transform: translateX(-50%);
  opacity: 0.18;
  z-index: 1;
}
</style>
