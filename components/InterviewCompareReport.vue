<template>
  <div class="compare-result-container">
    <div class="compare-header">
      <button class="back-to-history-btn" @click="$emit('back')">
        <i class="fas fa-arrow-left"></i>
        返回面试记录
      </button>
      <h2 class="compare-title">面试情况对比报告</h2>
    </div>
    
    <div class="score-delta-row">
      <div class="score-delta-card">
        <div class="score-delta-icon">
          <i class="fas fa-chart-line"></i>
        </div>
        <div class="score-delta-label">总体分数变化</div>
        <div :class="['score-delta-value', deltaClass(diff.overall_score_delta)]">
          {{ formatDelta(diff.overall_score_delta) }}
        </div>
      </div>
      <div class="score-delta-card">
        <div class="score-delta-icon">
          <i class="fas fa-calculator"></i>
        </div>
        <div class="score-delta-label">平均分变化</div>
        <div :class="['score-delta-value', deltaClass(diff.avg_score_delta)]">
          {{ formatDelta(diff.avg_score_delta, 1) }}
        </div>
      </div>
      <div class="score-delta-card">
        <div class="score-delta-icon">
          <i class="fas fa-question-circle"></i>
        </div>
        <div class="score-delta-label">答题数变化</div>
        <div :class="['score-delta-value', deltaClass(diff.answered_count_delta)]">
          {{ formatDelta(diff.answered_count_delta) }}
        </div>
      </div>
    </div>
    
    <div class="section-card radar-section">
      <div class="section-header">
        <i class="fas fa-radar"></i>
        <h3>能力维度变化</h3>
      </div>
      <div class="radar-delta-grid">
        <div 
          v-for="(value, key) in diff.radar_delta" 
          :key="key" 
          class="radar-delta-item"
        >
          <div class="radar-delta-icon">
            <i :class="getRadarIcon(key)"></i>
          </div>
          <div class="radar-delta-info">
            <span class="radar-delta-key">{{ key }}</span>
            <span :class="['radar-delta-value', deltaClass(value)]">
              {{ formatDelta(value) }}
            </span>
          </div>
        </div>
      </div>
    </div>
    
    <div class="adv-weak-delta-row">
      <div class="section-card adv-section">
        <div class="section-header">
          <i class="fas fa-thumbs-up"></i>
          <h3>新增优势</h3>
        </div>
        <div class="adv-list-container">
          <div v-if="diff.new_strengths && diff.new_strengths.length" class="adv-item" v-for="strength in diff.new_strengths" :key="strength">
            <span class="dot dot-green"></span>
            <span class="adv-text">{{ strength }}</span>
          </div>
          <div v-else class="empty-item">暂无新增优势</div>
        </div>
      </div>
      <div class="section-card weak-section">
        <div class="section-header">
          <i class="fas fa-exclamation-triangle"></i>
          <h3>新增待提升</h3>
        </div>
        <div class="weak-list-container">
          <div v-if="diff.new_weaknesses && diff.new_weaknesses.length" class="weak-item" v-for="weakness in diff.new_weaknesses" :key="weakness">
            <span class="dot dot-red"></span>
            <span class="weak-text">{{ weakness }}</span>
          </div>
          <div v-else class="empty-item">暂无新增待提升</div>
        </div>
      </div>
    </div>
    
    <div class="section-card narrative-section">
      <div class="section-header">
        <i class="fas fa-robot"></i>
        <h3>AI对比解读</h3>
      </div>
      <div class="narrative-content">
        <div class="narrative-wrapper" v-html="renderedNarrative"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// 定义props
const props = defineProps({
  diff: {
    type: Object,
    required: true
  },
  narrative: {
    type: String,
    required: true
  }
})

// 定义emits
const emit = defineEmits(['back'])

// 格式化数据
const formatDelta = (val, fixed = 0) => {
  if (typeof val !== 'number' || isNaN(val)) return '-'
  if (val > 0) return `+${val.toFixed(fixed)}`
  if (val < 0) return val.toFixed(fixed)
  return '0'
}

const deltaClass = (val) => {
  if (val > 0) return 'delta-up'
  if (val < 0) return 'delta-down'
  return ''
}

// 获取雷达图图标
const getRadarIcon = (key) => {
  const iconMap = {
    '语言表达': 'fas fa-comments',
    '逻辑思维': 'fas fa-brain',
    '专业知识': 'fas fa-graduation-cap',
    '技能匹配': 'fas fa-puzzle-piece',
    '应变抗压': 'fas fa-shield-alt',
    '创新能力': 'fas fa-lightbulb',
    'clarity': 'fas fa-comments',
    'structure': 'fas fa-brain',
    'knowledge': 'fas fa-graduation-cap',
    'match': 'fas fa-puzzle-piece',
    'adaptability': 'fas fa-shield-alt',
    'innovation': 'fas fa-lightbulb'
  }
  return iconMap[key] || 'fas fa-chart-line'
}

// 转换markdown语法为HTML
const convertMarkdown = (text) => {
  return text
    // 标题
    .replace(/^### (.*$)/gim, '<h3 class="md-h3">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="md-h2">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="md-h1">$1</h1>')
    // 粗体
    .replace(/\*\*(.*?)\*\*/g, '<strong class="md-bold">$1</strong>')
    // 斜体
    .replace(/\*(.*?)\*/g, '<em class="md-italic">$1</em>')
    // 代码块
    .replace(/```([\s\S]*?)```/g, '<pre class="md-code-block"><code>$1</code></pre>')
    // 行内代码
    .replace(/`([^`]+)`/g, '<code class="md-inline-code">$1</code>')
    // 数字列表
    .replace(/^(\d+)\. (.*$)/gim, '<li class="md-list-item md-numbered">$2</li>')
    // 无序列表
    .replace(/^\* (.*$)/gim, '<li class="md-list-item">$1</li>')
    .replace(/^- (.*$)/gim, '<li class="md-list-item">$1</li>')
    // 链接
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="md-link" target="_blank">$1</a>')
    // 处理段落和换行
    .replace(/\n\n/g, '</p><p class="md-paragraph">')
    .replace(/\n/g, '<br>')
    // 包装段落
    .replace(/^(?!<[h|p|u|o|li|pre|code]).*$/gm, '<p class="md-paragraph">$&</p>')
    // 清理多余的段落标签
    .replace(/<p class="md-paragraph"><\/p>/g, '')
    .replace(/<p class="md-paragraph">(<h[1-6]>.*<\/h[1-6]>)<\/p>/g, '$1')
    .replace(/<p class="md-paragraph">(<li.*<\/li>)<\/p>/g, '<ul class="md-list">$1</ul>')
    // 合并连续的列表项
    .replace(/<\/ul>\s*<ul class="md-list">/g, '')
}

// 渲染后的narrative
const renderedNarrative = computed(() => {
  return convertMarkdown(props.narrative)
})
</script>

<style scoped>
/* 对比结果样式 */
.compare-result-container {
  text-align: left;
  padding: 0;
  background: white;
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(102,126,234,0.1);
  overflow: hidden;
}

.compare-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 0;
  padding: 24px 24px 20px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  position: relative;
}

.compare-header::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #43e97b 0%, #38f9d7 50%, #667eea 100%);
}

.back-to-history-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 25px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.back-to-history-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
}

.compare-title {
  font-size: 28px;
  font-weight: 800;
  color: white;
  margin: 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  flex: 1;
}

.score-delta-row {
  display: flex;
  gap: 20px;
  justify-content: space-between;
  margin: 24px;
  flex-wrap: wrap;
}

.score-delta-card {
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border-radius: 20px;
  box-shadow: 0 8px 24px rgba(102,126,234,0.12);
  padding: 24px 20px;
  flex: 1;
  min-width: 140px;
  text-align: center;
  border: 2px solid #f1f5f9;
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;
}

.score-delta-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
}

.score-delta-card::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(102,126,234,0.05), transparent);
  transition: left 0.6s;
}

.score-delta-card:hover::after {
  left: 100%;
}

.score-delta-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(102,126,234,0.2);
  border-color: #e2e8f0;
}

.score-delta-icon {
  margin-bottom: 16px;
  font-size: 28px;
  color: #667eea;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.score-delta-label {
  font-size: 15px;
  color: #64748b;
  margin-bottom: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.score-delta-value {
  font-size: 32px;
  font-weight: 800;
  color: #1e293b;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: relative;
}

.score-delta-value.delta-up {
  color: #10b981;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.score-delta-value.delta-down {
  color: #ef4444;
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-card {
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border-radius: 20px;
  padding: 28px;
  margin: 0 24px 24px 24px;
  border: 2px solid #f1f5f9;
  box-shadow: 0 8px 24px rgba(102,126,234,0.08);
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;
}

.section-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
}

.section-card:hover {
  box-shadow: 0 12px 32px rgba(102,126,234,0.15);
  transform: translateY(-4px);
  border-color: #e2e8f0;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 2px solid #f1f5f9;
}

.section-header i {
  font-size: 24px;
  color: #667eea;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  color: white;
  -webkit-background-clip: unset;
  -webkit-text-fill-color: unset;
  background-clip: unset;
}

.section-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #2d3748;
  margin: 0;
}

.radar-delta-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.radar-delta-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border-radius: 16px;
  border: 2px solid #f1f5f9;
  transition: all 0.4s ease;
  box-shadow: 0 4px 12px rgba(102,126,234,0.08);
  position: relative;
  overflow: hidden;
}

.radar-delta-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(102,126,234,0.05), transparent);
  transition: left 0.6s;
}

.radar-delta-item:hover::before {
  left: 100%;
}

.radar-delta-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(102,126,234,0.15);
  border-color: #e2e8f0;
}

.radar-delta-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  flex-shrink: 0;
}

.radar-delta-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.radar-delta-key {
  color: #2d3748;
  font-weight: 600;
  font-size: 16px;
}

.radar-delta-value {
  font-weight: 700;
  font-size: 18px;
}

.radar-delta-value.delta-up {
  color: #10b981;
}

.radar-delta-value.delta-down {
  color: #ef4444;
}

.adv-weak-delta-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin: 0 24px 24px 24px;
}

.adv-list-container, .weak-list-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.adv-item, .weak-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border-radius: 16px;
  border: 2px solid #f1f5f9;
  transition: all 0.4s ease;
  box-shadow: 0 4px 12px rgba(102,126,234,0.08);
  position: relative;
  overflow: hidden;
}

.adv-item::before, .weak-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(102,126,234,0.05), transparent);
  transition: left 0.6s;
}

.adv-item:hover::before, .weak-item:hover::before {
  left: 100%;
}

.adv-item:hover, .weak-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(102,126,234,0.15);
  border-color: #e2e8f0;
}

.adv-text, .weak-text {
  color: #374151;
  font-weight: 600;
  line-height: 1.6;
  font-size: 15px;
}

.empty-item {
  color: #9ca3af;
  font-style: italic;
  text-align: center;
  padding: 32px 20px;
  background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%);
  border-radius: 16px;
  border: 2px dashed #d1d5db;
  font-size: 16px;
  font-weight: 500;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.dot-green {
  background: #43e97b;
}

.dot-red {
  background: #f5576c;
}

.narrative-content {
  background: linear-gradient(135deg, #ffffff 0%, #fafbfc 100%);
  border-radius: 20px;
  padding: 32px;
  border: 2px solid #f1f5f9;
  box-shadow: 0 8px 32px rgba(102,126,234,0.08);
  position: relative;
  overflow: hidden;
}

.narrative-content::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 50%, #43e97b 100%);
}

.narrative-content .md-paragraph {
  margin-bottom: 20px;
  line-height: 1.9;
  color: #2d3748;
  font-size: 16px;
  font-weight: 400;
  position: relative;
  padding: 16px 20px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 12px;
  border: 1px solid rgba(102,126,234,0.1);
  transition: all 0.3s ease;
}

.narrative-content .md-paragraph:hover {
  background: rgba(255, 255, 255, 1);
  border-color: rgba(102,126,234,0.2);
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(102,126,234,0.1);
}

.narrative-content .md-h1 {
  font-size: 28px;
  font-weight: 900;
  color: #1a202c;
  margin: 32px 0 20px 0;
  padding: 20px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 8px 24px rgba(102,126,234,0.3);
  position: relative;
  overflow: hidden;
}

.narrative-content .md-h1::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.6s;
}

.narrative-content .md-h1:hover::before {
  left: 100%;
}

.narrative-content .md-h2 {
  font-size: 22px;
  font-weight: 800;
  color: #2d3748;
  margin: 28px 0 16px 0;
  padding: 16px 20px;
  background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
  border-radius: 12px;
  border-left: 6px solid #667eea;
  box-shadow: 0 4px 12px rgba(102,126,234,0.1);
  position: relative;
}

.narrative-content .md-h2::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  border-radius: 0 0 12px 12px;
}

.narrative-content .md-h3 {
  font-size: 18px;
  font-weight: 700;
  color: #4a5568;
  margin: 24px 0 12px 0;
  padding: 12px 16px;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-radius: 8px;
  border-left: 4px solid #e2e8f0;
  position: relative;
}

.narrative-content .md-bold {
  font-weight: 800;
  color: #1a202c;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  padding: 2px 4px;
  border-radius: 4px;
  position: relative;
}

.narrative-content .md-bold::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  border-radius: 2px;
}

.narrative-content .md-italic {
  font-style: italic;
  color: #718096;
  font-weight: 500;
}

.narrative-content .md-list {
  margin: 20px 0;
  padding-left: 0;
  list-style: none;
}

.narrative-content .md-list-item {
  margin-bottom: 16px;
  line-height: 1.8;
  color: #2d3748;
  position: relative;
  padding: 16px 20px 16px 48px;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border-radius: 12px;
  border: 1px solid rgba(102,126,234,0.1);
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(102,126,234,0.05);
}

.narrative-content .md-list-item:hover {
  transform: translateX(4px);
  box-shadow: 0 4px 16px rgba(102,126,234,0.15);
  border-color: rgba(102,126,234,0.2);
}

.narrative-content .md-list-item::before {
  content: '✦';
  color: #667eea;
  font-weight: bold;
  font-size: 18px;
  position: absolute;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.narrative-content .md-numbered {
  counter-increment: list-counter;
}

.narrative-content .md-numbered::before {
  content: counter(list-counter);
  color: white;
  font-weight: bold;
  font-size: 14px;
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(102,126,234,0.3);
}

.narrative-content .md-code-block {
  background: linear-gradient(135deg, #1a202c 0%, #2d3748 100%);
  color: #e2e8f0;
  padding: 20px;
  border-radius: 12px;
  margin: 20px 0;
  overflow-x: auto;
  border-left: 6px solid #667eea;
  box-shadow: 0 8px 24px rgba(0,0,0,0.2);
  position: relative;
}

.narrative-content .md-code-block::before {
  content: '代码';
  position: absolute;
  top: 8px;
  right: 12px;
  font-size: 12px;
  color: #a0aec0;
  background: rgba(255,255,255,0.1);
  padding: 2px 8px;
  border-radius: 4px;
}

.narrative-content .md-inline-code {
  background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
  color: #e53e3e;
  padding: 4px 8px;
  border-radius: 6px;
  font-family: 'Fira Code', 'Courier New', monospace;
  font-size: 14px;
  border: 1px solid #e2e8f0;
  font-weight: 600;
}

.narrative-content .md-link {
  color: #667eea;
  text-decoration: none;
  border-bottom: 2px solid transparent;
  transition: all 0.3s ease;
  font-weight: 600;
  padding: 2px 4px;
  border-radius: 4px;
}

.narrative-content .md-link:hover {
  color: #764ba2;
  border-bottom-color: #764ba2;
  background: rgba(102,126,234,0.1);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .compare-result-container {
    border-radius: 16px;
  }
  
  .compare-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    padding: 20px;
  }
  
  .compare-title {
    font-size: 24px;
  }
  
  .score-delta-row {
    flex-direction: column;
    margin: 16px;
    gap: 16px;
  }
  
  .score-delta-card {
    min-width: auto;
    padding: 20px 16px;
  }
  
  .score-delta-value {
    font-size: 28px;
  }
  
  .adv-weak-delta-row {
    grid-template-columns: 1fr;
    gap: 16px;
    margin: 0 16px 16px 16px;
  }
  
  .radar-delta-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .section-card {
    padding: 20px;
    margin: 0 16px 16px 16px;
  }
  
  .section-header {
    gap: 12px;
    margin-bottom: 20px;
  }
  
  .section-header i {
    width: 36px;
    height: 36px;
    font-size: 20px;
  }
  
  .radar-delta-item {
    padding: 16px;
    gap: 12px;
  }
  
  .radar-delta-icon {
    width: 40px;
    height: 40px;
    font-size: 16px;
  }
  
  .adv-item, .weak-item {
    padding: 14px 16px;
    gap: 12px;
  }
  
  .narrative-content {
    padding: 20px;
    max-height: 400px;
  }
  
  .narrative-content .md-h1 {
    font-size: 22px;
    margin: 24px 0 16px 0;
    padding: 16px 20px;
  }
  
  .narrative-content .md-h2 {
    font-size: 18px;
    margin: 20px 0 12px 0;
    padding: 12px 16px;
  }
  
  .narrative-content .md-h3 {
    font-size: 16px;
    margin: 16px 0 10px 0;
    padding: 10px 14px;
  }
  
  .narrative-content .md-paragraph {
    font-size: 14px;
    line-height: 1.7;
    padding: 12px 16px;
    margin-bottom: 16px;
  }
  
  .narrative-content .md-list-item {
    padding: 12px 16px 12px 40px;
    margin-bottom: 12px;
  }
  
  .narrative-content .md-list-item::before {
    left: 16px;
    font-size: 16px;
  }
  
  .narrative-content .md-numbered::before {
    left: 12px;
    width: 20px;
    height: 20px;
    font-size: 12px;
  }
}
</style> 