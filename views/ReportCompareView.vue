<template>
  <div class="compare-bg">
    <section class="compare-section glass-card">
      <div class="back-button-container">
        <button @click="goBack" class="back-button">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-left"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          返回
        </button>
      </div>
      <h2 class="compare-title">面试情况对比报告</h2>
      <div class="score-delta-row">
        <div class="score-delta-card">
          <div class="score-delta-label">总体分数变化</div>
          <div :class="['score-delta-value', deltaClass(diff.overall_score_delta)]">
            {{ formatDelta(diff.overall_score_delta) }}
          </div>
        </div>
        <div class="score-delta-card">
          <div class="score-delta-label">平均分变化</div>
          <div :class="['score-delta-value', deltaClass(diff.avg_score_delta)]">
            {{ formatDelta(diff.avg_score_delta, 1) }}
          </div>
        </div>
        <div class="score-delta-card">
          <div class="score-delta-label">答题数变化</div>
          <div :class="['score-delta-value', deltaClass(diff.answered_count_delta)]">
            {{ formatDelta(diff.answered_count_delta) }}
          </div>
        </div>
      </div>
      <div class="section-card radar-delta-section">
        <h3>能力维度变化</h3>
        <ul class="radar-delta-list">
          <li v-for="(v, k) in diff.radar_delta" :key="k">
            <span class="radar-delta-key">{{ k }}</span>
            <span :class="['radar-delta-value', deltaClass(v)]">{{ formatDelta(v) }}</span>
          </li>
        </ul>
      </div>
      <div class="adv-weak-delta-row">
        <div class="section-card adv-delta-card">
          <h3>新增优势</h3>
          <ul class="adv-list" v-if="diff.new_strengths && diff.new_strengths.length">
            <li v-for="s in diff.new_strengths" :key="s"><span class="dot dot-green"></span>{{ s }}</li>
          </ul>
          <ul class="adv-list" v-else>
            <li class="text-muted">无</li>
          </ul>
        </div>
        <div class="section-card weak-delta-card">
          <h3>新增待提升</h3>
          <ul class="weak-list" v-if="diff.new_weaknesses && diff.new_weaknesses.length">
            <li v-for="w in diff.new_weaknesses" :key="w"><span class="dot dot-red"></span>{{ w }}</li>
          </ul>
          <ul class="weak-list" v-else>
            <li class="text-muted">无</li>
          </ul>
        </div>
      </div>
      <div class="section-card narrative-section">
        <h3>AI对比解读</h3>
        <div class="narrative-md" v-html="renderedNarrative"></div>
      </div>
    </section>
    <!-- 背景装饰 -->
    <div class="bg-blob bg-blob1"></div>
    <div class="bg-blob bg-blob2"></div>
    <div class="bg-blob bg-blob3"></div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import markdownit from 'markdown-it'

const route = useRoute()
const router = useRouter()
const diff = computed(() => {
  try {
    return JSON.parse(route.query.diff || '{}')
  } catch { return {} }
})
const narrative = computed(() => route.query.narrative || '')
const md = markdownit({ html: false, linkify: true, breaks: true })
const renderedNarrative = computed(() => md.render(narrative.value))

function deltaClass(val) {
  if (val > 0) return 'delta-up'
  if (val < 0) return 'delta-down'
  return ''
}
function formatDelta(val, fixed = 0) {
  if (typeof val !== 'number' || isNaN(val)) return '-'
  if (val > 0) return `+${val.toFixed(fixed)}`
  if (val < 0) return val.toFixed(fixed)
  return '0'
}
function goBack() {
  router.back()
}
</script>

<style scoped>
.compare-bg {
  min-height: 100vh;
  width: 100vw;
  position: relative;
  background: linear-gradient(135deg, #f7f8fa 0%, #e9e6fa 100%);
  overflow-x: hidden;
  padding: 48px 0;
}
.glass-card {
  background: rgba(255,255,255,0.88);
  box-shadow: 0 8px 32px rgba(102,126,234,0.15);
  border-radius: 24px;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  margin: 0 auto;
  max-width: 900px;
  padding: 32px 24px 48px 24px;
  border: 1px solid rgba(255,255,255,0.3);
}
.bg-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.3;
  z-index: 0;
}
.bg-blob1 {
  width: 480px; height: 480px;
  left: -150px; top: -150px;
  background: linear-gradient(135deg, #667eea 0%, #43e97b 100%);
}
.bg-blob2 {
  width: 380px; height: 380px;
  right: -120px; top: 100px;
  background: linear-gradient(135deg, #764ba2 0%, #f7b42c 100%);
}
.bg-blob3 {
  width: 300px; height: 300px;
  left: 50%; bottom: -150px;
  background: linear-gradient(135deg, #43e97b 0%, #667eea 100%);
  transform: translateX(-50%);
}
.back-button-container {
  margin-bottom: 24px;
  text-align: left;
}
.back-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background-color: #fff;
  color: #764ba2;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(102,126,234,0.05);
}
.back-button:hover {
  border-color: #667eea;
  color: #667eea;
  box-shadow: 0 4px 12px rgba(102,126,234,0.1);
  transform: translateY(-2px);
}
.compare-title {
  font-size: 2.3rem;
  font-weight: 800;
  background: linear-gradient(90deg, #764ba2 10%, #43e97b 90%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-fill-color: transparent;
  margin-bottom: 40px;
  text-align: center;
  letter-spacing: 1.5px;
  text-shadow: 0 2px 4px rgba(0,0,0,0.05);
}
.score-delta-row {
  display: flex;
  gap: 32px;
  justify-content: center;
  margin-bottom: 36px;
  flex-wrap: wrap;
}
.score-delta-card {
  background: linear-gradient(135deg, #f7f8fa 60%, #e9e6fa 100%);
  border-radius: 18px;
  box-shadow: 0 2px 12px rgba(102,126,234,0.08);
  padding: 24px 32px 18px 32px;
  min-width: 180px;
  text-align: center;
  transition: transform 0.3s, box-shadow 0.3s;
}
.score-delta-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 18px rgba(102,126,234,0.12);
}
.score-delta-label {
  font-size: 1.1rem;
  color: #764ba2;
  font-weight: 700;
  margin-bottom: 10px;
}
.score-delta-value {
  font-size: 2.1rem;
  font-weight: 800;
  margin-top: 2px;
  transition: color 0.3s;
}
.delta-up {
  color: #43e97b;
}
.delta-down {
  color: #f5576c;
}
.section-card {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(102,126,234,0.1);
  padding: 32px;
  margin-bottom: 36px;
  transition: transform 0.3s, box-shadow 0.3s;
}
.section-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 28px rgba(102,126,234,0.15);
}
.radar-delta-section h3 {
  font-size: 1.2rem;
  font-weight: 700;
  color: #764ba2;
  margin-bottom: 18px;
}
.radar-delta-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.radar-delta-list li {
  display: flex;
  align-items: center;
  gap: 18px;
  font-size: 1.08rem;
  margin-bottom: 10px;
}
.radar-delta-key {
  color: #2d3748;
  font-weight: 600;
  min-width: 120px;
}
.radar-delta-value {
  font-weight: 700;
  font-size: 1.1rem;
}
.adv-weak-delta-row {
  display: flex;
  gap: 40px;
  margin-bottom: 36px;
  flex-wrap: wrap;
}
.adv-delta-card, .weak-delta-card {
  flex: 1 1 280px;
  background: #f7fafc;
  border-radius: 16px;
  box-shadow: 0 2px 10px rgba(102,126,234,0.08);
  padding: 24px 32px 18px 32px;
  transition: transform 0.3s, box-shadow 0.3s;
}
.adv-delta-card:hover, .weak-delta-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 18px rgba(102,126,234,0.12);
}
.adv-delta-card h3, .weak-delta-card h3 {
  font-size: 1.1rem;
  margin-bottom: 16px;
  color: #764ba2;
  font-weight: 700;
}
.adv-list, .weak-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.adv-list li, .weak-list li {
  margin-bottom: 8px;
  font-size: 15px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  line-height: 1.4;
  color: #4a5568;
}
.dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 5px;
}
.dot-green {
  background: #43e97b;
}
.dot-red {
  background: #f5576c;
}
.text-muted {
  color: #bbb;
  font-size: 15px;
}
.narrative-section h3 {
  font-size: 1.2rem;
  font-weight: 700;
  color: #764ba2;
  margin-bottom: 18px;
}
.narrative-md {
  font-size: 1.08rem;
  color: #333;
  line-height: 1.7;
}
.narrative-md h3, .narrative-md h4 {
  color: #764ba2;
  margin-top: 18px;
}
.narrative-md ul, .narrative-md ol {
  margin-left: 1.2em;
  margin-bottom: 1em;
}
.narrative-md strong {
  color: #43e97b;
}
@media (max-width: 900px) {
  .compare-title {
    font-size: 1.5rem;
    margin-bottom: 24px;
  }
  .score-delta-row, .adv-weak-delta-row {
    flex-direction: column;
    gap: 24px;
    align-items: stretch;
  }
  .glass-card {
    padding: 24px 8px 32px 8px;
    margin: 24px auto;
  }
  .section-card {
    padding: 18px;
  }
}
</style> 