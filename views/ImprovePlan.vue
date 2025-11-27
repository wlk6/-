<template>
  <div class="improvement-plan-app">
     导航栏 
    <nav class="navbar">
      <div class="nav-container">
        <div class="logo">
          <i class="fas fa-chart-line logo-icon"></i>
          <span class="logo-text">AI提升计划</span>
        </div>
        <div class="nav-menu">
          <button class="nav-btn" @click="goToHome">
            <i class="fas fa-home"></i>
            回到主页
          </button>
          <button class="nav-btn" @click="goToInterview">
            <i class="fas fa-microphone"></i>
            开始面试
          </button>
        </div>
      </div>
    </nav>

    <main class="main-content">
      <section v-if="currentStep === 'upload'" class="upload-stage">
        <div class="upload-container">
          <div class="upload-header">
            <h1 class="page-title">智能提升计划生成器</h1>
            <p class="page-subtitle">上传您的面试报告，AI将为您生成个性化的能力提升计划</p>
          </div>

          <div class="upload-section">
            <div class="upload-card">
              <div class="upload-area" :class="{ 'drag-over': isDragOver }" @drop="handleDrop" @dragover.prevent @dragenter.prevent="isDragOver = true" @dragleave.prevent="isDragOver = false">
                <div class="upload-icon">
                  <i class="fas fa-cloud-upload-alt"></i>
                </div>
                <h3>上传面试报告</h3>
                <p>拖拽文件到此处或点击选择文件</p>
                <p class="upload-hint">支持 PDF、DOC、DOCX 格式，最大 10MB</p>
                <input type="file" ref="fileInput" @change="handleFileSelect" accept=".pdf,.doc,.docx" style="display: none;">
                <button class="upload-btn" @click="$refs.fileInput.click()">
                  <i class="fas fa-folder-open"></i>
                  选择文件
                </button>
              </div>

               已上传文件显示 
              <div v-if="uploadedFile" class="uploaded-file">
                <div class="file-info">
                  <div class="file-icon">
                    <i class="fas fa-file-pdf"></i>
                  </div>
                  <div class="file-details">
                    <h4>{{ uploadedFile.name }}</h4>
                    <p>{{ formatFileSize(uploadedFile.size) }}</p>
                  </div>
                  <button class="remove-btn" @click="removeFile">
                    <i class="fas fa-times"></i>
                  </button>
                </div>
              </div>

               生成按钮 
              <div class="generate-section">
                <button class="generate-btn" :disabled="!uploadedFile || isGenerating" @click="generatePlan">
                  <div v-if="isGenerating" class="loading-spinner"></div>
                  <i v-else class="fas fa-magic"></i>
                  {{ isGenerating ? '正在生成中...' : '生成提升计划' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section v-if="currentStep === 'plan'" class="plan-stage">
        <div class="plan-container">
          <div class="plan-header">
            <button class="back-btn" @click="goBack">
              <i class="fas fa-arrow-left"></i>
              重新上传
            </button>
            <div class="plan-title">
              <h1>个性化提升计划</h1>
              <p>基于您的面试表现，AI为您量身定制的能力提升方案</p>
            </div>
            <div class="plan-actions">
              <button class="action-btn secondary" @click="downloadPlan">
                <i class="fas fa-download"></i>
                下载计划
              </button>
              <button class="action-btn primary" @click="sharePlan">
                <i class="fas fa-share-alt"></i>
                分享计划
              </button>
            </div>
          </div>
          <div class="assessment-overview">
            <div class="score-card">
              <div class="score-circle">
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <defs>
                    <linearGradient id="scoreGradient" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stop-color="#667eea" />
                      <stop offset="100%" stop-color="#43e97b" />
                    </linearGradient>
                  </defs>
                  <circle cx="60" cy="60" r="50" stroke="#e2e8f0" stroke-width="8" fill="none" />
                  <circle
                    cx="60" cy="60" r="50"
                    stroke="url(#scoreGradient)"
                    stroke-width="8"
                    fill="none"
                    :stroke-dasharray="Math.PI * 2 * 50"
                    :stroke-dashoffset="Math.PI * 2 * 50 * (1 - reportData.overallScore / 100)"
                    stroke-linecap="round"
                    transform="rotate(-90 60 60)"
                    style="transition: stroke-dashoffset 0.8s ease;"
                  />
                  <text x="60" y="65" text-anchor="middle" font-size="24" fill="#2d3748" font-weight="bold">{{ reportData.overallScore }}</text>
                </svg>
              </div>
              <div class="score-info">
                <h3>总体得分</h3>
                <p class="score-level">{{ getScoreLevel(reportData.overallScore) }}</p>
                <p class="score-desc">{{ getScoreDescription(reportData.overallScore) }}</p>
              </div>
            </div>

            <div class="abilities-overview">
              <h3>能力维度分析</h3>
              <div class="abilities-grid">
                <div v-for="ability in reportData.abilities" :key="ability.name" class="ability-item">
                  <div class="ability-icon">
                    <i :class="getAbilityIcon(ability.name)"></i>
                  </div>
                  <div class="ability-info">
                    <h4>{{ ability.displayName }}</h4>
                    <div class="ability-score" :class="getScoreClass(ability.score)">
                      {{ ability.score }}分
                    </div>
                    <div class="ability-progress">
                      <div class="progress-bar">
                        <div class="progress-fill" :style="{ width: (ability.score / 10) * 100 + '%' }"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="improvement-sections">
            <h2 class="section-title">
              <i class="fas fa-rocket"></i>
              详细提升计划
            </h2> 
            <div v-for="plan in improvementPlans" :key="plan.ability" class="improvement-plan">
              <div class="plan-header-card">
                <div class="plan-icon">
                  <i :class="getAbilityIcon(plan.ability)"></i>
                </div>
                <div class="plan-info">
                  <h3>{{ plan.displayName }}</h3>
                  <p class="plan-priority">{{ plan.priority }}</p>
                  <div class="plan-score">
                    <span class="current-score">当前：{{ plan.currentScore }}分</span>
                    <i class="fas fa-arrow-right"></i>
                    <span class="target-score">目标：{{ plan.targetScore }}分</span>
                  </div>
                </div>
                <div class="plan-status">
                  <div class="status-badge" :class="plan.priority.toLowerCase()">
                    {{ plan.priority }}
                  </div>
                </div>
              </div>

              <div class="plan-content">
                <div class="analysis-section">
                  <h4>
                    <i class="fas fa-search"></i>
                    问题分析
                  </h4>
                  <div class="analysis-content">
                    <p>{{ plan.analysis }}</p>
                    <div class="key-issues">
                      <h5>关键问题：</h5>
                      <ul>
                        <li v-for="issue in plan.keyIssues" :key="issue">{{ issue }}</li>
                      </ul>
                    </div>
                  </div>
                </div> 
                <div class="solution-section">
                  <h4>
                    <i class="fas fa-lightbulb"></i>
                    提升方案
                  </h4>
                  <div class="solutions-grid">
                    <div v-for="solution in plan.solutions" :key="solution.title" class="solution-card">
                      <div class="solution-header">
                        <div class="solution-icon">
                          <i :class="solution.icon"></i>
                        </div>
                        <h5>{{ solution.title }}</h5>
                      </div>
                      <p class="solution-desc">{{ solution.description }}</p>
                      <div class="solution-steps">
                        <h6>具体步骤：</h6>
                        <ol>
                          <li v-for="step in solution.steps" :key="step">{{ step }}</li>
                        </ol>
                      </div>
                      <div class="solution-timeline">
                        <i class="fas fa-clock"></i>
                        <span>预计时间：{{ solution.timeline }}</span>
                      </div>
                    </div>
                  </div>
                </div> 
                <div class="resources-section">
                  <h4>
                    <i class="fas fa-book"></i>
                    推荐资源
                  </h4>
                  <div class="resources-grid">
                    <div v-for="resource in plan.resources" :key="resource.title" class="resource-card">
                      <div class="resource-type">
                        <i :class="resource.typeIcon"></i>
                        <span>{{ resource.type }}</span>
                      </div>
                      <h5>{{ resource.title }}</h5>
                      <p>{{ resource.description }}</p>
                      <div class="resource-meta">
                        <span class="difficulty" :class="resource.difficulty.toLowerCase()">
                          {{ resource.difficulty }}
                        </span>
                        <span class="duration">{{ resource.duration }}</span>
                      </div>
                      <a :href="resource.url" target="_blank" class="resource-link">
                        <i class="fas fa-external-link-alt"></i>
                        查看资源
                      </a>
                    </div>
                  </div>
                </div>
                <div class="practice-section">
                  <h4>
                    <i class="fas fa-dumbbell"></i>
                    练习建议
                  </h4>
                  <div class="practice-timeline">
                    <div v-for="(week, index) in plan.practiceSchedule" :key="index" class="timeline-item">
                      <div class="timeline-marker">
                        <span>第{{ index + 1 }}周</span>
                      </div>
                      <div class="timeline-content">
                        <h5>{{ week.focus }}</h5>
                        <ul>
                          <li v-for="task in week.tasks" :key="task">{{ task }}</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="multimodal-section">
            <h2 class="section-title">
              <i class="fas fa-chart-bar"></i>
              多模态表现分析
            </h2>

            <div class="multimodal-grid">
              <div class="analysis-card">
                <div class="card-header">
                  <i class="fas fa-volume-up"></i>
                  <h3>语音表现分析</h3>
                </div>
                <div class="metrics-grid">
                  <div class="metric-item">
                    <div class="metric-value">{{ audioAnalysis.speed }}</div>
                    <div class="metric-label">语速 (字/秒)</div>
                    <div class="metric-status" :class="audioAnalysis.speedStatus">
                      {{ audioAnalysis.speedFeedback }}
                    </div>
                  </div>
                  <div class="metric-item">
                    <div class="metric-value">{{ audioAnalysis.clarity }}</div>
                    <div class="metric-label">清晰度</div>
                    <div class="metric-status good">良好</div>
                  </div>
                  <div class="metric-item">
                    <div class="metric-value">{{ audioAnalysis.pitch }}Hz</div>
                    <div class="metric-label">平均音高</div>
                    <div class="metric-status good">正常</div>
                  </div>
                  <div class="metric-item">
                    <div class="metric-value">{{ audioAnalysis.fillers }}</div>
                    <div class="metric-label">填充词</div>
                    <div class="metric-status excellent">优秀</div>
                  </div>
                </div>
                <div class="improvement-tips">
                  <h4>改进建议：</h4>
                  <ul>
                    <li>适当提升语速至6-7字/秒，增强表达节奏感</li>
                    <li>练习深呼吸，保持语调的自然起伏</li>
                    <li>录制自己的回答并反复听取，改善语音表达</li>
                  </ul>
                </div>
              </div>

              <div class="analysis-card">
                <div class="card-header">
                  <i class="fas fa-video"></i>
                  <h3>视觉表现分析</h3>
                </div>
                <div class="metrics-grid">
                  <div class="metric-item">
                    <div class="metric-value">{{ videoAnalysis.smile }}%</div>
                    <div class="metric-label">微笑率</div>
                    <div class="metric-status warning">需改善</div>
                  </div>
                  <div class="metric-item">
                    <div class="metric-value">{{ videoAnalysis.gesture }}%</div>
                    <div class="metric-label">手势率</div>
                    <div class="metric-status poor">待提升</div>
                  </div>
                  <div class="metric-item">
                    <div class="metric-value">{{ videoAnalysis.stability }}</div>
                    <div class="metric-label">头部稳定性</div>
                    <div class="metric-status good">良好</div>
                  </div>
                  <div class="metric-item">
                    <div class="metric-value">{{ videoAnalysis.eyeContact }}%</div>
                    <div class="metric-label">眼神交流</div>
                    <div class="metric-status excellent">优秀</div>
                  </div>
                </div>
                <div class="improvement-tips">
                  <h4>改进建议：</h4>
                  <ul>
                    <li>增加自然的手势表达，配合语言内容</li>
                    <li>适当增加微笑，展现积极的面试态度</li>
                    <li>练习镜前表达，提升整体形象气质</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div class="learning-path-section">
            <h2 class="section-title">
              <i class="fas fa-route"></i>
              30天学习路径规划
            </h2>

            <div class="learning-timeline">
              <div v-for="(phase, index) in learningPath" :key="index" class="phase-card">
                <div class="phase-header">
                  <div class="phase-number">{{ index + 1 }}</div>
                  <div class="phase-info">
                    <h3>{{ phase.title }}</h3>
                    <p>{{ phase.duration }}</p>
                  </div>
                </div>
                <div class="phase-content">
                  <div class="phase-goals">
                    <h4>学习目标：</h4>
                    <ul>
                      <li v-for="goal in phase.goals" :key="goal">{{ goal }}</li>
                    </ul>
                  </div>
                  <div class="phase-activities">
                    <h4>主要活动：</h4>
                    <div class="activities-grid">
                      <div v-for="activity in phase.activities" :key="activity.name" class="activity-item">
                        <i :class="activity.icon"></i>
                        <span>{{ activity.name }}</span>
                        <div class="activity-time">{{ activity.time }}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
    <div v-if="isGenerating" class="loading-overlay">
      <div class="loading-content">
        <div class="loading-animation">
          <div class="loading-circle"></div>
          <div class="loading-circle"></div>
          <div class="loading-circle"></div>
        </div>
        <h3>AI正在分析您的面试报告</h3>
        <p>{{ loadingMessage }}</p>
        <div class="loading-progress">
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: loadingProgress + '%' }"></div>
          </div>
          <span class="progress-text">{{ loadingProgress }}%</span>
        </div>
      </div>
    </div>
 
    <div v-if="notification.show" class="notification" :class="notification.type">
      <i :class="notification.iconClass" class="notification-icon"></i>
      <span>{{ notification.message }}</span>
      <button class="close-btn" @click="notification.show = false">
        <i class="fas fa-times"></i>
      </button>
    </div>
  </div>
</template>

<script>
import { ref, reactive, computed, onMounted } from 'vue'

export default {
  name: 'ImprovementPlan',
  setup() {
    // 基础状态
    const currentStep = ref('upload')
    const isGenerating = ref(false)
    const loadingProgress = ref(0)
    const loadingMessage = ref('正在解析报告内容...')
    const isDragOver = ref(false)
    const uploadedFile = ref(null)
    const fileInput = ref(null)

    // 通知系统
    const notification = reactive({
      show: false,
      type: 'success',
      message: '',
      iconClass: 'fas fa-check-circle'
    })

    // 模拟面试报告数据
    const reportData = reactive({
      overallScore: 18,
      abilities: [
        { name: 'match', displayName: '技能匹配', score: 0 },
        { name: 'adaptability', displayName: '应变抗压', score: 0 },
        { name: 'clarity', displayName: '语言表达', score: 4.2 },
        { name: 'innovation', displayName: '创新能力', score: 0 },
        { name: 'structure', displayName: '逻辑思维', score: 3.5 },
        { name: 'knowledge', displayName: '专业知识', score: 0 }
      ]
    })

    // 音频分析数据
    const audioAnalysis = reactive({
      speed: 5.4,
      speedStatus: 'warning',
      speedFeedback: '偏慢',
      clarity: 7.9,
      pitch: 860.26,
      fillers: 0,
      duration: 267.5
    })

    // 视频分析数据
    const videoAnalysis = reactive({
      smile: 25,
      gesture: 0,
      stability: 7,
      eyeContact: 100
    })

    // 提升计划数据
    const improvementPlans = ref([
      {
        ability: 'knowledge',
        displayName: '专业知识',
        priority: '紧急',
        currentScore: 0,
        targetScore: 7,
        analysis: '在Python相关技术问题中表现较弱，缺乏对核心概念的深入理解，需要系统性地补强基础知识。',
        keyIssues: [
          'Python字典操作方法不熟悉',
          '异步IO概念理解模糊',
          '缺乏实际项目经验分享',
          '技术术语使用不准确'
        ],
        solutions: [
          {
            title: '系统学习Python核心知识',
            icon: 'fas fa-book',
            description: '通过官方文档和权威教程，建立完整的Python知识体系',
            steps: [
              '每天学习Python官方文档1-2小时',
              '完成Python核心语法练习题',
              '总结常用数据结构和算法',
              '建立个人技术笔记库'
            ],
            timeline: '2-3周'
          },
          {
            title: '实战项目练习',
            icon: 'fas fa-code',
            description: '通过实际项目加深对Python技术栈的理解',
            steps: [
              '选择3-5个不同难度的项目',
              '使用不同的Python框架',
              '记录开发过程和遇到的问题',
              '在GitHub上展示项目成果'
            ],
            timeline: '4-6周'
          }
        ],
        resources: [
          {
            type: '官方文档',
            typeIcon: 'fas fa-file-alt',
            title: 'Python官方文档',
            description: 'Python语言的权威参考资料，涵盖所有核心概念',
            difficulty: '中等',
            duration: '持续学习',
            url: 'https://docs.python.org/zh-cn/3/'
          },
          {
            type: '在线课程',
            typeIcon: 'fas fa-play-circle',
            title: 'Python项目实战课程',
            description: '通过实际项目学习Python开发技能',
            difficulty: '中等',
            duration: '40小时',
            url: '#'
          },
          {
            type: '开源项目',
            typeIcon: 'fab fa-github',
            title: 'GitHub优秀Python项目',
            description: '学习优秀开源项目的代码结构和实现方式',
            difficulty: '高级',
            duration: '自主学习',
            url: 'https://github.com/topics/python'
          }
        ],
        practiceSchedule: [
          {
            focus: '基础语法强化',
            tasks: [
              '完成Python基础语法练习',
              '掌握字典、列表等数据结构操作',
              '学习异常处理机制'
            ]
          },
          {
            focus: '进阶概念学习',
            tasks: [
              '深入学习异步IO编程',
              '掌握装饰器和生成器',
              '学习面向对象编程'
            ]
          },
          {
            focus: '框架应用实践',
            tasks: [
              '学习Django/Flask框架',
              '完成Web应用开发',
              '掌握数据库操作'
            ]
          },
          {
            focus: '项目综合实战',
            tasks: [
              '独立完成完整项目',
              '代码review和优化',
              '项目部署和维护'
            ]
          }
        ]
      },
      {
        ability: 'match',
        displayName: '技能匹配',
        priority: '重要',
        currentScore: 0,
        targetScore: 6,
        analysis: '缺乏与岗位要求相匹配的技能展示，需要通过项目实践来证明技术能力。',
        keyIssues: [
          '项目经验描述不具体',
          '技术栈与岗位要求不匹配',
          '缺乏量化的项目成果',
          '技术深度不够'
        ],
        solutions: [
          {
            title: '项目作品集建设',
            icon: 'fas fa-folder-open',
            description: '构建完整的技术作品集，展示实际开发能力',
            steps: [
              '整理现有项目经验',
              '补充项目技术细节',
              '量化项目成果和影响',
              '制作项目演示视频'
            ],
            timeline: '3-4周'
          },
          {
            title: '技能认证获取',
            icon: 'fas fa-certificate',
            description: '通过权威认证证明技术水平',
            steps: [
              '选择相关技术认证',
              '制定学习计划',
              '参加认证考试',
              '获得证书并展示'
            ],
            timeline: '6-8周'
          }
        ],
        resources: [
          {
            type: '项目模板',
            typeIcon: 'fas fa-code-branch',
            title: 'Python项目模板库',
            description: '标准化的项目结构和最佳实践',
            difficulty: '初级',
            duration: '1-2周',
            url: '#'
          },
          {
            type: '认证考试',
            typeIcon: 'fas fa-award',
            title: 'Python专业认证',
            description: '权威的Python技能认证考试',
            difficulty: '中等',
            duration: '2-3个月',
            url: '#'
          }
        ],
        practiceSchedule: [
          {
            focus: '项目梳理',
            tasks: [
              '整理所有项目经验',
              '补充技术实现细节',
              '量化项目成果'
            ]
          },
          {
            focus: '作品集制作',
            tasks: [
              '选择最佳项目案例',
              '制作项目展示页面',
              '录制演示视频'
            ]
          }
        ]
      },
      {
        ability: 'clarity',
        displayName: '语言表达',
        priority: '中等',
        currentScore: 4.2,
        targetScore: 7,
        analysis: '语言表达基础尚可，但存在逻辑不清、术语使用不准确等问题，需要提升表达的结构化和专业性。',
        keyIssues: [
          '回答缺乏逻辑结构',
          '技术术语使用不准确',
          '表达不够简洁明了',
          '缺乏具体例子支撑'
        ],
        solutions: [
          {
            title: '结构化表达训练',
            icon: 'fas fa-list-ol',
            description: '学习STAR法则等结构化表达方法',
            steps: [
              '学习STAR表达法则',
              '练习结构化回答',
              '录制练习视频',
              '反复优化表达'
            ],
            timeline: '2-3周'
          },
          {
            title: '技术演讲练习',
            icon: 'fas fa-microphone',
            description: '通过技术分享提升表达能力',
            steps: [
              '准备技术分享主题',
              '制作演讲PPT',
              '参加技术meetup',
              '收集反馈并改进'
            ],
            timeline: '4-6周'
          }
        ],
        resources: [
          {
            type: '在线课程',
            typeIcon: 'fas fa-video',
            title: 'TED演讲技巧',
            description: '学习世界顶级演讲者的表达技巧',
            difficulty: '初级',
            duration: '20小时',
            url: '#'
          },
          {
            type: '实践平台',
            typeIcon: 'fas fa-users',
            title: '技术面试表达训练',
            description: '专门的技术面试表达训练平台',
            difficulty: '中等',
            duration: '持续练习',
            url: '#'
          }
        ],
        practiceSchedule: [
          {
            focus: '基础表达训练',
            tasks: [
              '学习STAR表达法',
              '练习自我介绍',
              '录制练习视频'
            ]
          },
          {
            focus: '技术表达提升',
            tasks: [
              '准备技术分享',
              '参加模拟面试',
              '收集反馈意见'
            ]
          }
        ]
      }
    ])

    // 学习路径规划
    const learningPath = ref([
      {
        title: '基础强化阶段',
        duration: '第1-10天',
        goals: [
          '补强Python核心知识点',
          '建立完整的知识体系',
          '掌握基本的表达技巧'
        ],
        activities: [
          { name: '理论学习', icon: 'fas fa-book', time: '2小时/天' },
          { name: '代码练习', icon: 'fas fa-code', time: '1小时/天' },
          { name: '表达训练', icon: 'fas fa-microphone', time: '30分钟/天' }
        ]
      },
      {
        title: '实践提升阶段',
        duration: '第11-20天',
        goals: [
          '通过项目实践巩固知识',
          '提升技能匹配度',
          '改善表达结构化'
        ],
        activities: [
          { name: '项目开发', icon: 'fas fa-laptop-code', time: '3小时/天' },
          { name: '技术分享', icon: 'fas fa-presentation', time: '1小时/天' },
          { name: '模拟面试', icon: 'fas fa-user-tie', time: '30分钟/天' }
        ]
      },
      {
        title: '综合冲刺阶段',
        duration: '第21-30天',
        goals: [
          '完善作品集展示',
          '提升面试表现',
          '达到目标能力水平'
        ],
        activities: [
          { name: '作品集制作', icon: 'fas fa-folder-open', time: '2小时/天' },
          { name: '面试模拟', icon: 'fas fa-comments', time: '1小时/天' },
          { name: '反思总结', icon: 'fas fa-clipboard-check', time: '30分钟/天' }
        ]
      }
    ])

    // 成功案例
    const successCases = ref([
      {
        id: 1,
        name: '张同学',
        position: 'Python后端工程师',
        avatar: '/placeholder.svg?height=60&width=60&text=张',
        scoreBefore: 15,
        scoreAfter: 78,
        story: '通过30天的系统学习，从Python基础薄弱到成功拿到心仪offer。重点突破了专业知识和项目经验两个维度。',
        methods: ['系统学习', '项目实战', '模拟面试', '技术分享']
      },
      {
        id: 2,
        name: '李同学',
        position: '全栈开发工程师',
        avatar: '/placeholder.svg?height=60&width=60&text=李',
        scoreBefore: 22,
        scoreAfter: 85,
        story: '通过结构化表达训练和技术深度提升，在面试中展现出色的技术功底和沟通能力。',
        methods: ['表达训练', '技术深化', '作品集优化', '认证考试']
      },
      {
        id: 3,
        name: '王同学',
        position: 'AI算法工程师',
        avatar: '/placeholder.svg?height=60&width=60&text=王',
        scoreBefore: 28,
        scoreAfter: 92,
        story: '从技术基础到算法专家的转变，通过持续学习和实践，成功转型AI领域。',
        methods: ['算法学习', '论文研读', '开源贡献', '技术博客']
      }
    ])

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

    const handleDrop = (e) => {
      e.preventDefault()
      isDragOver.value = false
      const files = e.dataTransfer.files
      if (files.length > 0) {
        handleFile(files[0])
      }
    }

    const handleFileSelect = (e) => {
      const files = e.target.files
      if (files.length > 0) {
        handleFile(files[0])
      }
    }

    const handleFile = (file) => {
      // 验证文件类型
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
      if (!allowedTypes.includes(file.type)) {
        showNotification('请上传PDF、DOC或DOCX格式的文件', 'error')
        return
      }

      // 验证文件大小 (10MB)
      if (file.size > 10 * 1024 * 1024) {
        showNotification('文件大小不能超过10MB', 'error')
        return
      }

      uploadedFile.value = file
      showNotification('文件上传成功', 'success')
    }

    const removeFile = () => {
      uploadedFile.value = null
      if (fileInput.value) {
        fileInput.value.value = ''
      }
    }

    const formatFileSize = (bytes) => {
      if (bytes === 0) return '0 Bytes'
      const k = 1024
      const sizes = ['Bytes', 'KB', 'MB', 'GB']
      const i = Math.floor(Math.log(bytes) / Math.log(k))
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
    }

    const generatePlan = async () => {
      isGenerating.value = true
      loadingProgress.value = 0

      const steps = [
        { message: '正在解析报告内容...', progress: 20 },
        { message: '分析能力维度数据...', progress: 40 },
        { message: '生成个性化建议...', progress: 60 },
        { message: '制定学习路径...', progress: 80 },
        { message: '完善提升计划...', progress: 100 }
      ]

      for (let i = 0; i < steps.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 1000))
        loadingMessage.value = steps[i].message
        loadingProgress.value = steps[i].progress
      }

      await new Promise(resolve => setTimeout(resolve, 500))
      isGenerating.value = false
      currentStep.value = 'plan'
      showNotification('提升计划生成成功！', 'success')
    }

    const goBack = () => {
      currentStep.value = 'upload'
    }

    const goToHome = () => {
      window.location.href = '/'
    }

    const goToInterview = () => {
      // 跳转到面试页面
      window.location.href = '/interview'
    }

    const downloadPlan = () => {
      showNotification('下载功能开发中', 'info')
    }

    const sharePlan = () => {
      showNotification('分享功能开发中', 'info')
    }

    const getScoreLevel = (score) => {
      if (score >= 80) return '优秀'
      if (score >= 60) return '良好'
      if (score >= 40) return '中等'
      if (score >= 20) return '待提升'
      return '需加强'
    }

    const getScoreDescription = (score) => {
      if (score >= 80) return '表现出色，继续保持'
      if (score >= 60) return '基础扎实，有提升空间'
      if (score >= 40) return '基础一般，需要努力'
      if (score >= 20) return '基础薄弱，需要加强'
      return '急需提升，制定详细计划'
    }

    const getScoreClass = (score) => {
      if (score >= 7) return 'score-high'
      if (score >= 4) return 'score-medium'
      return 'score-low'
    }

    const getAbilityIcon = (ability) => {
      const iconMap = {
        'match': 'fas fa-puzzle-piece',
        'adaptability': 'fas fa-shield-alt',
        'clarity': 'fas fa-comments',
        'innovation': 'fas fa-lightbulb',
        'structure': 'fas fa-sitemap',
        'knowledge': 'fas fa-brain'
      }
      return iconMap[ability] || 'fas fa-chart-bar'
    }

    return {
      // 状态
      currentStep,
      isGenerating,
      loadingProgress,
      loadingMessage,
      isDragOver,
      uploadedFile,
      fileInput,
      notification,
      reportData,
      audioAnalysis,
      videoAnalysis,
      improvementPlans,
      learningPath,
      successCases,
      // 方法
      handleDrop,
      handleFileSelect,
      removeFile,
      formatFileSize,
      generatePlan,
      goBack,
      goToHome,
      goToInterview,
      downloadPlan,
      sharePlan,
      getScoreLevel,
      getScoreDescription,
      getScoreClass,
      getAbilityIcon
    }
  }
}
</script>

<style scoped>
/* 引入FontAwesome */
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css');

/* 全局样式 */
* {
  box-sizing: border-box;
}

.improvement-plan-app {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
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
  border: 2px solid #667eea;
  border-radius: 25px;
  color: #667eea;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.nav-btn:hover {
  background: #667eea;
  color: white;
  transform: translateY(-2px);
}

/* 主要内容 */
.main-content {
  padding-top: 70px;
  min-height: 100vh;
}

/* 上传阶段 */
.upload-stage {
  min-height: calc(100vh - 70px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

.upload-container {
  max-width: 800px;
  width: 100%;
}

.upload-header {
  text-align: center;
  margin-bottom: 48px;
  color: white;
}

.page-title {
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 16px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.page-subtitle {
  font-size: 1.2rem;
  opacity: 0.9;
  line-height: 1.6;
}

.upload-section {
  background: white;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.upload-card {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.upload-area {
  border: 3px dashed #e2e8f0;
  border-radius: 16px;
  padding: 60px 40px;
  text-align: center;
  transition: all 0.3s ease;
  cursor: pointer;
}

.upload-area:hover,
.upload-area.drag-over {
  border-color: #667eea;
  background: #f8faff;
}

.upload-icon {
  font-size: 4rem;
  color: #667eea;
  margin-bottom: 24px;
}

.upload-area h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 8px;
}

.upload-area p {
  color: #718096;
  margin-bottom: 8px;
}

.upload-hint {
  font-size: 0.9rem;
  color: #a0aec0;
  margin-bottom: 24px;
}

.upload-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border: none;
  border-radius: 25px;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.upload-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

.uploaded-file {
  background: #f7fafc;
  border-radius: 12px;
  padding: 20px;
}

.file-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.file-icon {
  font-size: 2rem;
  color: #e53e3e;
}

.file-details {
  flex: 1;
}

.file-details h4 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 4px;
}

.file-details p {
  color: #718096;
  font-size: 0.9rem;
}

.remove-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #fed7d7;
  border: none;
  color: #e53e3e;
  cursor: pointer;
  transition: all 0.3s ease;
}

.remove-btn:hover {
  background: #feb2b2;
}

.generate-section {
  text-align: center;
}

.generate-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px 32px;
  background: linear-gradient(135deg, #43e97b, #38d9a9);
  border: none;
  border-radius: 50px;
  color: white;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 200px;
}

.generate-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(67, 233, 123, 0.4);
}

.generate-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 计划展示阶段 */
.plan-stage {
  background: #f7fafc;
  min-height: calc(100vh - 70px);
  padding: 40px 0;
}

.plan-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.plan-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  background: white;
  padding: 24px;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: transparent;
  border: 2px solid #e2e8f0;
  border-radius: 25px;
  color: #718096;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.back-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

.plan-title h1 {
  font-size: 2rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 8px;
}

.plan-title p {
  color: #718096;
}

.plan-actions {
  display: flex;
  gap: 12px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border: none;
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-btn.primary {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}

.action-btn.secondary {
  background: transparent;
  border: 2px solid #e2e8f0;
  color: #718096;
}

.action-btn:hover {
  transform: translateY(-2px);
}

/* 总体评估 */
.assessment-overview {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 32px;
  margin-bottom: 48px;
}

.score-card {
  background: white;
  border-radius: 20px;
  padding: 32px;
  text-align: center;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.score-circle {
  margin-bottom: 24px;
}

.score-info h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 8px;
}

.score-level {
  font-size: 1.1rem;
  font-weight: 600;
  color: #667eea;
  margin-bottom: 8px;
}

.score-desc {
  color: #718096;
  line-height: 1.5;
}

.abilities-overview {
  background: white;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.abilities-overview h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 24px;
}

.abilities-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
}

.ability-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: #f7fafc;
  border-radius: 12px;
}

.ability-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
}

.ability-info {
  flex: 1;
}

.ability-info h4 {
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 4px;
}

.ability-score {
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 8px;
}

.ability-score.score-high {
  color: #38a169;
}

.ability-score.score-medium {
  color: #d69e2e;
}

.ability-score.score-low {
  color: #e53e3e;
}

.ability-progress {
  width: 100%;
}

.progress-bar {
  width: 100%;
  height: 4px;
  background: #e2e8f0;
  border-radius: 2px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(to right, #667eea, #764ba2);
  border-radius: 2px;
  transition: width 0.8s ease;
}

/* 详细提升计划 */
.improvement-sections {
  margin-bottom: 48px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 2rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 32px;
}

.improvement-plan {
  background: white;
  border-radius: 20px;
  margin-bottom: 32px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.plan-header-card {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 32px;
  background: linear-gradient(135deg, #f7fafc, #edf2f7);
  border-bottom: 1px solid #e2e8f0;
}

.plan-icon {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
}

.plan-info {
  flex: 1;
}

.plan-info h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 8px;
}

.plan-priority {
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 12px;
}

.plan-score {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.9rem;
}

.current-score {
  color: #e53e3e;
  font-weight: 600;
}

.target-score {
  color: #38a169;
  font-weight: 600;
}

.status-badge {
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
}

.status-badge.紧急 {
  background: #fed7d7;
  color: #c53030;
}

.status-badge.重要 {
  background: #feebc8;
  color: #dd6b20;
}

.status-badge.中等 {
  background: #bee3f8;
  color: #3182ce;
}

.plan-content {
  padding: 32px;
}

.analysis-section,
.solution-section,
.resources-section,
.practice-section {
  margin-bottom: 40px;
}

.analysis-section h4,
.solution-section h4,
.resources-section h4,
.practice-section h4 {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.2rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 16px;
}

.analysis-content p {
  color: #4a5568;
  line-height: 1.6;
  margin-bottom: 16px;
}

.key-issues h5 {
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 8px;
}

.key-issues ul {
  list-style: none;
  padding: 0;
}

.key-issues li {
  padding: 8px 0;
  padding-left: 20px;
  position: relative;
  color: #4a5568;
}

.key-issues li::before {
  content: '•';
  color: #e53e3e;
  font-weight: bold;
  position: absolute;
  left: 0;
}

.solutions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 24px;
}

.solution-card {
  background: #f7fafc;
  border-radius: 16px;
  padding: 24px;
  border: 1px solid #e2e8f0;
}

.solution-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.solution-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.solution-header h5 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2d3748;
}

.solution-desc {
  color: #4a5568;
  line-height: 1.5;
  margin-bottom: 16px;
}

.solution-steps h6 {
  font-size: 0.9rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 8px;
}

.solution-steps ol {
  padding-left: 20px;
  color: #4a5568;
}

.solution-steps li {
  margin-bottom: 4px;
  line-height: 1.4;
}

.solution-timeline {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #e2e8f0;
  font-size: 0.9rem;
  color: #667eea;
  font-weight: 500;
}

.resources-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.resource-card {
  background: #f7fafc;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;
}

.resource-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.resource-type {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 0.8rem;
  color: #667eea;
  font-weight: 600;
}

.resource-card h5 {
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 8px;
}

.resource-card p {
  color: #4a5568;
  line-height: 1.5;
  margin-bottom: 16px;
  font-size: 0.9rem;
}

.resource-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.difficulty {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
}

.difficulty.初级 {
  background: #c6f6d5;
  color: #22543d;
}

.difficulty.中等 {
  background: #feebc8;
  color: #c05621;
}

.difficulty.高级 {
  background: #fed7d7;
  color: #c53030;
}

.duration {
  font-size: 0.8rem;
  color: #718096;
}

.resource-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #667eea;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.resource-link:hover {
  color: #5a67d8;
  transform: translateX(2px);
}

.practice-timeline {
  position: relative;
  padding-left: 40px;
}

.practice-timeline::before {
  content: '';
  position: absolute;
  left: 15px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(to bottom, #667eea, #764ba2);
}

.timeline-item {
  position: relative;
  margin-bottom: 32px;
}

.timeline-marker {
  position: absolute;
  left: -32px;
  top: 0;
  width: 64px;
  height: 32px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 0.8rem;
  font-weight: 600;
}

.timeline-content {
  background: #f7fafc;
  border-radius: 12px;
  padding: 20px;
  border-left: 4px solid #667eea;
}

.timeline-content h5 {
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 12px;
}

.timeline-content ul {
  list-style: none;
  padding: 0;
}

.timeline-content li {
  padding: 4px 0;
  padding-left: 16px;
  position: relative;
  color: #4a5568;
  font-size: 0.9rem;
}

.timeline-content li::before {
  content: '✓';
  color: #38a169;
  font-weight: bold;
  position: absolute;
  left: 0;
}

/* 多模态分析 */
.multimodal-section {
  margin-bottom: 48px;
}

.multimodal-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 32px;
}

.analysis-card {
  background: white;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.card-header i {
  font-size: 1.5rem;
  color: #667eea;
}

.card-header h3 {
  font-size: 1.3rem;
  font-weight: 600;
  color: #2d3748;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.metric-item {
  text-align: center;
  padding: 16px;
  background: #f7fafc;
  border-radius: 12px;
}

.metric-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 4px;
}

.metric-label {
  font-size: 0.8rem;
  color: #718096;
  margin-bottom: 8px;
}

.metric-status {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
}

.metric-status.excellent {
  background: #c6f6d5;
  color: #22543d;
}

.metric-status.good {
  background: #bee3f8;
  color: #2a69ac;
}

.metric-status.warning {
  background: #feebc8;
  color: #c05621;
}

.metric-status.poor {
  background: #fed7d7;
  color: #c53030;
}

.improvement-tips h4 {
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 12px;
}

.improvement-tips ul {
  list-style: none;
  padding: 0;
}

.improvement-tips li {
  padding: 8px 0;
  padding-left: 20px;
  position: relative;
  color: #4a5568;
  line-height: 1.5;
}

.improvement-tips li::before {
  content: '💡';
  position: absolute;
  left: 0;
}

/* 学习路径规划 */
.learning-path-section {
  margin-bottom: 48px;
}

.learning-timeline {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.phase-card {
  background: white;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.phase-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 24px;
}

.phase-number {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
  font-weight: 700;
}

.phase-info h3 {
  font-size: 1.3rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 4px;
}

.phase-info p {
  color: #667eea;
  font-weight: 500;
}

.phase-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
}

.phase-goals h4,
.phase-activities h4 {
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 16px;
}

.phase-goals ul {
  list-style: none;
  padding: 0;
}

.phase-goals li {
  padding: 8px 0;
  padding-left: 20px;
  position: relative;
  color: #4a5568;
  line-height: 1.5;
}

.phase-goals li::before {
  content: '🎯';
  position: absolute;
  left: 0;
}

.activities-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f7fafc;
  border-radius: 8px;
}

.activity-item i {
  color: #667eea;
  width: 20px;
}

.activity-item span {
  flex: 1;
  color: #2d3748;
  font-weight: 500;
}

.activity-time {
  font-size: 0.8rem;
  color: #718096;
  background: #e2e8f0;
  padding: 4px 8px;
  border-radius: 12px;
}

/* 成功案例 */
.success-cases-section {
  margin-bottom: 48px;
}

.cases-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 24px;
}

.case-card {
  background: white;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.case-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
}

.case-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.case-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
}

.case-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.case-info h4 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 4px;
}

.case-info p {
  color: #718096;
  font-size: 0.9rem;
  margin-bottom: 8px;
}

.case-improvement {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
}

.before {
  color: #e53e3e;
  font-weight: 600;
}

.after {
  color: #38a169;
  font-weight: 600;
}

.case-story {
  color: #4a5568;
  line-height: 1.6;
  margin-bottom: 16px;
}

.case-methods h5 {
  font-size: 0.9rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 8px;
}

.methods-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.method-tag {
  padding: 4px 8px;
  background: #edf2f7;
  color: #4a5568;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 500;
}

/* 加载遮罩 */
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.loading-content {
  background: white;
  border-radius: 20px;
  padding: 48px;
  text-align: center;
  max-width: 400px;
  width: 90%;
}

.loading-animation {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 24px;
}

.loading-circle {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #667eea;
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

.loading-content h3 {
  font-size: 1.3rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 8px;
}

.loading-content p {
  color: #718096;
  margin-bottom: 24px;
}

.loading-progress {
  margin-bottom: 16px;
}

.loading-progress .progress-bar {
  height: 8px;
  background: #e2e8f0;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
}

.loading-progress .progress-fill {
  height: 100%;
  background: linear-gradient(to right, #667eea, #764ba2);
  border-radius: 4px;
  transition: width 0.3s ease;
}

.progress-text {
  font-size: 0.9rem;
  color: #667eea;
  font-weight: 600;
}

/* 消息提示 */
.notification {
  position: fixed;
  top: 90px;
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
  animation: slideIn 0.3s ease;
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

.notification.success {
  border-left: 4px solid #38a169;
}

.notification.error {
  border-left: 4px solid #e53e3e;
}

.notification.warning {
  border-left: 4px solid #d69e2e;
}

.notification.info {
  border-left: 4px solid #3182ce;
}

.notification-icon {
  font-size: 1.2rem;
}

.notification.success .notification-icon {
  color: #38a169;
}

.notification.error .notification-icon {
  color: #e53e3e;
}

.notification.warning .notification-icon {
  color: #d69e2e;
}

.notification.info .notification-icon {
  color: #3182ce;
}

.notification span {
  flex: 1;
  color: #2d3748;
  font-weight: 500;
}

.close-btn {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: transparent;
  border: none;
  color: #a0aec0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.close-btn:hover {
  background: #f7fafc;
  color: #4a5568;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .assessment-overview {
    grid-template-columns: 1fr;
  }
  
  .plan-header {
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }
  
  .solutions-grid {
    grid-template-columns: 1fr;
  }
  
  .multimodal-grid {
    grid-template-columns: 1fr;
  }
  
  .phase-content {
    grid-template-columns: 1fr;
  }
  
  .cases-grid {
    grid-template-columns: 1fr;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .upload-area {
    padding: 40px 20px;
  }
}

@media (max-width: 480px) {
  .nav-container {
    padding: 0 16px;
  }
  
  .nav-menu {
    gap: 8px;
  }
  
  .nav-btn {
    padding: 8px 16px;
    font-size: 0.9rem;
  }
  
  .plan-container {
    padding: 0 16px;
  }
  
  .upload-container {
    padding: 20px 16px;
  }
  
  .upload-section {
    padding: 24px;
  }
}
</style>
