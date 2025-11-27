<template>
  <div class="growth-track-page">
    <!-- 粒子背景 -->
    <div class="particles-bg" ref="particlesBg"></div>
    
    <!-- 导航栏 -->
    <nav class="navbar">
      <div class="nav-container">
        <div class="logo">
          <i class="fas fa-chart-line logo-icon"></i>
          <span class="logo-text">成长足迹</span>
        </div>
        <div class="nav-menu">
          <button class="nav-btn" @click="goToHome">
            <i class="fas fa-home"></i>
            回到主页
          </button>
          <button class="nav-btn" @click="goToInterview">
            <i class="fas fa-microphone"></i>
            AI面试
          </button>
          <button class="nav-btn" @click="goToQuestionBank">
            <i class="fas fa-book"></i>
            题库练习
          </button>
          <router-link style="text-decoration: none;" class="nav-btn" to="/improve">
            提升计划
          </router-link>
        </div>
      </div>
    </nav>

    <!-- 主要内容 -->
    <main class="main-content">
      <!-- 页面标题 -->
      <section class="hero-section">
        <div class="hero-content">
          <h1 class="hero-title">
            <i class="fas fa-seedling growth-icon"></i>
            我的成长足迹
          </h1>
          <p class="hero-subtitle">记录每一次进步，见证技能成长轨迹</p>
          <div class="growth-stats">
            <div class="stat-card">
              <div class="stat-icon">
                <i class="fas fa-trophy"></i>
              </div>
              <div class="stat-content">
                <div class="stat-number">{{ totalInterviews }}</div>
                <div class="stat-label">面试次数</div>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">
                <i class="fas fa-tasks"></i>
              </div>
              <div class="stat-content">
                <div class="stat-number">{{ totalQuestions }}</div>
                <div class="stat-label">刷题数量</div>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">
                <i class="fas fa-calendar-alt"></i>
              </div>
              <div class="stat-content">
                <div class="stat-number">{{ studyDays }}</div>
                <div class="stat-label">学习天数</div>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">
                <i class="fas fa-fire"></i>
              </div>
              <div class="stat-content">
                <div class="stat-number">{{ currentStreak }}</div>
                <div class="stat-label">连续天数</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 时间筛选器 -->
      <section class="filter-section">
        <div class="filter-container">
          <div class="filter-tabs">
            <button
              v-for="period in timePeriods"
              :key="period.value"
              class="filter-tab"
              :class="{ active: selectedPeriod === period.value }"
              @click="changePeriod(period.value)"
            >
              <i :class="period.icon"></i>
              {{ period.label }}
            </button>
          </div>
        </div>
      </section>

      <!-- 面试进步情况 -->
      <section class="interview-progress-section">
        <div class="section-container">
          <div class="section-header">
            <div class="section-title">
              <i class="fas fa-microphone-alt section-icon"></i>
              <h2>面试进步轨迹</h2>
            </div>
            <div class="section-actions">
              <button class="action-btn" @click="exportInterviewData">
                <i class="fas fa-download"></i>
                导出数据
              </button>
            </div>
          </div>

          <!-- 面试成绩趋势图 -->
          <div class="chart-container">
            <div class="chart-header">
              <h3>面试成绩趋势</h3>
              <div class="chart-legend">
                <div class="legend-item">
                  <div class="legend-color" style="background: #667eea;"></div>
                  <span>综合得分</span>
                </div>
                <div class="legend-item">
                  <div class="legend-color" style="background: #43e97b;"></div>
                  <span>技术能力</span>
                </div>
                <div class="legend-item">
                  <div class="legend-color" style="background: #f093fb;"></div>
                  <span>沟通表达</span>
                </div>
              </div>
            </div>
            <div class="chart-content">
              <div v-if="chartLoading" class="chart-loading">
                <div class="loading-spinner"></div>
                <span>加载图表数据中...</span>
              </div>
              <canvas v-else ref="interviewChart" width="800" height="300"></canvas>
            </div>
          </div>

          <!-- 能力雷达图对比 -->
          <div class="radar-comparison">
            <div class="comparison-header">
              <h3>能力维度对比</h3>
              <div class="comparison-selector">
                <select v-model="comparisonPeriod" class="period-select">
                  <option value="first-last">首次 vs 最近</option>
                  <option value="month-ago">一个月前 vs 现在</option>
                  <option value="quarter-ago">三个月前 vs 现在</option>
                </select>
              </div>
            </div>
            <div class="radar-charts">
              <div class="radar-chart-item">
                <h4>{{ getComparisonTitle('before') }}</h4>
                <canvas ref="radarBefore" width="300" height="300"></canvas>
                <div class="radar-score">{{ getComparisonScore('before') }}分</div>
              </div>
              <div class="radar-arrow">
                <i class="fas fa-arrow-right"></i>
                <span class="improvement">提升 {{ getImprovement() }}分</span>
              </div>
              <div class="radar-chart-item">
                <h4>{{ getComparisonTitle('after') }}</h4>
                <canvas ref="radarAfter" width="300" height="300"></canvas>
                <div class="radar-score">{{ getComparisonScore('after') }}分</div>
              </div>
            </div>
          </div>

          <!-- 面试表现分析 -->
          <div class="performance-analysis">
            <h3>表现分析</h3>
            <div class="analysis-grid">
              <div class="analysis-card strength">
                <div class="card-header">
                  <i class="fas fa-thumbs-up"></i>
                  <h4>优势能力</h4>
                </div>
                <div class="card-content">
                  <div class="ability-list">
                    <div v-for="strength in topStrengths" :key="strength.name" class="ability-item">
                      <div class="ability-info">
                        <span class="ability-name">{{ strength.name }}</span>
                        <span class="ability-score">{{ strength.score }}分</span>
                      </div>
                      <div class="ability-progress">
                        <div class="progress-bar">
                          <div class="progress-fill" :style="{ width: strength.score + '%' }"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="analysis-card improvement">
                <div class="card-header">
                  <i class="fas fa-chart-line"></i>
                  <h4>进步最快</h4>
                </div>
                <div class="card-content">
                  <div class="improvement-list">
                    <div v-for="improvement in topImprovements" :key="improvement.name" class="improvement-item">
                      <div class="improvement-info">
                        <span class="improvement-name">{{ improvement.name }}</span>
                        <span class="improvement-change">+{{ improvement.change }}分</span>
                      </div>
                      <div class="improvement-trend">
                        <i class="fas fa-arrow-up"></i>
                        <span>{{ improvement.percentage }}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="analysis-card weakness">
                <div class="card-header">
                  <i class="fas fa-exclamation-triangle"></i>
                  <h4>待提升项</h4>
                </div>
                <div class="card-content">
                  <div class="weakness-list">
                    <div v-for="weakness in topWeaknesses" :key="weakness.name" class="weakness-item">
                      <div class="weakness-info">
                        <span class="weakness-name">{{ weakness.name }}</span>
                        <span class="weakness-score">{{ weakness.score }}分</span>
                      </div>
                      <div class="weakness-suggestion">
                        <i class="fas fa-lightbulb"></i>
                        <span>{{ weakness.suggestion }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 题库刷题进步情况 -->
      <section class="question-progress-section">
        <div class="section-container">
          <div class="section-header">
            <div class="section-title">
              <i class="fas fa-book-open section-icon"></i>
              <h2>刷题进步轨迹</h2>
            </div>
            <div class="section-actions">
              <button class="action-btn" @click="exportQuestionData">
                <i class="fas fa-download"></i>
                导出数据
              </button>
            </div>
          </div>

          <!-- 刷题统计概览 -->
          <div class="question-overview">
            <div class="overview-grid">
              <div 
                class="overview-card" 
                :class="{ active: selectedLanguage === 'python' }"
                @click="selectLanguage('python')"
              >
                <div class="card-icon python">
                  <i class="fab fa-python"></i>
                </div>
                <div class="card-content">
                  <h4>Python</h4>
                  <div class="card-stats">
                    <div class="stat-item">
                      <span class="stat-value">{{ pythonStats.total }}</span>
                      <span class="stat-label">总题数</span>
                    </div>
                    <div class="stat-item">
                      <span class="stat-value">{{ pythonStats.correct }}%</span>
                      <span class="stat-label">正确率</span>
                    </div>
                  </div>
                  <div class="progress-ring">
                    <svg width="60" height="60">
                      <circle cx="30" cy="30" r="25" stroke="#e2e8f0" stroke-width="4" fill="none"/>
                      <circle 
                        cx="30" cy="30" r="25" 
                        stroke="#3776ab" 
                        stroke-width="4" 
                        fill="none"
                        :stroke-dasharray="157"
                        :stroke-dashoffset="157 - (157 * pythonStats.correct / 100)"
                        transform="rotate(-90 30 30)"
                      />
                    </svg>
                    <span class="ring-text">{{ pythonStats.correct }}%</span>
                  </div>
                </div>
              </div>

              <div 
                class="overview-card" 
                :class="{ active: selectedLanguage === 'java' }"
                @click="selectLanguage('java')"
              >
                <div class="card-icon java">
                  <i class="fab fa-java"></i>
                </div>
                <div class="card-content">
                  <h4>Java</h4>
                  <div class="card-stats">
                    <div class="stat-item">
                      <span class="stat-value">{{ javaStats.total }}</span>
                      <span class="stat-label">总题数</span>
                    </div>
                    <div class="stat-item">
                      <span class="stat-value">{{ javaStats.correct }}%</span>
                      <span class="stat-label">正确率</span>
                    </div>
                  </div>
                  <div class="progress-ring">
                    <svg width="60" height="60">
                      <circle cx="30" cy="30" r="25" stroke="#e2e8f0" stroke-width="4" fill="none"/>
                      <circle 
                        cx="30" cy="30" r="25" 
                        stroke="#f89820" 
                        stroke-width="4" 
                        fill="none"
                        :stroke-dasharray="157"
                        :stroke-dashoffset="157 - (157 * javaStats.correct / 100)"
                        transform="rotate(-90 30 30)"
                      />
                    </svg>
                    <span class="ring-text">{{ javaStats.correct }}%</span>
                  </div>
                </div>
              </div>

              <div 
                class="overview-card" 
                :class="{ active: selectedLanguage === 'javascript' }"
                @click="selectLanguage('javascript')"
              >
                <div class="card-icon javascript">
                  <i class="fab fa-js-square"></i>
                </div>
                <div class="card-content">
                  <h4>JavaScript</h4>
                  <div class="card-stats">
                    <div class="stat-item">
                      <span class="stat-value">{{ jsStats.total }}</span>
                      <span class="stat-label">总题数</span>
                    </div>
                    <div class="stat-item">
                      <span class="stat-value">{{ jsStats.correct }}%</span>
                      <span class="stat-label">正确率</span>
                    </div>
                  </div>
                  <div class="progress-ring">
                    <svg width="60" height="60">
                      <circle cx="30" cy="30" r="25" stroke="#e2e8f0" stroke-width="4" fill="none"/>
                      <circle 
                        cx="30" cy="30" r="25" 
                        stroke="#f7df1e" 
                        stroke-width="4" 
                        fill="none"
                        :stroke-dasharray="157"
                        :stroke-dashoffset="157 - (157 * jsStats.correct / 100)"
                        transform="rotate(-90 30 30)"
                      />
                    </svg>
                    <span class="ring-text">{{ jsStats.correct }}%</span>
                  </div>
                </div>
              </div>

              <div 
                class="overview-card" 
                :class="{ active: selectedLanguage === 'algorithm' }"
                @click="selectLanguage('algorithm')"
              >
                <div class="card-icon algorithm">
                  <i class="fas fa-project-diagram"></i>
                </div>
                <div class="card-content">
                  <h4>算法</h4>
                  <div class="card-stats">
                    <div class="stat-item">
                      <span class="stat-value">{{ algorithmStats.total }}</span>
                      <span class="stat-label">总题数</span>
                    </div>
                    <div class="stat-item">
                      <span class="stat-value">{{ algorithmStats.correct }}%</span>
                      <span class="stat-label">正确率</span>
                    </div>
                  </div>
                  <div class="progress-ring">
                    <svg width="60" height="60">
                      <circle cx="30" cy="30" r="25" stroke="#e2e8f0" stroke-width="4" fill="none"/>
                      <circle 
                        cx="30" cy="30" r="25" 
                        stroke="#8b5cf6" 
                        stroke-width="4" 
                        fill="none"
                        :stroke-dasharray="157"
                        :stroke-dashoffset="157 - (157 * algorithmStats.correct / 100)"
                        transform="rotate(-90 30 30)"
                      />
                    </svg>
                    <span class="ring-text">{{ algorithmStats.correct }}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 动态知识点进步详情 -->
          <div class="language-progress-detail">
            <div class="detail-header">
              <h3>
                <i :class="getLanguageIcon(selectedLanguage)"></i>
                {{ getLanguageName(selectedLanguage) }} 知识点掌握情况
              </h3>
              <div class="detail-filter">
                <select v-model="languageDetailPeriod" class="period-select">
                  <option value="week">最近一周</option>
                  <option value="month">最近一月</option>
                  <option value="quarter">最近三月</option>
                </select>
              </div>
            </div>
            <div v-if="knowledgeLoading" class="knowledge-loading">
              <div class="loading-spinner"></div>
              <span>加载{{ getLanguageName(selectedLanguage) }}知识点数据中...</span>
            </div>
            <div v-else class="knowledge-points">
              <div v-for="point in currentKnowledgePoints" :key="point.name" class="knowledge-point-card">
                <div class="point-header">
                  <div class="point-info">
                    <h4>{{ point.name }}</h4>
                    <span class="point-category">{{ point.category }}</span>
                  </div>
                  <div class="point-score">
                    <span class="current-score">{{ point.currentScore }}%</span>
                    <span class="score-change" :class="{ positive: point.change > 0, negative: point.change < 0 }">
                      <i :class="point.change > 0 ? 'fas fa-arrow-up' : 'fas fa-arrow-down'"></i>
                      {{ Math.abs(point.change) }}%
                    </span>
                  </div>
                </div>
                <div class="point-progress">
                  <div class="progress-track">
                    <div class="progress-fill" :style="{ width: point.currentScore + '%' }"></div>
                  </div>
                  <div class="progress-labels">
                    <span class="label-start">0%</span>
                    <span class="label-end">100%</span>
                  </div>
                </div>
                <div class="point-details">
                  <div class="detail-stats">
                    <div class="stat">
                      <i class="fas fa-check-circle"></i>
                      <span>正确：{{ point.correct }}题</span>
                    </div>
                    <div class="stat">
                      <i class="fas fa-times-circle"></i>
                      <span>错误：{{ point.wrong }}题</span>
                    </div>
                    <div class="stat">
                      <i class="fas fa-clock"></i>
                      <span>平均用时：{{ point.avgTime }}s</span>
                    </div>
                  </div>
                  <div class="point-suggestion">
                    <i class="fas fa-lightbulb"></i>
                    <span>{{ point.suggestion }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 刷题热力图 -->
          <div class="heatmap-container">
            <div class="heatmap-header">
              <h3>刷题活跃度</h3>
              <div class="heatmap-legend">
                <span>少</span>
                <div class="legend-colors">
                  <div class="color-box" style="background: #ebedf0;"></div>
                  <div class="color-box" style="background: #c6e48b;"></div>
                  <div class="color-box" style="background: #7bc96f;"></div>
                  <div class="color-box" style="background: #239a3b;"></div>
                  <div class="color-box" style="background: #196127;"></div>
                </div>
                <span>多</span>
              </div>
            </div>
            <div class="heatmap-content">
              <div class="heatmap-grid">
                <div v-for="(week, weekIndex) in heatmapData" :key="weekIndex" class="heatmap-week">
                  <div 
                    v-for="(day, dayIndex) in week" 
                    :key="dayIndex" 
                    class="heatmap-day"
                    :style="{ backgroundColor: getHeatmapColor(day.count) }"
                    :title="`${day.date}: ${day.count}题`"
                  ></div>
                </div>
              </div>
              <div class="heatmap-months">
  <span>5月</span>
  <span>6月</span>
  <span>7月</span>
  <span>8月</span>
</div>
            </div>
          </div>

          <!-- 错题本 -->
          <div class="wrong-questions">
            <div class="wrong-header">
              <h3>
                <i class="fas fa-exclamation-triangle"></i>
                我的经典错题
              </h3>
              <div class="wrong-filter">
                <select v-model="wrongQuestionFilter" class="period-select">
                  <option value="all">全部</option>
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                  <option value="javascript">JavaScript</option>
                  <option value="algorithm">算法</option>
                </select>
              </div>
            </div>
            <div class="wrong-list">
              <div v-for="question in filteredWrongQuestions" :key="question.id" class="wrong-question-card">
                <div class="question-header">
                  <div class="question-info">
                    <span class="question-type" :class="question.type">{{ question.type }}</span>
                    <h4>{{ question.title }}</h4>
                  </div>
                  <div class="question-actions">
                    <button class="action-btn small" @click="reviewQuestion(question)">
                      <i class="fas fa-eye"></i>
                      查看
                    </button>
                    <button class="action-btn small" @click="practiceQuestion(question)">
                      <i class="fas fa-redo"></i>
                      重做
                    </button>
                  </div>
                </div>
                <div class="question-content">
                  <p class="question-desc">{{ question.description }}</p>
                  <div class="question-tags">
                    <span v-for="tag in question.tags" :key="tag" class="tag">{{ tag }}</span>
                  </div>
                </div>
                <div class="question-stats">
                  <div class="stat">
                    <i class="fas fa-calendar"></i>
                    <span>错误时间：{{ formatDate(question.wrongDate) }}</span>
                  </div>
                  <div class="stat">
                    <i class="fas fa-redo"></i>
                    <span>重做次数：{{ question.retryCount }}</span>
                  </div>
                  <div class="stat">
                    <i class="fas fa-star"></i>
                    <span>难度：{{ question.difficulty }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 学习建议 -->
      <section class="suggestions-section">
        <div class="section-container">
          <div class="section-header">
            <div class="section-title">
              <i class="fas fa-lightbulb section-icon"></i>
              <h2>个性化学习建议</h2>
            </div>
          </div>
          <div class="suggestions-grid">
            <div v-for="suggestion in personalizedSuggestions" :key="suggestion.id" class="suggestion-card">
              <div class="suggestion-icon" :class="suggestion.type">
                <i :class="suggestion.icon"></i>
              </div>
              <div class="suggestion-content">
                <h4>{{ suggestion.title }}</h4>
                <p>{{ suggestion.description }}</p>
                <!-- <div class="suggestion-actions">
                  <button class="suggestion-btn" @click="applySuggestion(suggestion)">
                    {{ suggestion.actionText }}
                  </button>
                </div> -->
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- 页面加载遮罩 -->
    <div v-if="pageLoading" class="page-loading-overlay">
      <div class="page-loading-content">
        <div class="loading-animation">
          <div class="loading-circle"></div>
          <div class="loading-circle"></div>
          <div class="loading-circle"></div>
        </div>
        <h3>加载成长数据中...</h3>
        <p>正在为您准备个性化的学习报告</p>
        <div class="loading-progress">
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: loadingProgress + '%' }"></div>
          </div>
          <span class="progress-text">{{ loadingProgress }}%</span>
        </div>
      </div>
    </div>

    <!-- 消息提示 -->
    <div v-if="notification.show" class="notification" :class="notification.type">
      <i :class="notification.iconClass" class="notification-icon"></i>
      <span>{{ notification.message }}</span>
      <button class="close-btn" @click="notification.show = false">
        <i class="fas fa-times"></i>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'

// 基础状态
const pageLoading = ref(true)
const chartLoading = ref(false)
const knowledgeLoading = ref(false)
const loadingProgress = ref(0)
const selectedPeriod = ref('month')
const comparisonPeriod = ref('first-last')
const languageDetailPeriod = ref('month')
const wrongQuestionFilter = ref('all')
const selectedLanguage = ref('python')

// 粒子背景引用
const particlesBg = ref(null)

// 图表引用
const interviewChart = ref(null)
const radarBefore = ref(null)
const radarAfter = ref(null)

// 通知系统
const notification = reactive({
  show: false,
  type: 'success',
  message: '',
  iconClass: 'fas fa-check-circle'
})

// 时间筛选选项
const timePeriods = [
  { value: 'week', label: '最近一周', icon: 'fas fa-calendar-week' },
  { value: 'month', label: '最近一月', icon: 'fas fa-calendar-alt' },
  { value: 'quarter', label: '最近三月', icon: 'fas fa-calendar' },
  { value: 'year', label: '最近一年', icon: 'fas fa-calendar-check' }
]

const randomDateInRange = (startMonth, endMonth) => {
  const year = 2025
  const month = Math.floor(Math.random() * (endMonth - startMonth + 1)) + startMonth
  const day = Math.floor(Math.random() * 28) + 1 
  return new Date(year, month - 1, day)
}

// 统计数据
const totalInterviews = ref(15)
const totalQuestions = ref(342)
const studyDays = ref(45)
const currentStreak = ref(7)

// 编程语言统计
const pythonStats = reactive({
  total: 156,
  correct: 78
})

const javaStats = reactive({
  total: 89,
  correct: 65
})

const jsStats = reactive({
  total: 67,
  correct: 82
})

const algorithmStats = reactive({
  total: 30,
  correct: 45
})

// 面试趋势数据 - 不同时间段的数据
const interviewTrendData = {
  week: [
    { date: '周一', overall: 75, technical: 73, communication: 70 },
    { date: '周二', overall: 78, technical: 76, communication: 72 },
    { date: '周三', overall: 74, technical: 72, communication: 68 },
    { date: '周四', overall: 80, technical: 78, communication: 75 },
    { date: '周五', overall: 77, technical: 75, communication: 73 },
    { date: '周六', overall: 82, technical: 80, communication: 76 },
    { date: '周日', overall: 79, technical: 77, communication: 74 }
  ],
  month: [
    { date: '第1周', overall: 65, technical: 60, communication: 55 },
    { date: '第2周', overall: 68, technical: 65, communication: 58 },
    { date: '第3周', overall: 72, technical: 70, communication: 65 },
    { date: '第4周', overall: 69, technical: 67, communication: 62 },
    { date: '第5周', overall: 75, technical: 73, communication: 68 },
    { date: '第6周', overall: 78, technical: 76, communication: 72 }
  ],
  quarter: [
    { date: '1月', overall: 65, technical: 60, communication: 55 },
    { date: '2月', overall: 68, technical: 65, communication: 58 },
    { date: '3月', overall: 72, technical: 70, communication: 65 },
    { date: '4月', overall: 69, technical: 67, communication: 62 },
    { date: '5月', overall: 75, technical: 73, communication: 68 },
    { date: '6月', overall: 78, technical: 76, communication: 72 },
    { date: '7月', overall: 74, technical: 72, communication: 68 },
    { date: '8月', overall: 80, technical: 78, communication: 75 },
    { date: '9月', overall: 77, technical: 75, communication: 73 },
    { date: '10月', overall: 82, technical: 80, communication: 76 },
    { date: '11月', overall: 79, technical: 77, communication: 74 },
    { date: '12月', overall: 85, technical: 83, communication: 78 }
  ],
  year: [
    { date: '2021', overall: 58, technical: 55, communication: 50 },
    { date: '2022', overall: 65, technical: 62, communication: 58 },
    { date: '2023', overall: 72, technical: 70, communication: 65 },
    { date: '2024', overall: 78, technical: 76, communication: 72 }
  ]
}

// 面试能力数据
const topStrengths = ref([
  { name: '技术能力', score: 85 },
  { name: '逻辑思维', score: 82 },
  { name: '学习能力', score: 79 }
])

const topImprovements = ref([
  { name: '沟通表达', change: 15, percentage: 23 },
  { name: '问题解决', change: 12, percentage: 18 },
  { name: '团队协作', change: 8, percentage: 12 }
])

const topWeaknesses = ref([
  { name: '抗压能力', score: 58, suggestion: '多参加模拟面试练习' },
  { name: '创新思维', score: 62, suggestion: '尝试解决开放性问题' },
  { name: '领导力', score: 65, suggestion: '参与团队项目管理' }
])

// 各语言知识点数据
const knowledgePointsData = {
  python: [
    {
      name: '数据结构',
      category: '基础语法',
      currentScore: 85,
      change: 12,
      correct: 45,
      wrong: 8,
      avgTime: 120,
      suggestion: '继续保持，可以尝试更复杂的数据结构题目'
    },
    {
      name: '面向对象编程',
      category: '高级特性',
      currentScore: 72,
      change: 18,
      correct: 36,
      wrong: 14,
      avgTime: 180,
      suggestion: '多练习类的继承和多态相关题目'
    },
    {
      name: '异常处理',
      category: '错误处理',
      currentScore: 68,
      change: -5,
      correct: 27,
      wrong: 13,
      avgTime: 95,
      suggestion: '需要加强try-except语句的使用'
    },
    {
      name: '文件操作',
      category: '系统编程',
      currentScore: 79,
      change: 8,
      correct: 31,
      wrong: 8,
      avgTime: 110,
      suggestion: '掌握良好，可以学习更多文件格式处理'
    },
    {
      name: '正则表达式',
      category: '文本处理',
      currentScore: 56,
      change: 22,
      correct: 14,
      wrong: 11,
      avgTime: 200,
      suggestion: '进步明显，继续练习复杂模式匹配'
    },
    {
      name: '装饰器',
      category: '高级特性',
      currentScore: 45,
      change: 15,
      correct: 9,
      wrong: 11,
      avgTime: 250,
      suggestion: '理解装饰器原理，多做实际应用练习'
    }
  ],
  java: [
    {
      name: '集合框架',
      category: '核心API',
      currentScore: 78,
      change: 10,
      correct: 42,
      wrong: 12,
      avgTime: 140,
      suggestion: '掌握良好，可以深入学习并发集合'
    },
    {
      name: '多线程编程',
      category: '并发编程',
      currentScore: 65,
      change: 20,
      correct: 28,
      wrong: 15,
      avgTime: 220,
      suggestion: '进步显著，继续练习线程同步机制'
    },
    {
      name: 'JVM原理',
      category: '底层机制',
      currentScore: 52,
      change: 8,
      correct: 18,
      wrong: 17,
      avgTime: 280,
      suggestion: '需要加强内存管理和垃圾回收理解'
    },
    {
      name: 'Spring框架',
      category: '企业开发',
      currentScore: 71,
      change: 15,
      correct: 35,
      wrong: 14,
      avgTime: 190,
      suggestion: '继续深入学习Spring Boot和微服务'
    },
    {
      name: '设计模式',
      category: '软件设计',
      currentScore: 63,
      change: 12,
      correct: 25,
      wrong: 15,
      avgTime: 210,
      suggestion: '多练习常用设计模式的实际应用'
    }
  ],
  javascript: [
    {
      name: '闭包与作用域',
      category: '核心概念',
      currentScore: 82,
      change: 18,
      correct: 38,
      wrong: 8,
      avgTime: 130,
      suggestion: '掌握优秀，可以学习更高级的函数式编程'
    },
    {
      name: '异步编程',
      category: '异步处理',
      currentScore: 75,
      change: 22,
      correct: 32,
      wrong: 11,
      avgTime: 160,
      suggestion: 'Promise和async/await掌握良好，继续保持'
    },
    {
      name: 'DOM操作',
      category: '前端基础',
      currentScore: 88,
      change: 5,
      correct: 44,
      wrong: 6,
      avgTime: 90,
      suggestion: '基础扎实，可以学习现代框架的虚拟DOM'
    },
    {
      name: 'ES6+特性',
      category: '现代语法',
      currentScore: 79,
      change: 14,
      correct: 35,
      wrong: 9,
      avgTime: 115,
      suggestion: '继续学习最新的ES特性和语法糖'
    },
    {
      name: '模块化',
      category: '工程化',
      currentScore: 67,
      change: 16,
      correct: 28,
      wrong: 14,
      avgTime: 175,
      suggestion: '加强CommonJS、ES Module等模块系统理解'
    }
  ],
  algorithm: [
    {
      name: '排序算法',
      category: '基础算法',
      currentScore: 73,
      change: 8,
      correct: 22,
      wrong: 8,
      avgTime: 180,
      suggestion: '基础排序掌握良好，可以学习高级排序算法'
    },
    {
      name: '动态规划',
      category: '高级算法',
      currentScore: 45,
      change: 25,
      correct: 9,
      wrong: 11,
      avgTime: 320,
      suggestion: '进步明显，继续练习经典DP问题'
    },
    {
      name: '图算法',
      category: '图论',
      currentScore: 38,
      change: 12,
      correct: 6,
      wrong: 10,
      avgTime: 380,
      suggestion: '需要加强图的遍历和最短路径算法'
    },
    {
      name: '树结构',
      category: '数据结构',
      currentScore: 68,
      change: 15,
      correct: 19,
      wrong: 9,
      avgTime: 200,
      suggestion: '二叉树操作良好，可以学习平衡树'
    },
    {
      name: '贪心算法',
      category: '算法思想',
      currentScore: 55,
      change: 18,
      correct: 12,
      wrong: 10,
      avgTime: 240,
      suggestion: '理解贪心思想，多练习证明贪心策略正确性'
    }
  ]
}

// 当前显示的知识点
const currentKnowledgePoints = computed(() => {
  return knowledgePointsData[selectedLanguage.value] || []
})

// 热力图数据生成
const generateHeatmapData = () => {
  const data = []
  const year = new Date().getFullYear()
  const startDate = new Date(year, 4, 29) 
  const endDate = new Date(year, 7, 6)  

  const totalDays = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1
  const totalWeeks = Math.ceil(totalDays / 7)

  for (let week = 0; week < totalWeeks; week++) {
    const weekData = []
    for (let day = 0; day < 7; day++) {
      const currentDate = new Date(startDate)
      currentDate.setDate(startDate.getDate() + week * 7 + day)

      if (currentDate > endDate) break


      const isActive = Math.random() > 0.3 
      const count = isActive ? Math.floor(Math.random() * 15) + 1 : 0

      weekData.push({
        date: currentDate.toISOString().split('T')[0],
        count
      })
    }
    data.push(weekData)
  }

  return data
}

const heatmapData = ref(generateHeatmapData())
const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']

// 错题数据
const wrongQuestions = ref([
  {
    id: 1,
    type: 'python',
    title: 'Python列表推导式的高级用法',
    description: '使用列表推导式实现嵌套循环和条件筛选',
    tags: ['列表推导式', '循环', '条件语句'],
    wrongDate: randomDateInRange(5, 8),
    retryCount: 2,
    difficulty: '中等'
  },
  {
    id: 2,
    type: 'java',
    title: 'Java多线程同步机制',
    description: '理解synchronized关键字和Lock接口的使用场景',
    tags: ['多线程', '同步', 'synchronized'],
    wrongDate: randomDateInRange(5, 8),
    retryCount: 1,
    difficulty: '困难'
  },
  {
    id: 3,
    type: 'javascript',
    title: 'JavaScript闭包和作用域链',
    description: '深入理解闭包的工作原理和内存管理',
    tags: ['闭包', '作用域', '内存管理'],
    wrongDate: randomDateInRange(5, 8),
    retryCount: 3,
    difficulty: '中等'
  },
  {
    id: 4,
    type: 'algorithm',
    title: '动态规划解决背包问题',
    description: '使用动态规划算法解决0-1背包问题的变种',
    tags: ['动态规划', '背包问题', '优化'],
    wrongDate: randomDateInRange(5, 8),
    retryCount: 0,
    difficulty: '困难'
  }
])

// 个性化建议
const personalizedSuggestions = ref([
  {
    id: 1,
    type: 'interview',
    icon: 'fas fa-microphone',
    title: '加强面试表达能力',
    description: '根据您的面试表现，建议多练习技术问题的口头表达，可以尝试录制视频自我练习。',
    actionText: '开始练习'
  },
  {
    id: 2,
    type: 'coding',
    icon: 'fab fa-python',
    title: 'Python装饰器专项训练',
    description: '您在装饰器相关题目上还有提升空间，建议集中练习装饰器的各种应用场景。',
    actionText: '专项练习'
  },
  {
    id: 3,
    type: 'algorithm',
    icon: 'fas fa-project-diagram',
    title: '算法思维训练',
    description: '建议每天坚持做1-2道算法题，重点关注动态规划和图算法的理解。',
    actionText: '制定计划'
  },
  {
    id: 4,
    type: 'review',
    icon: 'fas fa-redo',
    title: '错题回顾计划',
    description: '您有4道错题还未完全掌握，建议制定错题回顾计划，定期复习。',
    actionText: '查看错题'
  }
])

// 计算属性
const filteredWrongQuestions = computed(() => {
  if (wrongQuestionFilter.value === 'all') {
    return wrongQuestions.value
  }
  return wrongQuestions.value.filter(q => q.type === wrongQuestionFilter.value)
})

// 方法
const showNotification = (message, type = 'success') => {
  notification.message = message
  notification.type = type
  notification.iconClass = type === 'success' ? 'fas fa-check-circle' : 
                           type === 'info' ? 'fas fa-info-circle' :
                           type === 'warning' ? 'fas fa-exclamation-triangle' :
                           'fas fa-exclamation-circle'
  notification.show = true
  setTimeout(() => {
    notification.show = false
  }, 3000)
}

const getHeatmapColor = (count) => {
  if (count === 0) return '#ebedf0'
  if (count <= 3) return '#c6e48b'
  if (count <= 6) return '#7bc96f'
  if (count <= 10) return '#239a3b'
  return '#196127'
}

const getComparisonTitle = (type) => {
  const titles = {
    'first-last': type === 'before' ? '首次面试' : '最近面试',
    'month-ago': type === 'before' ? '一个月前' : '现在',
    'quarter-ago': type === 'before' ? '三个月前' : '现在'
  }
  return titles[comparisonPeriod.value] || '对比数据'
}

const getComparisonScore = (type) => {
  const scores = {
    'first-last': type === 'before' ? 65 : 78,
    'month-ago': type === 'before' ? 72 : 78,
    'quarter-ago': type === 'before' ? 68 : 78
  }
  return scores[comparisonPeriod.value] || 0
}

const getImprovement = () => {
  const before = getComparisonScore('before')
  const after = getComparisonScore('after')
  return after - before
}

const getLanguageIcon = (language) => {
  const icons = {
    python: 'fab fa-python',
    java: 'fab fa-java',
    javascript: 'fab fa-js-square',
    algorithm: 'fas fa-project-diagram'
  }
  return icons[language] || 'fas fa-code'
}

const getLanguageName = (language) => {
  const names = {
    python: 'Python',
    java: 'Java',
    javascript: 'JavaScript',
    algorithm: '算法'
  }
  return names[language] || '编程语言'
}

const formatDate = (date) => {
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// 切换时间段
const changePeriod = async (period) => {
  if (period === selectedPeriod.value) return
  
  chartLoading.value = true
  selectedPeriod.value = period
  
  // 模拟加载延迟
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  chartLoading.value = false
  
  // 重新绘制图表
  setTimeout(() => {
    drawInterviewChart()
  }, 100)
  
  showNotification(`已切换到${timePeriods.find(p => p.value === period)?.label}视图`)
}

// 选择编程语言
const selectLanguage = async (language) => {
  if (language === selectedLanguage.value) return
  
  knowledgeLoading.value = true
  selectedLanguage.value = language
  
  // 模拟加载延迟
  await new Promise(resolve => setTimeout(resolve, 800))
  
  knowledgeLoading.value = false
  
  showNotification(`已切换到${getLanguageName(language)}知识点分析`)
}

// 图表绘制
const drawInterviewChart = () => {
  const canvas = interviewChart.value
  if (!canvas) return
  
  const ctx = canvas.getContext('2d')
  const width = canvas.width
  const height = canvas.height
  
  // 清空画布
  ctx.clearRect(0, 0, width, height)
  
  // 获取当前时间段的数据
  const data = interviewTrendData[selectedPeriod.value] || interviewTrendData.month
  
  // 绘制网格
  ctx.strokeStyle = '#e2e8f0'
  ctx.lineWidth = 1
  
  // 垂直网格线
  for (let i = 0; i <= data.length; i++) {
    const x = (width / data.length) * i
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, height)
    ctx.stroke()
  }
  
  // 水平网格线
  for (let i = 0; i <= 10; i++) {
    const y = (height / 10) * i
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(width, y)
    ctx.stroke()
  }
  
  // 绘制数据线
  const drawLine = (dataKey, color) => {
    ctx.strokeStyle = color
    ctx.lineWidth = 3
    ctx.beginPath()
    
    data.forEach((point, index) => {
      const x = (width / (data.length - 1)) * index
      const y = height - (point[dataKey] / 100) * height
      
      if (index === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    })
    
    ctx.stroke()
    
    // 绘制数据点
    ctx.fillStyle = color
    data.forEach((point, index) => {
      const x = (width / (data.length - 1)) * index
      const y = height - (point[dataKey] / 100) * height
      
      ctx.beginPath()
      ctx.arc(x, y, 4, 0, 2 * Math.PI)
      ctx.fill()
    })
  }
  
  drawLine('overall', '#667eea')
  drawLine('technical', '#43e97b')
  drawLine('communication', '#f093fb')
}

const drawRadarChart = (canvas, data) => {
  if (!canvas) return
  
  const ctx = canvas.getContext('2d')
  const width = canvas.width
  const height = canvas.height
  const centerX = width / 2
  const centerY = height / 2
  const radius = Math.min(width, height) / 2 - 40
  
  // 清空画布
  ctx.clearRect(0, 0, width, height)
  
  const abilities = ['技术能力', '沟通表达', '逻辑思维', '学习能力', '团队协作', '抗压能力']
  const scores = data || [75, 68, 82, 79, 65, 58]
  
  // 绘制背景网格
  ctx.strokeStyle = '#e2e8f0'
  ctx.lineWidth = 1
  
  // 绘制同心圆
  for (let i = 1; i <= 5; i++) {
    ctx.beginPath()
    ctx.arc(centerX, centerY, (radius / 5) * i, 0, 2 * Math.PI)
    ctx.stroke()
  }
  
  // 绘制轴线
  abilities.forEach((_, index) => {
    const angle = (2 * Math.PI / abilities.length) * index - Math.PI / 2
    const x = centerX + Math.cos(angle) * radius
    const y = centerY + Math.sin(angle) * radius
    
    ctx.beginPath()
    ctx.moveTo(centerX, centerY)
    ctx.lineTo(x, y)
    ctx.stroke()
  })
  
  // 绘制数据区域
  ctx.fillStyle = 'rgba(102, 126, 234, 0.2)'
  ctx.strokeStyle = '#667eea'
  ctx.lineWidth = 2
  ctx.beginPath()
  
  scores.forEach((score, index) => {
    const angle = (2 * Math.PI / abilities.length) * index - Math.PI / 2
    const distance = (score / 100) * radius
    const x = centerX + Math.cos(angle) * distance
    const y = centerY + Math.sin(angle) * distance
    
    if (index === 0) {
      ctx.moveTo(x, y)
    } else {
      ctx.lineTo(x, y)
    }
  })
  
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  
  // 绘制数据点
  ctx.fillStyle = '#667eea'
  scores.forEach((score, index) => {
    const angle = (2 * Math.PI / abilities.length) * index - Math.PI / 2
    const distance = (score / 100) * radius
    const x = centerX + Math.cos(angle) * distance
    const y = centerY + Math.sin(angle) * distance
    
    ctx.beginPath()
    ctx.arc(x, y, 4, 0, 2 * Math.PI)
    ctx.fill()
  })
}

// 初始化粒子背景
const initParticles = () => {
  if (!particlesBg.value) return
  
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  particlesBg.value.appendChild(canvas)
  
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  
  const particles = []
  const particleCount = 50
  
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.2
    })
  }
  
  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    particles.forEach(particle => {
      particle.x += particle.vx
      particle.y += particle.vy
      
      if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
      if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1
      
      ctx.beginPath()
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(102, 126, 234, ${particle.opacity})`
      ctx.fill()
    })
    
    requestAnimationFrame(animate)
  }
  
  animate()
}

// 页面加载动画
const simulatePageLoading = () => {
  const duration = 2500 // 2.5秒加载时间
  const interval = 50 // 每50ms更新一次
  const increment = (100 * interval) / duration
  
  const timer = setInterval(() => {
    loadingProgress.value += increment
    
    if (loadingProgress.value >= 100) {
      loadingProgress.value = 100
      clearInterval(timer)
      
      setTimeout(() => {
        pageLoading.value = false
      }, 300)
    }
  }, interval)
}

// 事件处理
const goToHome = () => {
  showNotification('返回主页功能')
}

const goToInterview = () => {
  showNotification('跳转到AI面试页面')
}

const goToQuestionBank = () => {
  showNotification('跳转到题库练习页面')
}

const exportInterviewData = () => {
  showNotification('导出面试数据功能')
}

const exportQuestionData = () => {
  showNotification('导出刷题数据功能')
}

const reviewQuestion = (question) => {
  showNotification(`查看题目：${question.title}`)
}

const practiceQuestion = (question) => {
  showNotification(`重做题目：${question.title}`)
}

const applySuggestion = (suggestion) => {
  showNotification(`应用建议：${suggestion.title}`)
}

// 生命周期
onMounted(async () => {
  // 开始页面加载动画
  simulatePageLoading()
  
  await nextTick()
  initParticles()
  
  // 等待页面加载完成后再绘制图表
  setTimeout(() => {
    if (!pageLoading.value) {
      drawInterviewChart()
      drawRadarChart(radarBefore.value, [65, 55, 70, 68, 60, 50])
      drawRadarChart(radarAfter.value, [78, 72, 82, 79, 65, 58])
    }
  }, 3000)
  
  window.addEventListener('resize', initParticles)
})

onUnmounted(() => {
  window.removeEventListener('resize', initParticles)
})

// 监听页面加载状态变化
watch(pageLoading, (newVal) => {
  if (!newVal) {
    // 页面加载完成后绘制图表
    setTimeout(() => {
      drawInterviewChart()
      drawRadarChart(radarBefore.value, [65, 55, 70, 68, 60, 50])
      drawRadarChart(radarAfter.value, [78, 72, 82, 79, 65, 58])
    }, 100)
  }
})
</script>

<style scoped>
/* 引入FontAwesome */
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css');

/* 全局样式 */
* {
  box-sizing: border-box;
}

.growth-track-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #bea3f1 0%, #8c4eff 100%);
  position: relative;
  overflow-x: hidden;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* 粒子背景 */
.particles-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.particles-bg canvas {
  width: 100%;
  height: 100%;
}

/* 导航栏 */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  z-index: 100;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  font-size: 32px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.logo-text {
  font-size: 24px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-menu {
  display: flex;
  gap: 16px;
}

.nav-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: transparent;
  border: 2px solid #8c4eff;
  border-radius: 25px;
  color: #8c4eff;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.nav-btn:hover {
  background: #8c4eff;
  color: white;
  transform: translateY(-2px);
}

/* 主要内容 */
.main-content {
  position: relative;
  z-index: 1;
  padding-top: 70px;
}

/* 页面标题 */
.hero-section {
  padding: 60px 0;
  text-align: center;
  color: white;
}

.hero-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.hero-title {
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.growth-icon {
  font-size: 3rem;
  color: #43e97b;
  animation: grow 2s ease-in-out infinite;
}

@keyframes grow {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.hero-subtitle {
  font-size: 1.25rem;
  margin-bottom: 40px;
  opacity: 0.9;
}

.growth-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  max-width: 1000px;
  margin: 0 auto;
}

.stat-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  background: rgba(255, 255, 255, 0.15);
}

.stat-icon {
  font-size: 32px;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  color: #43e97b;
}

.stat-content {
  flex: 1;
}

.stat-number {
  font-size: 2rem;
  font-weight: 700;
  color: white;
  line-height: 1;
}

.stat-label {
  font-size: 0.9rem;
  opacity: 0.8;
  margin-top: 4px;
}

/* 筛选器 */
.filter-section {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: 20px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.filter-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.filter-tabs {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.filter-tab {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 25px;
  color: #4a5568;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-tab:hover {
  border-color: #8c4eff;
  color: #8c4eff;

}

.filter-tab.active {
  background: #8c4eff;
  border-color: #8c4eff;
  color: white;
}

/* 通用区域样式 */
.section-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.section-icon {
  font-size: 24px;
  color: #667eea;
}

.section-title h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #2d3748;
}

.section-actions {
  display: flex;
  gap: 12px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: #8c4eff;
  border: none;
  border-radius: 25px;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-btn:hover {
  background: #5a67d8;
  transform: translateY(-2px);
}

.action-btn.small {
  padding: 6px 12px;
  font-size: 14px;
}

/* 面试进步区域 */
.interview-progress-section {
  background: #f7fafc;
  padding: 60px 0;
}

/* 图表容器 */
.chart-container {
  background: white;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  margin-bottom: 32px;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.chart-header h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2d3748;
}

.chart-legend {
  display: flex;
  gap: 24px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #4a5568;
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 2px;
}

.chart-content {
  width: 100%;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chart-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  color: #718096;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #e2e8f0;
  border-top: 4px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 雷达图对比 */
.radar-comparison {
  background: white;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  margin-bottom: 32px;
}

.comparison-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.comparison-header h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2d3748;
}

.period-select {
  padding: 8px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  background: white;
  color: #4a5568;
  font-weight: 500;
  cursor: pointer;
}

.period-select:focus {
  outline: none;
  border-color: #667eea;
}

.radar-charts {
  display: flex;
  align-items: center;
  justify-content: space-around;
  gap: 32px;
}

.radar-chart-item {
  text-align: center;
}

.radar-chart-item h4 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 16px;
}

.radar-score {
  font-size: 1.5rem;
  font-weight: 700;
  color: #667eea;
  margin-top: 16px;
}

.radar-arrow {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #43e97b;
}

.radar-arrow i {
  font-size: 32px;
}

.improvement {
  font-size: 14px;
  font-weight: 600;
  background: #43e97b;
  color: white;
  padding: 4px 12px;
  border-radius: 12px;
}

/* 表现分析 */
.performance-analysis {
  background: white;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.performance-analysis h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 24px;
}

.analysis-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 24px;
}

.analysis-card {
  border-radius: 16px;
  padding: 24px;
  border: 2px solid transparent;
}

.analysis-card.strength {
  background: linear-gradient(135deg, #e6fffa, #f0fff4);
  border-color: #43e97b;
}

.analysis-card.improvement {
  background: linear-gradient(135deg, #e6f3ff, #f0f9ff);
  border-color: #667eea;
}

.analysis-card.weakness {
  background: linear-gradient(135deg, #fff5f5, #fef5e7);
  border-color: #f093fb;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.card-header i {
  font-size: 20px;
}

.strength .card-header i {
  color: #43e97b;
}

.improvement .card-header i {
  color: #667eea;
}

.weakness .card-header i {
  color: #f093fb;
}

.card-header h4 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #2d3748;
}

.ability-list, .improvement-list, .weakness-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ability-item, .improvement-item, .weakness-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.ability-info, .improvement-info, .weakness-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ability-name, .improvement-name, .weakness-name {
  font-weight: 600;
  color: #2d3748;
}

.ability-score, .improvement-change {
  font-size: 14px;
  font-weight: 600;
  color: #43e97b;
}

.ability-progress {
  width: 100px;
}

.progress-bar {
  width: 100%;
  height: 6px;
  background: #e2e8f0;
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #43e97b;
  border-radius: 3px;
  transition: width 0.5s ease;
}

.improvement-trend {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #43e97b;
  font-size: 14px;
  font-weight: 600;
}

.weakness-suggestion {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #718096;
  margin-top: 4px;
}

.weakness-suggestion i {
  color: #f093fb;
}

/* 题库进步区域 */
.question-progress-section {
  background: white;
  padding: 60px 0;
}

/* 刷题统计概览 */
.question-overview {
  margin-bottom: 40px;
}

.overview-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.overview-card {
  background: white;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 2px solid #f7fafc;
  transition: all 0.3s ease;
  position: relative;
  cursor: pointer;
}

.overview-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.overview-card.active {
  border-color: #667eea;
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.2);
}

.card-icon {
  width: 60px;
  height: 60px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  margin-bottom: 16px;
}

.card-icon.python {
  background: linear-gradient(135deg, #3776ab, #4b8bbe);
  color: white;
}

.card-icon.java {
  background: linear-gradient(135deg, #f89820, #ed8b00);
  color: white;
}

.card-icon.javascript {
  background: linear-gradient(135deg, #f7df1e, #f0db4f);
  color: #323330;
}

.card-icon.algorithm {
  background: linear-gradient(135deg, #8b5cf6, #a78bfa);
  color: white;
}

.card-content h4 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 16px;
}

.card-stats {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
}

.stat-item {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
}

.stat-label {
  font-size: 12px;
  color: #718096;
  margin-top: 4px;
}

.progress-ring {
  position: absolute;
  top: 24px;
  right: 24px;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ring-text {
  position: absolute;
  font-size: 12px;
  font-weight: 700;
  color: #2d3748;
}

/* 动态知识点详情 */
.language-progress-detail {
  background: white;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  margin-bottom: 32px;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.detail-header h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2d3748;
  display: flex;
  align-items: center;
  gap: 12px;
}

.detail-filter {
  display: flex;
  gap: 12px;
}

.knowledge-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  color: #718096;
  padding: 60px 0;
}

.knowledge-points {
  display: grid;
  gap: 24px;
}

.knowledge-point-card {
  background: #f7fafc;
  border-radius: 16px;
  padding: 24px;
  border: 2px solid #e2e8f0;
  transition: all 0.3s ease;
}

.knowledge-point-card:hover {
  border-color: #667eea;
  background: #edf2f7;
}

.point-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}

.point-info h4 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 4px;
}

.point-category {
  font-size: 12px;
  color: #718096;
  background: #e2e8f0;
  padding: 2px 8px;
  border-radius: 8px;
}

.point-score {
  display: flex;
  align-items: center;
  gap: 12px;
}

.current-score {
  font-size: 1.5rem;
  font-weight: 700;
  color: #667eea;
}

.score-change {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 8px;
}

.score-change.positive {
  color: #43e97b;
  background: #f0fff4;
}

.score-change.negative {
  color: #f5576c;
  background: #fff5f5;
}

.point-progress {
  margin-bottom: 16px;
}

.progress-track {
  width: 100%;
  height: 8px;
  background: #e2e8f0;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
}

.progress-track .progress-fill {
  height: 100%;
  background: linear-gradient(to right, #667eea, #764ba2);
  border-radius: 4px;
  transition: width 0.8s ease;
}

.progress-labels {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #718096;
}

.point-details {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.detail-stats {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.stat {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #4a5568;
}

.stat i {
  font-size: 12px;
}

.stat i.fa-check-circle {
  color: #43e97b;
}

.stat i.fa-times-circle {
  color: #f5576c;
}

.stat i.fa-clock {
  color: #667eea;
}

.point-suggestion {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #718096;
  background: white;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  max-width: 400px;
}

.point-suggestion i {
  color: #f093fb;
  font-size: 12px;
}

/* 热力图 */
.heatmap-container {
  background: white;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  margin-bottom: 32px;
}

.heatmap-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.heatmap-header h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2d3748;
}

.heatmap-legend {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #718096;
}

.legend-colors {
  display: flex;
  gap: 2px;
}

.color-box {
  width: 12px;
  height: 12px;
  border-radius: 2px;
}

.heatmap-content {
  position: relative;
}

.heatmap-grid {
  display: flex;
  gap: 2px;
  overflow-x: auto;
  padding-bottom: 20px;
}

.heatmap-week {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.heatmap-day {
  width: 12px;
  height: 12px;
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.heatmap-day:hover {
  transform: scale(1.2);
  border: 1px solid #2d3748;
}

.heatmap-months {
  display: flex;
  gap: 20px;
  justify-content: flex-start;
  padding-left: 4px;
}

/* 错题本 */
.wrong-questions {
  background: white;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.wrong-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.wrong-header h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2d3748;
  display: flex;
  align-items: center;
  gap: 12px;
}

.wrong-header i {
  color: #f5576c;
}

.wrong-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.wrong-question-card {
  background: #f7fafc;
  border-radius: 16px;
  padding: 20px;
  border: 2px solid #e2e8f0;
  transition: all 0.3s ease;
}

.wrong-question-card:hover {
  border-color: #f5576c;
  background: #fef5f5;
}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.question-info {
  flex: 1;
}

.question-type {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 8px;
}

.question-type.python {
  background: #3776ab;
  color: white;
}

.question-type.java {
  background: #f89820;
  color: white;
}

.question-type.javascript {
  background: #f7df1e;
  color: #323330;
}

.question-type.algorithm {
  background: #8b5cf6;
  color: white;
}

.question-info h4 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #2d3748;
}

.question-actions {
  display: flex;
  gap: 8px;
}

.question-content {
  margin-bottom: 16px;
}

.question-desc {
  color: #4a5568;
  line-height: 1.6;
  margin-bottom: 12px;
}

.question-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  background: #e2e8f0;
  color: #4a5568;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
}

.question-stats {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}

.question-stats .stat {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #718096;
}

/* 学习建议 */
.suggestions-section {
  background: #f7fafc;
  padding: 60px 0;
}

.suggestions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.suggestion-card {
  background: white;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 2px solid transparent;
  transition: all 0.3s ease;
  display: flex;
  gap: 16px;
}

.suggestion-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.suggestion-card.interview {
  border-color: #667eea;
}

.suggestion-card.coding {
  border-color: #3776ab;
}

.suggestion-card.algorithm {
  border-color: #8b5cf6;
}

.suggestion-card.review {
  border-color: #f5576c;
}

.suggestion-icon {
  width: 60px;
  height: 60px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.suggestion-icon.interview {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}

.suggestion-icon.coding {
  background: linear-gradient(135deg, #3776ab, #4b8bbe);
  color: white;
}

.suggestion-icon.algorithm {
  background: linear-gradient(135deg, #8b5cf6, #a78bfa);
  color: white;
}

.suggestion-icon.review {
  background: linear-gradient(135deg, #f5576c, #f093fb);
  color: white;
}

.suggestion-content {
  flex: 1;
}

.suggestion-content h4 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 8px;
}

.suggestion-content p {
  color: #4a5568;
  line-height: 1.6;
  margin-bottom: 16px;
}

.suggestion-btn {
  background: #667eea;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.suggestion-btn:hover {
  background: #5a67d8;
  transform: translateY(-1px);
}

/* 页面加载遮罩 */
.page-loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}

.page-loading-content {
  text-align: center;
  color: white;
  max-width: 400px;
  padding: 0 20px;
}

.loading-animation {
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-bottom: 32px;
}

.loading-circle {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: white;
  animation: bounce 1.4s ease-in-out infinite both;
}

.loading-circle:nth-child(1) { animation-delay: -0.32s; }
.loading-circle:nth-child(2) { animation-delay: -0.16s; }

@keyframes bounce {
  0%, 80%, 100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
}

.page-loading-content h3 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 16px;
}

.page-loading-content p {
  font-size: 1.125rem;
  opacity: 0.9;
  margin-bottom: 32px;
}

.loading-progress {
  width: 100%;
  max-width: 300px;
  margin: 0 auto;
}

.loading-progress .progress-bar {
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 12px;
}

.loading-progress .progress-fill {
  height: 100%;
  background: white;
  border-radius: 4px;
  transition: width 0.3s ease;
}

.progress-text {
  font-size: 14px;
  opacity: 0.8;
}

/* 消息提示 */
.notification {
  position: fixed;
  top: 100px;
  right: 20px;
  background: white;
  border-radius: 12px;
  padding: 16px 20px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 1000;
  min-width: 300px;
  border-left: 4px solid #43e97b;
  animation: slideIn 0.3s ease;
}

.notification.success {
  border-left-color: #43e97b;
}

.notification.info {
  border-left-color: #667eea;
}

.notification.warning {
  border-left-color: #f0ad4e;
}

.notification.error {
  border-left-color: #f5576c;
}

.notification-icon {
  font-size: 20px;
}

.notification.success .notification-icon {
  color: #43e97b;
}

.notification.info .notification-icon {
  color: #667eea;
}

.notification.warning .notification-icon {
  color: #f0ad4e;
}

.notification.error .notification-icon {
  color: #f5576c;
}

.notification span {
  flex: 1;
  color: #2d3748;
  font-weight: 500;
}

.close-btn {
  background: none;
  border: none;
  color: #718096;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: #f7fafc;
  color: #2d3748;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .growth-stats {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .overview-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .radar-charts {
    flex-direction: column;
    gap: 24px;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
    flex-direction: column;
    gap: 8px;
  }
  
  .growth-stats {
    grid-template-columns: 1fr;
  }
  
  .filter-tabs {
    flex-direction: column;
    align-items: center;
  }
  
  .section-header {
    flex-direction: column;
    gap: 16px;
    align-items: flex-start;
  }
  
  .analysis-grid {
    grid-template-columns: 1fr;
  }
  
  .overview-grid {
    grid-template-columns: 1fr;
  }
  
  .suggestions-grid {
    grid-template-columns: 1fr;
  }
  
  .nav-menu {
    flex-direction: column;
    gap: 8px;
  }
  
  .nav-btn {
    padding: 8px 16px;
    font-size: 14px;
  }
}

@media (max-width: 480px) {
  .stat-card {
    padding: 16px;
  }
  
  .chart-container,
  .radar-comparison,
  .performance-analysis,
  .language-progress-detail,
  .heatmap-container,
  .wrong-questions {
    padding: 20px;
  }
  
  .suggestion-card {
    flex-direction: column;
    text-align: center;
  }
  
  .page-loading-content h3 {
    font-size: 1.5rem;
  }
  
  .page-loading-content p {
    font-size: 1rem;
  }
}
</style>
