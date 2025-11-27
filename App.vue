<template>
  <router-view/>
  <div v-if="globalLoading.show" class="global-loading-mask">
    <div class="global-loading-content">
      <div class="loading-animation">
        <div class="loading-circle"></div>
        <div class="loading-circle"></div>
        <div class="loading-circle"></div>
      </div>
      <div class="loading-text">{{ globalLoading.text || '正在处理中，请耐心等待...' }}</div>
      <div class="loading-subtitle">AI正在为您智能分析</div>
    </div>
  </div>
</template>

<script setup>
import { reactive, provide } from 'vue'

// 创建响应式的全局loading对象
const globalLoading = reactive({ 
  show: false,
  text: '正在处理中，请耐心等待...'
})

// 将loading对象挂载到window上，确保全局可访问
window.globalLoading = globalLoading

// 通过provide提供给子组件
provide('globalLoading', globalLoading)

// 添加调试信息
console.log('App.vue - globalLoading initialized:', globalLoading)
</script>

<style lang="less">
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

#app {
  font-family: 'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #1a202c;
  min-height: 100vh;
  // background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

// body {
//   margin: 0;
//   padding: 0;
//   background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
// }

// 全局加载遮罩
.global-loading-mask {
  position: fixed;
  z-index: 99999;
  left: 0; 
  top: 0; 
  right: 0; 
  bottom: 0;
  // background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.global-loading-content {
  text-align: center;
  padding: 48px 64px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 24px;
  box-shadow: 
    0 32px 64px rgba(0, 0, 0, 0.08),
    0 16px 32px rgba(0, 0, 0, 0.04);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 400px;
  width: 90%;
  animation: slideUp 0.4s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.loading-animation {
  display: flex;
  gap: 8px;
  margin-bottom: 32px;
}

.loading-circle {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  animation: bounce 1.4s ease-in-out infinite both;
}

.loading-circle:nth-child(1) { animation-delay: -0.32s; }
.loading-circle:nth-child(2) { animation-delay: -0.16s; }
.loading-circle:nth-child(3) { animation-delay: 0s; }

@keyframes bounce {
  0%, 80%, 100% {
    transform: scale(0.8);
    opacity: 0.5;
  }
  40% {
    transform: scale(1.2);
    opacity: 1;
  }
}

.loading-text {
  font-size: 20px;
  font-weight: 600;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 8px;
  letter-spacing: 0.5px;
}

.loading-subtitle {
  font-size: 14px;
  color: #718096;
  font-weight: 400;
}

// 响应式设计
@media (max-width: 480px) {
  .global-loading-content {
    padding: 32px 24px;
    margin: 20px;
  }
  
  .loading-text {
    font-size: 18px;
  }
}
</style>