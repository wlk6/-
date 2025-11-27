<template>
  <div class="feedback-page">
    <button class="back-home-btn" @click="goHome" title="返回主页">
      <i class="fa fa-home"></i> 回到主页
    </button>
    <h1 class="feedback-title">学生反馈</h1>
    <!-- 评论表单 -->
    <form class="feedback-form" @submit.prevent="submitFeedback">
      <div class="form-row">
        <input v-model="form.name" class="form-input" placeholder="姓名（必填）" maxlength="10" required />
        <input v-model="form.major" class="form-input" placeholder="专业（必填）" maxlength="20" required />
      </div>
      <textarea v-model="form.content" class="form-textarea" placeholder="请输入你的反馈（必填）" maxlength="200" required></textarea>
      <button class="form-btn" type="submit">
        <i class="fa fa-paper-plane"></i> 提交评论
      </button>
    </form>
    <div class="feedback-list">
      <div class="feedback-card" v-for="item in feedbacks" :key="item.id + item.name + item.content">
        <div class="feedback-header">
          <span class="feedback-avatar" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="32" r="32" fill="#f3f0fa"/>
              <ellipse cx="32" cy="44" rx="18" ry="10" fill="#e0e7ff"/>
              <circle cx="32" cy="28" r="12" fill="#b6a4e9"/>
              <ellipse cx="32" cy="26" rx="6" ry="7" fill="#fff"/>
              <ellipse cx="28" cy="26" rx="1.5" ry="2" fill="#764ba2"/>
              <ellipse cx="36" cy="26" rx="1.5" ry="2" fill="#764ba2"/>
              <path d="M28 32c1.5 2 6.5 2 8 0" stroke="#764ba2" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </span>
          <div class="feedback-info">
            <div class="feedback-name">{{ item.name }}</div>
            <div class="feedback-major">{{ item.major }}</div>
            <div class="feedback-status" :class="{ employed: item.status === '已就业', seeking: item.status === '求职中' }">{{ item.status || '已就业' }}</div>
          </div>
        </div>
        <div class="feedback-content">
          <i class="fa fa-quote-left quote-icon"></i>
          <span>{{ item.content }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

// 初始化反馈列表（从本地存储读取或使用默认数据）
const feedbacks = ref([])
const form = ref({ name: '', major: '', content: '' })

// 本地存储键名
const STORAGE_KEY = 'studentFeedbacks'

// 默认初始数据
const defaultFeedbacks = [
  {
    id: Date.now() - 100000, // 确保id唯一
    name: '张同学',
    major: '计算机科学与技术专业',
    status: '已就业',
    content: '通过AI面试系统的训练，我的面试技巧得到了显著提升。系统提供的反馈非常详细，帮助我发现了很多之前没有注意到的问题。最终成功拿到了心仪公司的offer！'
  },
  {
    id: Date.now() - 200000,
    name: '李同学',
    major: '软件工程专业',
    status: '求职中',
    content: 'AI面试官让我提前适应了真实面试氛围，答题时的压力和节奏都很真实。每次模拟后都能收到针对性的建议，非常有帮助！'
  },
  {
    id: Date.now() - 300000,
    name: '王同学',
    major: '人工智能专业',
    status: '已就业',
    content: '系统的多模态分析让我了解了自己的表达和肢体语言不足，改进后面试表现提升很大。推荐给所有准备找工作的同学！'
  },
  {
    id: Date.now() - 400000,
    name: '赵同学',
    major: '信息管理与信息系统',
    status: '已就业',
    content: 'AI面试系统的题库很丰富，涵盖了我面试时遇到的大部分问题。模拟多次后信心大增，顺利通过了校招终面。'
  }
]

// 从本地存储加载数据
const loadFromLocalStorage = () => {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) {
    try {
      feedbacks.value = JSON.parse(saved)
    } catch (e) {
      console.error('加载本地数据失败', e)
      feedbacks.value = [...defaultFeedbacks]
    }
  } else {
    // 首次加载时将默认数据存入本地存储
    feedbacks.value = [...defaultFeedbacks]
    saveToLocalStorage()
  }
}

// 保存数据到本地存储
const saveToLocalStorage = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(feedbacks.value))
}

// 组件挂载时加载数据
onMounted(() => {
  loadFromLocalStorage()
})

// 提交反馈
function submitFeedback() {
  if (!form.value.name.trim() || !form.value.major.trim() || !form.value.content.trim()) return
  
  // 创建新反馈（添加唯一id）
  const newFeedback = {
    id: Date.now(), // 用时间戳作为唯一标识
    name: form.value.name.trim(),
    major: form.value.major.trim(),
    content: form.value.content.trim(),
    status: '求职中'
  }
  
  // 添加到列表并保存
  feedbacks.value.unshift(newFeedback)
  saveToLocalStorage()
  
  // 重置表单
  form.value = { name: '', major: '', content: '' }
}

function goHome() {
  router.push('/')
}
</script>

<style scoped>
/* 样式保持不变 */
.feedback-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 48px 16px 64px 16px;
  background: linear-gradient(135deg, #f8f9ff 0%, #f3f0fa 100%);
  min-height: 100vh;
  position: relative;
}
.feedback-title {
  font-size: 2.6rem;
  font-weight: 800;
  text-align: center;
  background: linear-gradient(90deg, #764ba2 0%, #43e97b 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 48px;
  letter-spacing: 2px;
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
.feedback-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  justify-content: center;
  align-items: stretch;
  margin-bottom: 40px;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 2px 12px rgba(140, 78, 255, 0.08);
  padding: 28px 24px 18px 24px;
}
.form-row {
  display: flex;
  gap: 16px;
}
.form-input {
  padding: 10px 16px;
  border-radius: 8px;
  border: 1.5px solid #e0e7ff;
  font-size: 15px;
  outline: none;
  min-width: 120px;
  flex: 1 1 120px;
  transition: border 0.2s;
  background: #f8f9ff;
}
.form-input:focus, .form-textarea:focus {
  border: 1.5px solid #764ba2;
  background: #fff;
}
.form-textarea {
  min-width: 220px;
  min-height: 48px;
  border-radius: 8px;
  border: 1.5px solid #e0e7ff;
  font-size: 15px;
  padding: 12px 16px;
  resize: vertical;
  flex: 2 1 220px;
  background: #f8f9ff;
}
.form-btn {
  background: linear-gradient(90deg, #764ba2 0%, #43e97b 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 12px 0;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.18s;
  margin-top: 6px;
  box-shadow: 0 2px 8px rgba(140, 78, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.form-btn:hover {
  background: linear-gradient(90deg, #43e97b 0%, #764ba2 100%);
}
.feedback-list {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  justify-content: center;
}
.feedback-card {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 2px 16px rgba(140, 78, 255, 0.10);
  padding: 32px 28px 24px 28px;
  width: 370px;
  max-width: 98vw;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  transition: box-shadow 0.18s, transform 0.18s;
  position: relative;
  border: 1.5px solid #f3f0fa;
}
.feedback-card:hover {
  box-shadow: 0 8px 32px rgba(140, 78, 255, 0.18);
  transform: translateY(-4px) scale(1.03);
  border-color: #e0e7ff;
}
.feedback-header {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 18px;
}
.feedback-avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #43e97b;
  box-shadow: 0 2px 8px rgba(67, 233, 123, 0.10);
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f3f0fa;
}
.feedback-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.feedback-name {
  font-size: 1.15rem;
  font-weight: 700;
  color: #764ba2;
}
.feedback-major {
  font-size: 0.98rem;
  color: #888;
}
.feedback-status {
  font-size: 0.95rem;
  font-weight: 600;
  margin-top: 2px;
  color: #43e97b;
}
.feedback-status.seeking {
  color: #f497e8;
}
.feedback-content {
  font-size: 1.08rem;
  color: #333;
  margin-top: 8px;
  line-height: 1.7;
  position: relative;
  padding-left: 28px;
}
.quote-icon {
  position: absolute;
  left: 0;
  top: 2px;
  color: #764ba2;
  font-size: 1.3em;
  opacity: 0.18;
}
@media (max-width: 900px) {
  .feedback-page {
    padding: 24px 4px 32px 4px;
  }
  .feedback-card {
    padding: 18px 8px 14px 8px;
    width: 98vw;
    max-width: 370px;
  }
  .feedback-form {
    padding: 16px 6px 8px 6px;
  }
  .form-row {
    flex-direction: column;
    gap: 10px;
  }
}
</style>