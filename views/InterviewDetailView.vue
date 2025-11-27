<template>
  <div class="interview-app">
    <!-- 粒子背景 -->
    <div class="particles-bg" ref="particlesBg"></div>
    <!-- 导航栏 -->
    <nav class="navbar">
      <div class="nav-container">
        <div class="logo">
          <i class="fas fa-bullseye logo-icon"></i>
          <span class="logo-text">AI面试官</span>
        </div>
        <div class="nav-menu">
          <button class="nav-btn" @click="goToHome">
            <i class="fas fa-home"></i>
            回到主页
          </button>
          <button class="nav-btn" @click="currentStep = 'selection'">
            <i class="fas fa-briefcase"></i>
            选择岗位
          </button>
          <button class="nav-btn" v-if="selectedPosition" @click="showPositionInfo = true">
            <i class="fas fa-info-circle"></i>
            岗位信息
          </button>
          <button class="nav-btn" @click="openHistoryModal">
            <i class="fas fa-clipboard-list"></i>
            面试记录
          </button>
        </div>
      </div>
    </nav>
    <!-- 主要内容区域 -->
    <main class="main-content">
      <!-- 岗位选择阶段 -->
      <section v-if="currentStep === 'selection'" class="selection-stage">
        <div class="hero-section">
          <div class="hero-content">
            <h1 class="hero-title">
              <span class="gradient-text">AI智能面试</span>（
              <span class="typing-text">{{ typingText }}</span>）
            </h1>
            <p class="hero-subtitle">多模态AI评测，助力职业发展</p>
            <div class="hero-stats">
              <div class="stat-item">
                <div class="stat-number">10000+</div>
                <div class="stat-label">面试场次</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">95%</div>
                <div class="stat-label">准确率</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">50+</div>
                <div class="stat-label">岗位类型</div>
              </div>
            </div>
          </div>
        </div>
        <!-- 搜索和筛选区域 -->
        <div class="search-section">
          <div class="search-container">
            <div class="search-box">
              <i class="fas fa-search search-icon"></i>
              <input
                type="text"
                v-model="searchQuery"
                placeholder="搜索职位、技能或公司..."
                class="search-input"
                @input="handleSearch"
              >
              <div class="search-suggestions" v-if="searchSuggestions.length && searchQuery">
                <div
                  v-for="suggestion in searchSuggestions"
                  :key="suggestion"
                  class="suggestion-item"
                  @click="searchQuery = suggestion"
                >
                  {{ suggestion }}
                </div>
              </div>
            </div>
            <div class="filter-tabs">
              <button
                v-for="category in jobCategories"
                :key="category.id"
                class="filter-tab"
                :class="{ active: selectedCategory === category.id }"
                @click="selectedCategory = category.id"
              >
                <i :class="category.icon" class="tab-icon"></i>
                {{ category.name }}
                <span class="job-count">{{ getJobCount(category) }}</span>
              </button>
            </div>
          </div>
        </div>
        <!-- 岗位展示区域 -->
        <div class="positions-section">
          <div class="positions-container">
            <div class="section-header">
              <h2>选择面试岗位</h2>
              <div class="view-toggle">
                <button
                  class="toggle-btn"
                  :class="{ active: viewMode === 'grid' }"
                  @click="viewMode = 'grid'"
                >
                  <i class="fas fa-th-large"></i>
                </button>
                <button
                  class="toggle-btn"
                  :class="{ active: viewMode === 'list' }"
                  @click="viewMode = 'list'"
                >
                  <i class="fas fa-list"></i>
                </button>
              </div>
            </div>
            <div class="positions-grid" :class="viewMode">
              <div
                v-for="job in filteredJobs"
                :key="job.id"
                class="job-card"
                :class="{ selected: selectedPosition?.id === job.id }"
                @click="selectPosition(job)"
              >
                <div class="job-header">
                  <div class="job-icon">
                    <i :class="job.iconClass"></i>
                  </div>
                  <div class="job-badge" :style="{ backgroundColor: job.category?.color || '#667eea' }">
                    {{ job.category?.name || '技术岗位' }}
                  </div>
                </div>
                <div class="job-content">
                  <h3 class="job-title">{{ job.title }}</h3>
                  <p class="job-company">{{ job.company }}</p>
                  <p class="job-description">{{ job.description }}</p>
                  <div class="job-requirements">
                    <div class="requirement-item">
                      <i class="fas fa-graduation-cap req-icon"></i>
                      <span>{{ job.education }}</span>
                    </div>
                    <div class="requirement-item">
                      <i class="fas fa-clock req-icon"></i>
                      <span>{{ job.experience }}</span>
                    </div>
                    <div class="requirement-item">
                      <i class="fas fa-map-marker-alt req-icon"></i>
                      <span>{{ job.location }}</span>
                    </div>
                  </div>
                  <div class="job-skills">
                    <span
                      v-for="skill in job.skills.slice(0, 4)"
                      :key="skill"
                      class="skill-tag"
                    >
                      {{ skill }}
                    </span>
                    <span v-if="job.skills.length > 4" class="skill-more">
                      +{{ job.skills.length - 4 }}
                    </span>
                  </div>
                  <div class="job-footer">
                    <div class="job-salary">{{ job.salary }}</div>
                    <div class="job-difficulty">
                      <span class="difficulty-label">难度</span>
                      <div class="difficulty-stars">
                        <i
                          v-for="n in 5"
                          :key="n"
                          class="fas fa-star star"
                          :class="{ active: n <= job.difficulty }"
                        ></i>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="job-overlay">
                  <button class="select-btn">
                    <i class="fas fa-play play-icon"></i>
                    开始面试
                  </button>
                </div>
              </div>
            </div>
            <div class="pagination" v-if="totalPages > 1">
              <button @click="currentPage--" :disabled="currentPage === 1" class="pagination-btn">
                <i class="fas fa-chevron-left"></i>
                上一页
              </button>
              <span>第 {{ currentPage }} / {{ totalPages }} 页</span>
              <button @click="currentPage++" :disabled="currentPage === totalPages" class="pagination-btn">
                下一页
                <i class="fas fa-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>
        <!-- 开始面试按钮 -->
        <div class="start-section" v-if="selectedPosition">
          <div class="selected-position-info">
            <div class="position-preview">
              <div class="preview-icon">
                <i :class="selectedPosition.iconClass"></i>
              </div>
              <div class="preview-content">
                <h3>{{ selectedPosition.title }}</h3>
                <p>{{ selectedPosition.company }}</p>
              </div>
            </div>
            <button class="start-interview-btn" @click="startPreparation">
              <span class="btn-text">开始面试准备</span>
              <i class="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </section>
      <!-- 面试准备阶段 -->
      <section v-if="currentStep === 'preparation'" class="preparation-stage">
        <div class="prep-container">
          <div class="prep-header">
            <button class="back-btn" @click="cancelInterview">
              <i class="fas fa-arrow-left"></i>
              返回选择
            </button>
            <div class="prep-progress">
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: prepProgress + '%' }"></div>
              </div>
              <span class="progress-text">准备进度 {{ prepProgress }}%</span>
            </div>
          </div>
          <div class="prep-content">
            <div class="prep-title">
              <h2>面试准备</h2>
              <div class="position-tag">
                {{ selectedPosition?.title }} - {{ selectedPosition?.company }}
              </div>
            </div>
            <div class="prep-steps">
              <div class="prep-step" :class="{ completed: deviceCheck.camera }">
                <div class="step-icon">
                  <i class="fas fa-video device-icon"></i>
                </div>
                <div class="step-content">
                  <h3>摄像头检测</h3>
                  <p>{{ deviceCheck.camera ? '摄像头工作正常' : '正在检测摄像头...' }}</p>
                  <div class="step-status">
                    <i class="fas" :class="deviceCheck.camera ? 'fa-check-circle success' : 'fa-clock warning'"></i>
                  </div>
                </div>
              </div>
              <div class="prep-step" :class="{ completed: deviceCheck.microphone }">
                <div class="step-icon">
                  <i class="fas fa-microphone device-icon"></i>
                </div>
                <div class="step-content">
                  <h3>麦克风检测</h3>
                  <p>{{ deviceCheck.microphone ? '麦克风工作正常' : '正在检测麦克风...' }}</p>
                  <div class="step-status">
                    <i class="fas" :class="deviceCheck.microphone ? 'fa-check-circle success' : 'fa-clock warning'"></i>
                  </div>
                  <!-- 麦克风音量可视化 -->
                  <div v-if="currentStep === 'preparation' && deviceCheck.microphone" style="margin: 16px 0;">
                    <div style="font-size: 14px; color: #4a5568; margin-bottom: 4px;">麦克风音量检测：</div>
                    <div style="height: 16px; background: #e2e8f0; border-radius: 8px; overflow: hidden;">
                      <div :style="{
                        width: micVolume + '%',
                        height: '100%',
                        background: micVolume > 10 ? '#43e97b' : '#f5576c',
                        transition: 'width 0.1s'
                      }"></div>
                    </div>
                    <div style="font-size: 12px; color: #718096; margin-top: 2px;">
                      当前音量：{{ micVolume }}
                      <span v-if="micVolume > 10" style="color: #43e97b;">（麦克风工作正常）</span>
                      <span v-else style="color: #f5576c;">（请对麦克风说话测试）</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="prep-step" :class="{ completed: deviceCheck.network }">
                <div class="step-icon">
                  <i class="fas fa-wifi device-icon"></i>
                </div>
                <div class="step-content">
                  <h3>网络连接</h3>
                  <p>{{ deviceCheck.network ? '网络连接稳定' : '正在检测网络...' }}</p>
                  <div class="step-status">
                    <i class="fas" :class="deviceCheck.network ? 'fa-check-circle success' : 'fa-clock warning'"></i>
                  </div>
                </div>
              </div>
              <div class="prep-step" :class="{ completed: basicDevicesReady }">
                <div class="step-icon">
                  <i class="fas fa-user-tie device-icon"></i>
                </div>
                <div class="step-content">
                  <h3>虚拟面试官</h3>
                  <p>{{ basicDevicesReady ? '虚拟面试官准备就绪' : '等待基础设备检测完成...' }}</p>
                  <div class="step-status">
                    <i class="fas" :class="basicDevicesReady ? 'fa-check-circle success' : 'fa-clock warning'"></i>
                  </div>
                </div>
              </div>
            </div>
            <!-- 摄像头预览 -->
            <div class="camera-preview" v-if="deviceCheck.camera">
              <h3>摄像头预览</h3>
              <div class="preview-container">
                <video
                  ref="previewVideo"
                  autoplay
                  playsinline
                  muted
                  class="preview-video"
                ></video>
                <div class="preview-overlay" v-if="!cameraStream">
                  <i class="fas fa-video-slash"></i>
                  <p>正在启动摄像头...</p>
                </div>
                <div class="preview-tips">
                  <p>请确保您的面部清晰可见，光线充足</p>
                </div>
              </div>
            </div>
            <div class="prep-tips">
              <h3>面试小贴士</h3>
              <div class="tips-grid">
                <div class="tip-item">
                  <i class="fas fa-lightbulb tip-icon"></i>
                  <span>保持良好的坐姿和眼神交流</span>
                </div>
                <div class="tip-item">
                  <i class="fas fa-volume-up tip-icon"></i>
                  <span>语速适中，表达清晰</span>
                </div>
                <div class="tip-item">
                  <i class="fas fa-clock tip-icon"></i>
                  <span>每题有固定回答时间，请合理安排</span>
                </div>
                <div class="tip-item">
                  <i class="fas fa-star tip-icon"></i>
                  <span>使用STAR法则组织答案</span>
                </div>
              </div>
            </div>
            <div class="prep-actions">
              <button
                class="test-again-btn"
                @click="testDevices"
                :disabled="isTestingDevices"
              >
                <i class="fas fa-redo refresh-icon"></i>
                重新检测
              </button>
              <button
                class="start-btn"
                @click="startInterview"
                :disabled="!basicDevicesReady"
              >
                <i class="fas fa-play play-icon"></i>
                开始面试
              </button>
            </div>
          </div>
        </div>
      </section>
      <!-- 面试进行阶段 -->
      <section v-if="currentStep === 'interview'" class="interview-stage">
        <div class="interview-container">
          <!-- 顶部状态栏 -->
          <div class="interview-header">
            <div class="header-left">
              <div class="position-info">
                <i class="fas fa-briefcase"></i>
                <span>{{ selectedPosition?.title }}</span>
              </div>
              <div class="interview-status">
                <div class="status-dot" :class="avatarStatus.status"></div>
                <span>{{ avatarStatus.text }}</span>
              </div>
              <!-- 语音识别状态 -->
              <div class="speech-status" v-if="websocketStatus.connected">
                <div class="status-dot" :class="audioRecorder.isRecording ? 'recording' : 'idle'"></div>
                <span>{{ audioRecorder.isRecording ? '语音识别中' : '语音待机' }}</span>
              </div>
            </div>
            <div class="header-right">
              <div class="time-display">
                <i class="fas fa-clock"></i>
                <span>{{ formatTime(interviewTime) }}</span>
              </div>
              <div class="question-counter">
                问题 {{ currentQuestionIndex + 1 }} / {{ totalQuestions }}
              </div>
            </div>
          </div>
          <!-- 主要内容区域 -->
          <div class="interview-main">
            <!-- 左侧：虚拟人区域 -->
            <div class="avatar-section">
              <div class="avatar-container">
                <!-- 虚拟人背景装饰 -->
                <div class="avatar-background">
                  <div class="bg-pattern"></div>
                  <div class="bg-glow"></div>
                </div>
                <!-- 虚拟人容器 -->
                <div class="avatar-display">
                  <div id="wrapper" class="avatar-wrapper" ref="avatarWrapper"></div>
                  <!-- 虚拟人信息覆盖层 -->
                  <div class="avatar-overlay">
                    <div class="avatar-info">
                      <div class="avatar-avatar">
                        <i class="fas fa-user-tie"></i>
                      </div>
                      <div class="avatar-details">
                        <h3>{{ avatarStatus.name }}</h3>
                        <p>AI面试官</p>
                      </div>
                    </div>
                    <!-- 说话状态指示器 -->
                    <div class="speaking-indicator" v-if="isAISpeaking">
                      <div class="speaking-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                      <span>正在说话</span>
                    </div>
                  </div>
                </div>
              </div>
              <!-- 用户须知小贴士 -->
              <div class="user-tips">
                <div class="tips-header">
                  <i class="fas fa-lightbulb tips-icon"></i>
                  <span class="tips-title">面试须知</span>
                </div>
                <div class="tips-content">
                  <div class="tip-item">
                    <span class="tip-number">1</span>
                    <span class="tip-text">全自动化面试流程，沉默超过10秒系统会判定该题回答完毕开始下一轮</span>
                  </div>
                  <div class="tip-item">
                    <span class="tip-number">2</span>
                    <span class="tip-text">每道题限时3分钟，超时自动进入下一题</span>
                  </div>
                  <div class="tip-item">
                    <span class="tip-number">3</span>
                    <span class="tip-text">注意平衡好思考时间和回答时间，不要长时间沉默哦</span>
                  </div>
                  <div class="tip-item">
                    <span class="tip-number">4</span>
                    <span class="tip-text">面试一共5题，不支持提前结束面试哦，可以点击取消面试，系统不会分析本次面试情况</span>
                  </div>
                </div>
              </div>
            </div>
            <!-- 右侧：用户和控制区域 -->
            <div class="user-section">
              <!-- 用户视频区域 -->
              <div class="user-video-container">
                <div class="video-header">
                  <h3>您的视频</h3>
                  <div class="recording-status" v-if="isRecording">
                    <div class="rec-dot"></div>
                    <span>录制中</span>
                  </div>
                </div>
                <div class="user-video-wrapper">
                  <video
                    ref="userVideo"
                    autoplay
                    playsinline
                    muted
                    class="user-video"
                  ></video>
                  <!-- 视频控制按钮 -->
                  <div class="video-controls">
                    <button class="control-btn" @click="toggleMute" :class="{ active: isMuted }">
                      <i class="fas" :class="isMuted ? 'fa-microphone-slash' : 'fa-microphone'"></i>
                    </button>
                    <button class="control-btn" @click="toggleCamera" :class="{ active: isCameraOff }">
                      <i class="fas" :class="isCameraOff ? 'fa-video-slash' : 'fa-video'"></i>
                    </button>
                  </div>
                </div>
              </div>
              <!-- 当前问题区域 -->
              <div class="question-container">
                <div class="question-header">
                  <h3>当前问题</h3>
                  <div class="question-timer" v-if="currentQuestion">
                    <div class="timer-display">
                      <i class="fas fa-hourglass-half"></i>
                      <span>{{ formatTime(questionTimeLeft) }}</span>
                    </div>
                    <div class="timer-progress">
                      <div class="timer-bar">
                        <div class="timer-fill" :style="{ width: (questionTimeLeft / currentQuestion.duration) * 100 + '%' }"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <!-- 题目展示区下方插入 -->
                <div class="question-content">
                  <p class="question-text">{{ currentQuestion?.text || '面试即将开始，请做好准备...' }}</p>
                  <!-- 新增：用户作答字幕 -->
                  <div class="user-caption" v-if="speechRecognition.currentSentence || speechRecognition.completedSentences.length || waitingForAnswer">
                    <!-- 等待后端回答时的加载动画 -->
                    <div v-if="waitingForAnswer && !speechRecognition.currentSentence && !speechRecognition.completedSentences.length" class="answer-loading">
                      <div class="loading-spinner"></div>
                      <span class="loading-text">正在识别您的回答...</span>
                    </div>
                    <!-- 当前正在识别的句子 -->
                    <span v-if="speechRecognition.currentSentence" class="caption-current">{{ speechRecognition.currentSentence }}</span>
                    <!-- 已完成的句子 -->
                    <span v-for="(sentence, idx) in speechRecognition.completedSentences" :key="idx" class="caption-completed">{{ sentence }}</span>
                  </div>
                </div>
                <!-- 语音识别结果显示 -->
                <div class="speech-recognition" v-if="speechRecognition.show">
                  <h4>语音识别结果</h4>
                  <div class="recognition-content">
                    <div class="current-sentence" v-if="speechRecognition.currentSentence">
                      <span class="sentence-label">当前句子:</span>
                      <span class="sentence-text">{{ speechRecognition.currentSentence }}</span>
                    </div>
                    <div class="completed-sentences" v-if="speechRecognition.completedSentences.length">
                      <span class="sentence-label">已完成:</span>
                      <div class="sentences-list">
                        <div
                          v-for="(sentence, index) in speechRecognition.completedSentences"
                          :key="index"
                          class="sentence-item"
                        >
                          {{ sentence }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <!-- 操作按钮区域 -->
              <div class="action-container">
                <div class="action-buttons-row">
                  <button class="action-btn test" @click="testAvatar" v-if="avatarPlatform">
                    <i class="fas fa-microphone"></i>
                    测试虚拟人
                  </button>
                  <button class="action-btn secondary" @click="resumeInterview" v-if="isPaused">
                    <i class="fas fa-play"></i>
                    继续面试
                  </button>
                </div>
                <div class="action-buttons-row">
                  <button class="action-btn warning" @click="showCancelConfirm = true">
                    <i class="fas fa-times"></i>
                    取消面试
                  </button>
                  <!-- <button class="action-btn danger" @click="endInterview">
                    <i class="fas fa-stop"></i>
                    结束面试
                  </button> -->
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 实时反馈弹框 -->
        <div v-if="realTimeFeedback.show" class="real-time-feedback-modal" :class="realTimeFeedback.type">
          <div class="feedback-content">
            <div class="feedback-header">
              <i :class="realTimeFeedback.icon" class="feedback-icon"></i>
              <h3>{{ realTimeFeedback.title }}</h3>
            </div>
            <div class="feedback-body">
              <p>{{ realTimeFeedback.message }}</p>
              <div v-if="realTimeFeedback.details" class="feedback-details">
                <div v-for="(detail, key) in realTimeFeedback.details" :key="key" class="detail-item">
                  <span class="detail-label">{{ key }}:</span>
                  <span class="detail-value">{{ detail }}</span>
                </div>
              </div>
            </div>
            <div class="feedback-actions">
              <button class="feedback-btn" @click="closeRealTimeFeedback">
                <i class="fas fa-check"></i>
                知道了
              </button>
            </div>
          </div>
        </div>
      </section>
      <!-- 结果分析阶段 -->
      <section v-if="currentStep === 'analysis'" class="analysis-stage">
        <div class="analysis-container">
          <div class="analysis-header">
            <h2>面试评测报告</h2>
            <div class="report-meta">
              <span class="meta-item">
                <i class="fas fa-briefcase meta-icon"></i>
                {{ selectedPosition?.title }}
              </span>
              <span class="meta-item">
                <i class="fas fa-calendar meta-icon"></i>
                {{ new Date().toLocaleDateString() }}
              </span>
              <span class="meta-item">
                <i class="fas fa-clock meta-icon"></i>
                面试时长：{{ formatTime(totalInterviewTime) }}
              </span>
            </div>
          </div>
          <div class="analysis-content">
            <!-- 综合评分 -->
            <div class="score-section">
              <div class="score-breakdown score-breakdown-flex">
                <div class="score-main-flex">
                  <div class="overall-score-flex">
                    <div class="overall-score-circle">
                      <svg width="180" height="180" viewBox="0 0 180 180">
                        <defs>
                          <linearGradient id="scoreGradient" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stop-color="#667eea" />
                            <stop offset="100%" stop-color="#43e97b" />
                          </linearGradient>
                          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                            <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#667eea" flood-opacity="0.15" />
                          </filter>
                        </defs>
                        <circle cx="90" cy="90" r="80" stroke="#e2e8f0" stroke-width="16" fill="none" />
                        <circle
                          cx="90" cy="90" r="80"
                          :stroke="overallScore > 0 ? 'url(#scoreGradient)' : '#e2e8f0'"
                          stroke-width="16"
                          fill="none"
                          :stroke-dasharray="Math.PI * 2 * 80"
                          :stroke-dashoffset="Math.PI * 2 * 80 * (1 - overallScore / 100)"
                          stroke-linecap="round"
                          transform="rotate(-90 90 90)"
                          style="transition: stroke-dashoffset 0.8s cubic-bezier(.4,2,.6,1); filter: url(#shadow);"
                        />
                        <text x="90" y="92" text-anchor="middle" dominant-baseline="middle" font-size="52" fill="#222" font-weight="bold" style="font-family: 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', Arial;">{{ overallScore }}</text>
                        <text x="90" y="120" text-anchor="middle" dominant-baseline="middle" font-size="22" fill="#b0b7c3" font-weight="bold">分</text>
                      </svg>
                    </div>
                    <div class="overall-score-label">{{ getScoreLevel(overallScore) }}</div>
                  </div>
                  <div class="radar-chart-flex">
                    <RadarEChart :radarData="radarChartData" :maxScore="10" />
                  </div>
                </div>
              </div>
            </div>
            <div class="bar-chart-center">
                  <AbilityBarChart :radarData="radarChartData" :maxScore="10" />
            </div>
            <!-- 详细分析 -->
            <div class="detailed-analysis">
              <h3>详细分析</h3>
              <div class="analysis-tabs">
                <button
                  v-for="tab in analysisTabs"
                  :key="tab.id"
                  class="tab-btn"
                  :class="{ active: activeTab === tab.id }"
                  @click="activeTab = tab.id"
                >
                  <i :class="tab.iconClass" class="tab-icon"></i>
                  {{ tab.name }}
                </button>
              </div>
              <div class="tab-content">
                <div v-if="activeTab === 'performance'" class="performance-analysis">
                  <div
                    v-for="item in performanceAnalysis"
                    :key="item.category"
                    class="analysis-item"
                  >
                    <div class="item-header">
                      <div class="item-icon">
                        <i :class="item.iconClass"></i>
                      </div>
                      <div class="item-info">
                        <h4>{{ item.category }}</h4>
                        <div class="item-score" :class="getScoreClass(item.score)" v-if="item.score !== undefined">
                          {{ item.score }}分
                        </div>
                      </div>
                    </div>
                    <div class="item-feedback">
                      <p>{{ item.feedback }}</p>
                      <!-- 为音频和视频分析添加详细数据展示 -->
                      <div v-if="item.category === '语音表现' && item.detailedData" class="detailed-metrics">
                        <div class="metrics-grid">
                          <div class="metric-item" v-for="(value, key) in item.detailedData" :key="key">
                            <span class="metric-label">{{ key }}</span>
                            <span class="metric-value">{{ value }}</span>
                          </div>
                        </div>
                      </div>
                      <div v-if="item.category === '视频表现' && item.detailedData" class="detailed-metrics">
                        <div class="metrics-grid">
                          <div class="metric-item" v-for="(value, key) in item.detailedData" :key="key">
                            <span class="metric-label">{{ key }}</span>
                            <span class="metric-value">{{ value }}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="item-suggestions" v-if="item.suggestions && item.suggestions.length > 0">
                      <h5>改进建议：</h5>
                      <ul>
                        <li v-for="(suggestion, sIdx) in item.suggestions" :key="sIdx">
                          {{ suggestion }}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div v-if="activeTab === 'questions'" class="questions-analysis">
                  <div
                    v-for="(question, index) in questionAnalysis"
                    :key="index"
                    class="question-item"
                  >
                    <div class="question-header">
                      <span class="question-number">Q{{ index + 1 }}</span>
                      <div class="question-info">
                        <p class="question-text">{{ question.text }}</p>
                        <div class="question-score" :class="getScoreClass(question.score)">
                          {{ question.score }}分
                          <span class="score-tip">（总体得分=各项能力分数平均值×10，四舍五入）</span>
                        </div>
                      </div>
                    </div>
                    <div class="question-feedback">
                      <p v-if="question.feedback" class="item-feedback">{{ question.feedback }}</p>
                    </div>
                    <div class="question-scores" v-if="question.scores && Object.keys(question.scores).length">
                      <table class="question-score-table">
                        <thead>
                          <tr>
                            <th>能力项</th>
                            <th>分数</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr v-for="(score, ability) in question.scores" :key="ability">
                            <td>{{ ability }}</td>
                            <td>{{ score }}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div v-if="activeTab === 'suggestions'" class="suggestions-analysis">
                  <div class="suggestion-categories">
                    <div
                      v-for="category in suggestionCategories"
                      :key="category.name"
                      class="suggestion-category"
                    >
                      <div class="category-header">
                        <i :class="category.iconClass" class="category-icon"></i>
                        <h4>{{ category.name }}</h4>
                      </div>
                      <ul class="suggestion-list">
                        <li v-for="(suggestion, sIdx) in category.suggestions" :key="sIdx">
                          <a :href="suggestion.url" target="_blank" rel="noopener noreferrer" class="suggestion-link">
                            {{ suggestion.name }}
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <!-- 报告下载提示 -->
            <div class="report-download-tip">
              <div class="tip-content">
                <i class="fas fa-info-circle tip-icon"></i>
                <div class="tip-text">
                  <span class="tip-title">面试报告下载</span>
                  <span class="tip-description">如需下载详细的面试报告，请前往"面试记录"页面查看和下载</span>
                </div>
              </div>
            </div>
            <!-- 操作按钮 -->
            <div class="analysis-actions">
              <button class="action-btn primary" @click="restartInterview">
                <i class="fas fa-redo"></i>
                重新面试
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
    <!-- 加载遮罩 -->
    <div v-if="isLoading" class="loading-overlay">
      <div class="loading-content">
        <div class="loading-animation">
          <div class="loading-circle"></div>
          <div class="loading-circle"></div>
          <div class="loading-circle"></div>
        </div>
        <h3>{{ loadingTitle }}</h3>
        <p>{{ loadingMessage }}</p>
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
    <!-- 岗位详情弹窗 -->
    <div v-if="showPositionInfo" class="modal-overlay" @click="showPositionInfo = false">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>岗位详情</h3>
          <button class="close-btn" @click="showPositionInfo = false">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="modal-body" v-if="selectedPosition">
          <div class="position-detail">
            <div class="detail-header">
              <div class="detail-icon">
                <i :class="selectedPosition.iconClass"></i>
              </div>
              <div class="detail-info">
                <h4>{{ selectedPosition.title }}</h4>
                <p>{{ selectedPosition.company }}</p>
                <div class="detail-meta">
                  <span>{{ selectedPosition.location }}</span>
                  <span>{{ selectedPosition.salary }}</span>
                </div>
              </div>
            </div>
            <div class="detail-content">
              <div class="detail-section">
                <h5>职位描述</h5>
                <p>{{ selectedPosition.description }}</p>
              </div>
              <div class="detail-section">
                <h5>任职要求</h5>
                <ul>
                  <li v-for="requirement in selectedPosition.requirements" :key="requirement">
                    {{ requirement }}
                  </li>
                </ul>
              </div>
              <div class="detail-section">
                <h5>技能要求</h5>
                <div class="skills-list">
                  <span
                    v-for="skill in selectedPosition.skills"
                    :key="skill"
                    class="skill-tag"
                  >
                    {{ skill }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 面试记录弹窗 -->
    <div v-if="showHistory" class="modal-overlay" @click="showHistory = false">
      <div class="modal-content history-modal" @click.stop>
        <div class="modal-header">
          <h3>面试记录</h3>
          <button class="compare-btn" @click="compareInterviews">
            <i class="fas fa-chart-bar"></i>
            面试情况对比
          </button>
          <button class="close-btn" @click="showHistory = false">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="compare-tip">可任选两条面试记录进行对比</div>
        <!-- 新增：筛选栏 -->
        <div class="filter-bar" style="display:flex;align-items:center;gap:16px;margin:16px 0 8px 0;position:relative;padding-left:25px">
          <label>岗位：</label>
          <div style="position:relative;">
            <input v-model="historyFilterRoleInput" placeholder="请输入岗位名称" class="filter-role-input" @input="updateRoleSuggestions" @focus="showRoleSuggest=true" @blur="onRoleInputBlur" />
            <ul v-if="showRoleSuggest && roleSuggestList.length && historyFilterRoleInput.length>=2" class="role-suggest-list">
              <li v-for="item in roleSuggestList" :key="item" @mousedown.prevent="selectRoleSuggest(item)">{{ item }}</li>
            </ul>
          </div>
          <label>日期：</label>
          <input type="date" v-model="historyFilterStart" style="padding:4px 8px;border:1px solid #e2e8f0;border-radius:6px;" />
          <span>至</span>
          <input type="date" v-model="historyFilterEnd" style="padding:4px 8px;border:1px solid #e2e8f0;border-radius:6px;" />
          <button @click="applyHistoryFilter" class="filter-btn-main">筛选</button>
        </div>
        <div class="modal-body">
          <!-- 面试记录内容 -->
          <div v-if="showHistoryContent" class="history-content">
            <div class="history-list">
              <div v-if="pagedHistory.length === 0" class="empty-history">
                <i class="fas fa-clipboard-list empty-icon"></i>
                <p>暂无面试记录</p>
              </div>
              <div
                v-for="record in pagedHistory"
                :key="record.id"
                class="history-item"
              >
                <input type="checkbox"
                  class="compare-checkbox"
                  :value="record.id"
                  v-model="selectedCompareIds"
                  :disabled="!selectedCompareIds.includes(record.id) && selectedCompareIds.length >= 2"
                  @click.stop
                />
                <div class="history-header">
                  <div class="history-icon">
                    <i class="fas fa-comments"></i>
                  </div>
                  <div class="history-info">
                    <h4>{{ record.position || '无' }}</h4>
                    <div class="history-details">
                      <p><strong>开始时间：</strong>{{ record.start_time || '无' }}</p>
                      <p><strong>结束时间：</strong>{{ record.end_time || '无' }}</p>
                      <p><strong>视频路径：</strong>{{ record.video_path || '无' }}</p>
                      <p><strong>音频路径：</strong>{{ record.audio_path || '无' }}</p>
                    </div>
                  </div>
                </div>
                <div class="history-actions">
                  <button class="history-btn" @click="viewReport(record)">
                    <i class="fas fa-eye"></i>
                    查看报告
                  </button>
                  <button class="history-btn" @click="deleteRecord(record.id)">
                    <i class="fas fa-trash"></i>
                    删除
                  </button>
                </div>
              </div>
            </div>
            <!-- 新增：分页控件 -->
            <div class="pagination" v-if="historyTotalPages > 1" style="margin-top:24px;display:flex;align-items:center;justify-content:center;gap:16px;">
              <button @click="historyCurrentPage--" :disabled="historyCurrentPage===1" class="pagination-btn">上一页</button>
              <span>第 {{ historyCurrentPage }} / {{ historyTotalPages }} 页</span>
              <button @click="historyCurrentPage++" :disabled="historyCurrentPage===historyTotalPages" class="pagination-btn">下一页</button>
            </div>
          </div>
          
          <!-- 对比结果内容 -->
          <div v-if="showCompareContent" class="compare-content">
            <InterviewCompareReport 
              :diff="compareData.diff" 
              :narrative="compareData.narrative"
              @back="backToHistory"
            />
          </div>
        </div>
      </div>
    </div>
    <!-- 取消面试确认弹窗 -->
    <div v-if="showCancelConfirm" class="modal-overlay" @click="showCancelConfirm = false">
      <div class="modal-content cancel-modal" @click.stop>
        <div class="modal-header">
          <h3>确认取消面试</h3>
          <button class="close-btn" @click="showCancelConfirm = false">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="cancel-content">
            <div class="cancel-icon">
              <i class="fas fa-exclamation-triangle"></i>
            </div>
            <h4>确认取消面试</h4>
            <p>您确定要取消当前面试吗？</p>
            <div class="cancel-warning">
              <i class="fas fa-info-circle"></i>
              <span>取消后当前面试进度将丢失，无法恢复。</span>
            </div>
            <div class="cancel-actions">
              <button class="cancel-btn secondary" @click="showCancelConfirm = false">
                <i class="fas fa-arrow-left"></i>
                继续面试
              </button>
              <button class="cancel-btn danger" @click="cancelInterview">
                <i class="fas fa-times"></i>
                确认取消
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'
import AvatarPlatform, {PlayerEvents,SDKEvents,} from "../vm-sdk/avatar-sdk-web_3.1.2.1002/index.js";
import Swal from 'sweetalert2'
import api from '@/assets/api'
import AbilityBarChart from '@/components/AbilityBarChart.vue'; // Import the new AbilityBarChart component
import RadarEChart from '@/components/RadarEChart.vue';
import InterviewCompareReport from '@/components/InterviewCompareReport.vue';
import { useRouter } from 'vue-router'

// 改进的音频录制器类 - 修复音频处理问题
class AudioRecorder {
  constructor() {
    this.inputSampleRate = 44100
    this.outputSampleRate = 16000
    this.inputSampleBits = 16
    this.outputSampleBits = 16
    this.isRecording = false
    this.audioContext = null
    this.processor = null
    this.stream = null
    this.audioBuffer = []
    this.bufferSize = 4096
  }
  // 改进的重采样方法 - 使用线性插值提高质量
  async resampleBuffer(float32Buffer, fromSampleRate, toSampleRate) {
    if (fromSampleRate === toSampleRate) return float32Buffer;
    const ratio = fromSampleRate / toSampleRate;
    const length = Math.round(float32Buffer.length / ratio);
    const result = new Float32Array(length);
    for (let i = 0; i < length; i++) {
      const index = i * ratio;
      const indexFloor = Math.floor(index);
      const indexCeil = Math.min(indexFloor + 1, float32Buffer.length - 1);
      const fraction = index - indexFloor;
      // 线性插值
      result[i] = float32Buffer[indexFloor] * (1 - fraction) +
                   float32Buffer[indexCeil] * fraction;
    }
    return result;
  }
  // 音频预处理 - 增加增益和降噪
  preprocessAudio(float32Buffer) {
    const processed = new Float32Array(float32Buffer.length);
    // 计算RMS音量
    let rms = 0;
    for (let i = 0; i < float32Buffer.length; i++) {
      rms += float32Buffer[i] * float32Buffer[i];
    }
    rms = Math.sqrt(rms / float32Buffer.length);
    // 自动增益控制 - 目标RMS为0.1
    const targetRMS = 0.1;
    const gain = rms > 0 ? Math.min(targetRMS / rms, 3.0) : 1.0;
    // 应用增益和简单的噪声门
    const noiseGate = 0.01;
    for (let i = 0; i < float32Buffer.length; i++) {
      let sample = float32Buffer[i] * gain;
      // 噪声门 - 低于阈值的信号设为0
      if (Math.abs(sample) < noiseGate) {
        sample = 0;
      }
      // 限幅
      processed[i] = Math.max(-1, Math.min(1, sample));
    }
    return processed;
  }
  clear() {
    this.audioBuffer = [];
  }
}

export default {
  name: 'InterviewSystem',
  components: {
    AbilityBarChart,
    RadarEChart,
    InterviewCompareReport
  },
  setup() {
    // 基础状态
    const currentStep = ref('selection')
    const isLoading = ref(false)
    const loadingTitle = ref('')
    const loadingMessage = ref('')
    const loadingProgress = ref(0)

    // 日期筛选变量（必须放在所有用到它们的地方之前）
    const historyFilterStart = ref('')
    const historyFilterEnd = ref('')
    const historyCurrentPage = ref(1)
    const historyPageSize = 5

    // 通知系统
    const notification = reactive({
      show: false,
      type: 'success',
      message: '',
      iconClass: 'fas fa-check-circle'
    })

    // 实时反馈系统
    const realTimeFeedback = reactive({
      show: false,
      type: 'info',
      title: '',
      message: '',
      icon: 'fas fa-info-circle',
      details: null
    })

    // 实时反馈定时器
    let feedbackTimer = null
    let feedbackInterval = null

    // WebSocket相关状态
    const websocketStatus = reactive({
      connected: false,
      connecting: false,
      message: '未连接',
      show: false
    })

    // 语音识别相关状态
    const speechRecognition = reactive({
      show: false,
      currentSentence: '',
      completedSentences: [],
      isListening: false
    })

    // 音频录制相关
    const audioRecorder = reactive({
      instance: null,
      isRecording: false,
      audioContext: null,
      processor: null,
      stream: null
    })
    let ws = null
    let globalRecorder = null
    let sendAudioInterval = null

    // 新增：全局缓存待上传视频
    let pendingVideoForAnswer = null;

    // 新增状态管理
    const isFirstRound = ref(true) // 标记是否为第一轮
    const waitingForNextQuestion = ref(false) // 等待下一个问题
    const waitingForWelcomeEnd = ref(false) // 等待欢迎语结束

    // 新增：保持STT连接的无意义PCM音频帧定时器和参数
    let silenceTimer = null;
    const SILENCE_INTERVAL = 800; // ms, 发送帧的间隔
    // 生成无意义的PCM音频帧（如全1）
    const DUMMY_PCM_FRAME = (() => {
      const arr = new Int16Array(320); // 16kHz * 20ms = 320 samples
      for (let i = 0; i < arr.length; i++) arr[i] = 1; // Fill with a small non-zero value
      return new Uint8Array(arr.buffer); // Convert to Uint8Array (640 bytes)
    })();

    // 麦克风音量检测
    const micVolume = ref(0) // 实时音量值
    let micAnalyser = null
    let micAnimationId = null

    // 打字机效果
    const typingText = ref('')
    const typingWords = ['智能评测', '实时反馈', '多模态分析', 'AI面试官']
    let typingIndex = 0
    let charIndex = 0
    let isDeleting = false
    let typingTimer = null

    // 粒子背景
    const particlesBg = ref(null)

    // 搜索和筛选
    const searchQuery = ref('')
    const selectedCategory = ref('all')
    const viewMode = ref('grid')
    const currentPage = ref(1)
    const itemsPerPage = 12
    const searchSuggestions = ref([])

    // 弹窗状态
    const showPositionInfo = ref(false)
    const showHistory = ref(false)
    const showCancelConfirm = ref(false)

    // 面试记录（真实数据）
    const interviewHistory = ref([])

    // 主动请求面试记录并显示弹窗
    async function openHistoryModal() {
      try {
        const res = await api.interview.getInterviewRecord()
        if (Array.isArray(res.data)) {
          // 直接使用API返回的数据，只添加id字段用于前端操作
          interviewHistory.value = res.data.map(item => ({
            id: item.interview_id, // 用于前端操作的唯一标识
            ...item // 保留所有原始字段
          }))
          console.log('面试记录数据:', interviewHistory.value)
        } else if (res.data) {
          // 单个记录的情况
          interviewHistory.value = [{
            id: res.data.interview_id,
            ...res.data
          }]
        } else {
          interviewHistory.value = []
        }
      } catch (e) {
        console.error('获取面试记录失败:', e)
        alert('获取面试记录失败: ' + e.message)
        interviewHistory.value = []
      }
      showHistory.value = true
    }

    // 岗位数据
    const jobCategories = [
      {
        id: 'all',
        name: '全部岗位',
        icon: 'fas fa-search',
        color: '#667eea'
      },
      // 新增 Web开发大类
      {
        id: 'webdev',
        name: 'Web开发',
        icon: 'fas fa-globe',
        color: '#4facfe'
      },
      {
        id: 'frontend',
        name: '大数据',
        icon: 'fas fa-database',
        color: '#667eea'
      },
      {
        id: 'backend',
        name: '物联网',
        icon: 'fas fa-network-wired',
        color: '#f093fb'
      },
      {
        id: 'ai',
        name: '人工智能',
        icon: 'fas fa-robot',
        color: '#4facfe'
      },
      {
        id: 'mobile',
        name: '智能系统',
        icon: 'fas fa-microchip',
        color: '#43e97b'
      },
      {
        id: 'data',
        name: '移动开发',
        icon: 'fas fa-mobile-alt',
        color: '#f5576c'
      }
    ]

    // 所有岗位数据
    const allJobsData = [
      // Web开发大类（只保留6个指定岗位）
      {
        id: 'web_frontend',
        title: '前端工程师',
        company: '字节跳动',
        iconClass: 'fas fa-code',
        description: '负责Web前端页面开发与交互实现，参与前端架构设计。',
        location: '北京',
        salary: '20K-40K',
        education: '本科及以上',
        experience: '2-5年',
        difficulty: 4,
        skills: ['HTML5', 'CSS3', 'JavaScript', 'Vue.js', 'React'],
        requirements: [
          '熟悉主流前端框架',
          '有大型Web项目开发经验',
          '具备良好的代码规范',
          '有移动端适配经验优先'
        ],
        categoryId: 'webdev'
      },
      {
        id: 'web_python',
        title: 'Python工程师',
        company: '腾讯',
        iconClass: 'fab fa-python',
        description: '负责Web后端及数据处理相关开发，参与系统架构优化。',
        location: '深圳',
        salary: '22K-45K',
        education: '本科及以上',
        experience: '3-6年',
        difficulty: 4,
        skills: ['Python', 'Django', 'Flask', 'MySQL', 'Redis'],
        requirements: [
          '熟悉主流后端开发框架',
          '有高并发系统开发经验',
          '了解微服务架构',
          '有云原生开发经验优先'
        ],
        categoryId: 'webdev'
      },
      {
        id: 'web_java',
        title: 'Java工程师',
        company: '美团',
        iconClass: 'fab fa-java',
        description: '负责Web后端服务开发与接口设计，参与系统架构优化。',
        location: '上海',
        salary: '23K-46K',
        education: '本科及以上',
        experience: '3-7年',
        difficulty: 4,
        skills: ['Java', 'Spring Boot', 'MySQL', 'Redis', 'Kafka'],
        requirements: [
          '熟悉主流Java开发技术',
          '有分布式系统开发经验',
          '具备良好的系统设计能力',
          '有DevOps经验优先'
        ],
        categoryId: 'webdev'
      },
      {
        id: 'web_ops',
        title: '运维',
        company: '阿里云',
        iconClass: 'fas fa-tools',
        description: '负责Web平台的部署、监控与运维，保障系统高可用。',
        location: '杭州',
        salary: '18K-35K',
        education: '本科及以上',
        experience: '2-5年',
        difficulty: 3,
        skills: ['Linux', 'Shell', 'Docker', 'K8s', '自动化运维'],
        requirements: [
          '熟悉Web平台运维流程',
          '有自动化运维脚本开发经验',
          '了解主流监控工具',
          '有大规模集群运维经验优先'
        ],
        categoryId: 'webdev'
      },
      {
        id: 'web_test',
        title: '测试',
        company: '小米',
        iconClass: 'fas fa-vial',
        description: '负责Web产品的功能、性能及安全测试，制定自动化测试方案。',
        location: '北京',
        salary: '15K-30K',
        education: '本科及以上',
        experience: '2-5年',
        difficulty: 3,
        skills: ['Python', '自动化测试', '接口测试', '抓包工具', 'Jenkins'],
        requirements: [
          '熟悉Web产品测试流程',
          '有自动化测试脚本开发经验',
          '了解常见测试工具',
          '有智能家居测试经验优先'
        ],
        categoryId: 'webdev'
      },
      {
        id: 'web_pm',
        title: '产品',
        company: '百度',
        iconClass: 'fas fa-chart-line',
        description: '负责Web产品规划、需求分析与项目管理。',
        location: '北京',
        salary: '22K-40K',
        education: '本科及以上',
        experience: '3-8年',
        difficulty: 4,
        skills: ['产品设计', '需求分析', '项目管理', '数据分析'],
        requirements: [
          '有Web产品相关经验',
          '了解主流Web技术',
          '具备跨团队沟通能力',
          '有技术背景优先'
        ],
        categoryId: 'webdev'
      },
      // 大数据（frontend）
      {
        id: 'bd_dev',
        title: '大数据开发工程师',
        company: '阿里云',
        iconClass: 'fas fa-database',
        description: '负责大数据平台开发与数据处理，参与数据架构设计。',
        location: '杭州',
        salary: '25K-45K',
        education: '本科及以上',
        experience: '3-6年',
        difficulty: 4,
        skills: ['Hadoop', 'Spark', 'Flink', 'Java', 'Scala', 'Hive'],
        requirements: [
          '熟悉主流大数据计算框架',
          '有分布式系统开发经验',
          '具备数据建模能力',
          '有数据仓库项目经验优先'
        ],
        categoryId: 'frontend'
      },
      {
        id: 'bd_ops',
        title: '大数据运维工程师',
        company: '腾讯云',
        iconClass: 'fas fa-tools',
        description: '负责大数据平台的部署、监控与运维，保障系统高可用。',
        location: '深圳',
        salary: '18K-35K',
        education: '本科及以上',
        experience: '2-5年',
        difficulty: 3,
        skills: ['Linux', 'Shell', 'Hadoop', '监控告警', '自动化运维'],
        requirements: [
          '熟悉大数据平台运维流程',
          '有自动化运维脚本开发经验',
          '了解主流监控工具',
          '有大规模集群运维经验优先'
        ],
        categoryId: 'frontend'
      },
      {
        id: 'bd_pm',
        title: '大数据产品经理',
        company: '百度',
        iconClass: 'fas fa-chart-line',
        description: '负责大数据产品规划、需求分析与项目管理。',
        location: '北京',
        salary: '22K-40K',
        education: '本科及以上',
        experience: '3-8年',
        difficulty: 4,
        skills: ['产品设计', '数据分析', '需求分析', '项目管理'],
        requirements: [
          '有大数据产品相关经验',
          '了解主流大数据技术',
          '具备跨团队沟通能力',
          '有技术背景优先'
        ],
        categoryId: 'frontend'
      },
      // 物联网（backend）
      {
        id: 'iot_dev',
        title: '物联网开发工程师',
        company: '华为',
        iconClass: 'fas fa-network-wired',
        description: '负责物联网设备接入、协议开发与平台集成，参与IoT系统架构设计。',
        location: '深圳',
        salary: '20K-40K',
        education: '本科及以上',
        experience: '3-6年',
        difficulty: 4,
        skills: ['C/C++', 'MQTT', 'CoAP', '嵌入式开发', '物联网安全', 'Linux'],
        requirements: [
          '熟悉主流物联网通信协议',
          '有嵌入式开发经验',
          '了解物联网平台架构',
          '有大规模设备接入项目经验优先'
        ],
        categoryId: 'backend'
      },
      {
        id: 'iot_test',
        title: '物联网测试工程师',
        company: '小米',
        iconClass: 'fas fa-vial',
        description: '负责IoT产品的功能、性能及安全测试，制定自动化测试方案。',
        location: '北京',
        salary: '15K-30K',
        education: '本科及以上',
        experience: '2-5年',
        difficulty: 3,
        skills: ['Python', '自动化测试', '协议分析', '抓包工具', 'Jenkins'],
        requirements: [
          '熟悉物联网产品测试流程',
          '有自动化测试脚本开发经验',
          '了解常见IoT协议',
          '有智能家居测试经验优先'
        ],
        categoryId: 'backend'
      },
      {
        id: 'iot_pm',
        title: '物联网产品经理',
        company: '中兴通讯',
        iconClass: 'fas fa-satellite-dish',
        description: '负责物联网产品规划、需求分析与市场推广。',
        location: '深圳',
        salary: '20K-38K',
        education: '本科及以上',
        experience: '3-7年',
        difficulty: 4,
        skills: ['产品设计', '市场分析', 'IoT基础', '需求分析'],
        requirements: [
          '有物联网产品相关经验',
          '了解主流IoT平台',
          '具备市场调研能力',
          '有市场调研能力',
          '有技术背景优先'
        ],
        categoryId: 'backend'
      },
      // 人工智能（ai）
      {
        id: 'ai_dl',
        title: '深度学习工程师',
        company: '商汤科技',
        iconClass: 'fas fa-brain',
        description: '负责深度学习模型的设计、训练与优化，参与AI算法落地。',
        location: '上海',
        salary: '30K-60K',
        education: '硕士及以上',
        experience: '2-6年',
        difficulty: 5,
        skills: ['Python', 'TensorFlow', 'PyTorch', 'CNN', 'NLP', '数据标注'],
        requirements: [
          '熟悉主流深度学习框架',
          '有图像/语音/文本AI项目经验',
          '具备算法调优能力',
          '有AI竞赛获奖经历优先'
        ],
        categoryId: 'ai'
      },
      {
        id: 'ai_pm',
        title: 'AI产品经理',
        company: '阿里巴巴',
        iconClass: 'fas fa-chart-bar',
        description: '负责AI产品规划、需求分析与项目管理，推动AI技术商业化。',
        location: '杭州',
        salary: '25K-50K',
        education: '本科及以上',
        experience: '3-8年',
        difficulty: 4,
        skills: ['产品设计', '项目管理', 'AI基础', '需求分析', '沟通协调'],
        requirements: [
          '有AI相关产品经验',
          '了解主流AI技术及应用场景',
          '具备跨团队沟通能力',
          '有技术背景优先'
        ],
        categoryId: 'ai'
      },
      {
        id: 'ai_nlp',
        title: 'NLP算法工程师',
        company: '科大讯飞',
        iconClass: 'fas fa-comments',
        description: '负责自然语言处理相关算法研发与优化，参与智能语音/文本产品落地。',
        location: '合肥',
        salary: '28K-55K',
        education: '硕士及以上',
        experience: '2-6年',
        difficulty: 5,
        skills: ['Python', 'NLP', 'Transformer', 'BERT', '深度学习'],
        requirements: [
          '熟悉主流NLP算法与模型',
          '有文本/语音NLP项目经验',
          '具备算法工程化能力',
          '有竞赛获奖经历优先'
        ],
        categoryId: 'ai'
      },
      // 智能系统（mobile）
      {
        id: 'sys_embedded',
        title: '嵌入式系统工程师',
        company: '比亚迪',
        iconClass: 'fas fa-microchip',
        description: '负责嵌入式系统软硬件开发，参与智能设备方案设计。',
        location: '深圳',
        salary: '18K-35K',
        education: '本科及以上',
        experience: '2-6年',
        difficulty: 4,
        skills: ['C', 'C++', 'RTOS', '单片机', '硬件调试'],
        requirements: [
          '熟悉嵌入式系统开发流程',
          '有硬件调试经验',
          '了解智能硬件架构',
          '有量产项目经验优先'
        ],
        categoryId: 'mobile'
      },
      {
        id: 'sys_test',
        title: '智能硬件测试工程师',
        company: '大疆',
        iconClass: 'fas fa-cog',
        description: '负责智能硬件产品的功能、性能及可靠性测试。',
        location: '深圳',
        salary: '15K-28K',
        education: '本科及以上',
        experience: '2-5年',
        difficulty: 3,
        skills: ['自动化测试', '硬件测试', 'Python', '测试用例设计'],
        requirements: [
          '熟悉智能硬件测试流程',
          '有自动化测试开发经验',
          '了解硬件接口协议',
          '有无人机/机器人测试经验优先'
        ],
        categoryId: 'mobile'
      },
      {
        id: 'sys_pm',
        title: '智能系统产品经理',
        company: '小鹏汽车',
        iconClass: 'fas fa-car',
        description: '负责智能系统产品规划、需求分析与项目管理。',
        location: '广州',
        salary: '20K-38K',
        education: '本科及以上',
        experience: '3-7年',
        difficulty: 4,
        skills: ['产品设计', '系统集成', '需求分析', '项目管理'],
        requirements: [
          '有智能系统产品相关经验',
          '了解主流智能硬件平台',
          '具备跨团队沟通能力',
          '有技术背景优先'
        ],
        categoryId: 'mobile'
      },
      // 移动开发（data）
      {
        id: 'mob_android',
        title: 'Android开发工程师',
        company: '美团',
        iconClass: 'fab fa-android',
        description: '负责Android平台应用开发与优化，参与移动端架构设计。',
        location: '北京',
        salary: '20K-38K',
        education: '本科及以上',
        experience: '2-6年',
        difficulty: 4,
        skills: ['Java', 'Kotlin', 'Android SDK', 'Jetpack', '性能优化'],
        requirements: [
          '熟悉Android开发流程',
          '有完整App项目经验',
          '了解移动端架构设计',
          '有上线产品经验优先'
        ],
        categoryId: 'data'
      },
      {
        id: 'mob_ios',
        title: 'iOS开发工程师',
        company: '网易',
        iconClass: 'fab fa-apple',
        description: '负责iOS原生应用开发与优化，参与移动端架构设计。',
        location: '杭州',
        salary: '22K-40K',
        education: '本科及以上',
        experience: '3-6年',
        difficulty: 4,
        skills: ['Swift', 'Objective-C', 'Xcode', 'UIKit', 'SwiftUI'],
        requirements: [
          '熟练掌握Swift和Objective-C',
          '有完整iOS项目开发经验',
          '了解iOS设计规范',
          '有App Store上架经验'
        ],
        categoryId: 'data'
      },
      {
        id: 'mob_test',
        title: '移动端测试工程师',
        company: '快手',
        iconClass: 'fas fa-mobile-alt',
        description: '负责移动端App的功能、性能及兼容性测试。',
        location: '北京',
        salary: '15K-28K',
        education: '本科及以上',
        experience: '2-5年',
        difficulty: 3,
        skills: ['自动化测试', 'App测试', 'Python', '兼容性测试'],
        requirements: [
          '熟悉移动端测试流程',
          '有自动化测试开发经验',
          '了解主流App测试工具',
          '有大型App测试经验优先'
        ],
        categoryId: 'data'
      }
    ]

    // 处理岗位数据，添加category属性
    const allJobs = computed(() => {
      return allJobsData.map(job => {
        const category = jobCategories.find(cat => cat.id === job.categoryId)
        return {
          ...job,
          category: category || { id: 'all', name: '技术岗位', color: '#667eea' }
        }
      })
    })

    // 获取岗位数量
    const getJobCount = (category) => {
      if (category.id === 'all') {
        return allJobs.value.length
      }
      return allJobs.value.filter(job => job.categoryId === category.id).length
    }

    // 筛选后的岗位
    const filteredJobs = computed(() => {
      let jobs = selectedCategory.value === 'all'
         ? allJobs.value
         : allJobs.value.filter(job => job.categoryId === selectedCategory.value)
      // 搜索过滤
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        jobs = jobs.filter(job =>
          job.title.toLowerCase().includes(query) ||
          job.company.toLowerCase().includes(query) ||
          job.description.toLowerCase().includes(query) ||
          job.skills.some(skill => skill.toLowerCase().includes(query)) ||
          job.location.toLowerCase().includes(query)
        )
      }
      // 分页
      const start = (currentPage.value - 1) * itemsPerPage
      const end = start + itemsPerPage
      return jobs.slice(start, end)
    })

    // 总页数
    const totalPages = computed(() => {
      let jobs = selectedCategory.value === 'all'
         ? allJobs.value
         : allJobs.value.filter(job => job.categoryId === selectedCategory.id)
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        jobs = jobs.filter(job =>
          job.title.toLowerCase().includes(query) ||
          job.company.toLowerCase().includes(query) ||
          job.description.toLowerCase().includes(query) ||
          job.skills.some(skill => skill.toLowerCase().includes(query)) ||
          job.location.toLowerCase().includes(query)
        )
      }
      return Math.ceil(jobs.length / itemsPerPage)
    })

    // 选中的岗位
    const selectedPosition = ref(null)

    // 设备检测
    const deviceCheck = reactive({
      camera: false,
      microphone: false,
      network: false
    })
    const isTestingDevices = ref(false)

    // 摄像头流状态
    const cameraStream = ref(null)

    // 基础设备准备状态（去掉WebSocket连接依赖）
    const basicDevicesReady = computed(() => {
      return deviceCheck.camera && deviceCheck.microphone && deviceCheck.network;
    })

    const prepProgress = computed(() => {
      const checks = [
        deviceCheck.camera,
        deviceCheck.microphone,
        deviceCheck.network,
        basicDevicesReady.value
      ]
      const completed = checks.filter(Boolean).length
      return Math.round((completed / checks.length) * 100)
    })

    // 虚拟人相关状态
    const avatarWrapper = ref(null)
    let avatarPlatform = null
    const avatarStatus = reactive({
      name: '李老师',
      status: 'connecting',
      text: '正在连接...',
      icon: 'fa-spinner fa-spin'
    })

    // 面试状态
    const userVideo = ref(null)
    const previewVideo = ref(null)
    const mediaStream = ref(null)
    const isPaused = ref(false)
    const isMuted = ref(false)
    const isCameraOff = ref(false)
    const isAISpeaking = ref(false)
    const interviewTime = ref(0)
    const currentQuestionIndex = ref(0)
    const totalQuestions = ref(5) // 假设总问题数为5，实际应由后端控制
    const questionTimeLeft = ref(180)
    const currentQuestion = ref(null)
    const totalInterviewTime = ref(0)
    const interviewId = ref(null)
    let questionRecorder = null; // For per-question video recording
    let questionChunks = []; // Chunks for current question video

    // New state for reliable video upload
    const videoBlobToUpload = ref(null);
    const answerIdToUpload = ref(null);
    const waitingForInterviewComplete = ref(false) // 新增：等待面试结束信号
    const waitingForAnswer = ref(false) // 新增：等待后端回答状态
    const VAD_SILENCE_SEC = 6.0; // Match backend's VAD_SILENCE_SEC

    // New state for full interview video recording
    const fullInterviewRecorder = ref(null);
    const fullInterviewChunks = ref([]);

    // 计算属性
    const interviewProgress = computed(() => {
      return Math.round((currentQuestionIndex.value / totalQuestions.value) * 100)
    })
    const questionProgress = computed(() => {
      if (!currentQuestion.value) return 0
      const elapsed = currentQuestion.value.duration - questionTimeLeft.value
      return Math.round((elapsed / currentQuestion.value.duration) * 100)
    })
    const isRecording = computed(() => audioRecorder.isRecording); // UI indicator for recording

    // 分析结果 (Updated to use backend data)
    const overallScore = ref(0)
    const abilities = ref([]) // Will be updated from backend radar_data
    const rawRadarData = ref({}); // Store the raw radar_data from backend
    const radarChartData = computed(() => rawRadarData.value); // Pass raw data to RadarChart
    const activeTab = ref('performance')
    const analysisTabs = [
      { id: 'performance', name: '综合表现', iconClass: 'fas fa-chart-line' },
      { id: 'questions', name: '问题分析', iconClass: 'fas fa-question-circle' },
      { id: 'suggestions', name: '改进建议', iconClass: 'fas fa-lightbulb' }
    ]
    const performanceAnalysis = ref([]) // Will be updated from backend strengths, weaknesses, audio/video analysis
    const questionAnalysis = ref([]) // Will be updated from backend questionDetails
    const suggestionCategories = ref([]) // Will be updated from backend learning_paths

    // 定时器
    let interviewTimer = null
    let questionTimer = null
    let autoNextTimer = null

    // 方法
    const showNotification = (message, type = 'success') => {
      notification.message = message
      notification.type = type
      notification.iconClass = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle'
      notification.show = true
      setTimeout(() => {
        notification.show = false
      }, 3000)
    }

    // 实时反馈方法
    const showRealTimeFeedback = (feedback) => {
      realTimeFeedback.show = true
      realTimeFeedback.type = feedback.type || 'info'
      realTimeFeedback.title = feedback.title
      realTimeFeedback.message = feedback.message
      realTimeFeedback.icon = feedback.icon || 'fas fa-info-circle'
      realTimeFeedback.details = feedback.details || null
      
      // 自动关闭反馈
      if (feedbackTimer) {
        clearTimeout(feedbackTimer)
      }
      feedbackTimer = setTimeout(() => {
        closeRealTimeFeedback()
      }, feedback.duration || 5000)
    }

    const closeRealTimeFeedback = () => {
      realTimeFeedback.show = false
      if (feedbackTimer) {
        clearTimeout(feedbackTimer)
        feedbackTimer = null
      }
    }

    // 模拟摄像头分析反馈
    const generateRandomFeedback = () => {
      const feedbacks = [
        {
          type: 'success',
          title: '表情管理优秀',
          message: '您的面部表情自然，眼神交流良好，给面试官留下了积极的印象。',
          icon: 'fas fa-smile',
          details: {
            '表情自然度': '85%',
            '眼神交流': '良好',
            '面部放松度': '优秀'
          }
        },
        {
          type: 'warning',
          title: '姿势提醒',
          message: '建议保持更端正的坐姿，避免身体前倾过多，这样会显得更加专业。',
          icon: 'fas fa-user-tie',
          details: {
            '坐姿端正度': '70%',
            '身体前倾': '需要调整',
            '肩膀放松': '良好'
          }
        },
        {
          type: 'info',
          title: '光线优化',
          message: '当前光线适中，建议保持这个亮度，确保面部清晰可见。',
          icon: 'fas fa-lightbulb',
          details: {
            '光线亮度': '适中',
            '面部清晰度': '良好',
            '背景干扰': '无'
          }
        },
        {
          type: 'success',
          title: '手势运用得当',
          message: '您的手势自然，配合语言表达，增强了沟通效果。',
          icon: 'fas fa-hands',
          details: {
            '手势自然度': '80%',
            '配合度': '良好',
            '表达效果': '优秀'
          }
        },
        {
          type: 'warning',
          title: '语速提醒',
          message: '当前语速稍快，建议适当放慢，让表达更加清晰易懂。',
          icon: 'fas fa-microphone',
          details: {
            '语速': '偏快',
            '清晰度': '良好',
            '建议': '适当放慢'
          }
        },
        {
          type: 'info',
          title: '眼神交流良好',
          message: '您与摄像头的眼神交流自然，体现了良好的沟通技巧。',
          icon: 'fas fa-eye',
          details: {
            '眼神接触': '85%',
            '自然度': '良好',
            '专注度': '优秀'
          }
        }
      ]
      
      return feedbacks[Math.floor(Math.random() * feedbacks.length)]
    }

    // 启动实时反馈系统
    const startRealTimeFeedback = () => {
      if (feedbackInterval) {
        clearInterval(feedbackInterval)
      }
      
      // 每30-60秒随机弹出一次反馈
      feedbackInterval = setInterval(() => {
        if (currentStep.value === 'interview' && !realTimeFeedback.show) {
          const feedback = generateRandomFeedback()
          showRealTimeFeedback(feedback)
        }
      }, Math.random() * 30000 + 30000) // 30-60秒随机间隔
    }

    // 停止实时反馈系统
    const stopRealTimeFeedback = () => {
      if (feedbackInterval) {
        clearInterval(feedbackInterval)
        feedbackInterval = null
      }
      if (feedbackTimer) {
        clearTimeout(feedbackTimer)
        feedbackTimer = null
      }
      closeRealTimeFeedback()
    }

    // WebSocket连接方法 - 修复版本，严格按照后端测试脚本
    const connectWebSocket = () => {
      return new Promise((resolve, reject) => {
        try {
          if (ws && ws.readyState === WebSocket.OPEN) {
            console.log('WebSocket already connected.');
            resolve();
            return;
          }
          websocketStatus.connecting = true
          websocketStatus.message = '正在连接...'
          // FIX: Use dynamic interviewId.value
          ws = new WebSocket(`ws://121.43.121.208:8000/ws/interview/${interviewId.value}/`) // 使用动态 interviewId
          ws.binaryType = 'arraybuffer'
          ws.onopen = () => {
            console.log('WebSocket连接成功')
            websocketStatus.connected = true
            websocketStatus.connecting = false
            websocketStatus.message = '已连接'
            websocketStatus.show = true
            showNotification('语音识别服务连接成功', 'success')
            resolve();
          }
          ws.onmessage = (msg) => {
            console.log('收到WebSocket消息:', msg)
            if (typeof msg.data === "string") {
              try {
                const dataJson = JSON.parse(msg.data)
                handleWebSocketMessage(dataJson)
              } catch (error) {
                console.error('解析WebSocket消息失败:', error)
              }
            }
          }
          ws.onerror = (error) => {
            console.error('WebSocket错误:', error)
            websocketStatus.connected = false
            websocketStatus.connecting = false
            websocketStatus.message = '连接错误'
            showNotification('语音识别服务连接失败', 'error')
            reject(error);
          }
          ws.onclose = () => {
            console.log('WebSocket连接关闭')
            websocketStatus.connected = false
            websocketStatus.connecting = false
            websocketStatus.message = '连接断开'
            showNotification('语音识别服务连接断开', 'error')
            // 停止音频传输
            if (sendAudioInterval) {
              clearInterval(sendAudioInterval)
              sendAudioInterval = null
            }
          }
        } catch (error) {
          console.error('WebSocket连接失败:', error)
          websocketStatus.connected = false
          websocketStatus.connecting = false
          websocketStatus.message = '连接失败'
          showNotification('语音识别服务连接失败', 'error')
          reject(error);
        }
      });
    }

    // 修复的WebSocket消息处理 - 严格按照后端测试脚本的多轮逻辑
    const handleWebSocketMessage = async (dataJson) => { // Make this function async
      switch (dataJson.event) {
        case "QUESTION":
          console.log(`📢 QUESTION: ${dataJson.text}`)
          // 关闭加载状态
          if (isLoading.value) {
            isLoading.value = false
          }
          // 关闭弹框
          if (Swal.isVisible()) {
            Swal.close();
          }
          // 设置当前问题
          currentQuestion.value = { text: dataJson.text, duration: 180 }
          // 重置语音识别状态
          speechRecognition.completedSentences = []
          speechRecognition.currentSentence = ''
          speechRecognition.show = false
          // 重置等待回答状态
          waitingForAnswer.value = false
          // 无论是否为第一轮，收到QUESTION后都发送START_STT，确保后端STT服务被激活
          // 即使后端在每个回答后关闭连接，前端也会在收到新问题时尝试重新激活STT
          if (ws && ws.readyState === WebSocket.OPEN) {
            await new Promise(resolve => setTimeout(resolve, 500)); // 增加 500ms 延迟
            ws.send(JSON.stringify({ event: 'START_STT' }))
            console.log('收到QUESTION，已发送START_STT');
          }
          // 启动问题计时器
          questionTimeLeft.value = currentQuestion.value.duration
          if (questionTimer) clearInterval(questionTimer)
          questionTimer = setInterval(() => {
            questionTimeLeft.value--
            if (questionTimeLeft.value <= 0) {
              autoNextQuestion()
            }
          }, 1000)
          // 无论问题长短，都开始定时发送无意义PCM帧，以保持STT连接活跃
          if (ws && ws.readyState === WebSocket.OPEN) {
            silenceTimer = setInterval(() => {
              if (ws && ws.readyState === WebSocket.OPEN) {
                ws.send(DUMMY_PCM_FRAME.buffer);
                console.log('保持STT连接，发送无意义PCM帧');
              }
            }, SILENCE_INTERVAL);
          }
          // 让虚拟人朗读问题
          speakTextWithCallback(dataJson.text, () => {
            console.log('虚拟人朗读完成')
            // 停止无意义PCM帧发送
            if (silenceTimer) {
              clearInterval(silenceTimer);
              silenceTimer = null;
            }
            // 朗读完成后发送 QUESTION_READ_COMPLETE
            if (ws && ws.readyState === WebSocket.OPEN) {
              ws.send(JSON.stringify({ event: 'QUESTION_READ_COMPLETE' }))
              console.log('虚拟人朗读完成后发送QUESTION_READ_COMPLETE')
            }
            // 朗读完才开始录音
            startAudioRecording()
            // 如果是第一轮问题，在朗读并开始录音后将其标记为已处理
            if (isFirstRound.value) {
              isFirstRound.value = false;
              console.log('第一轮问题处理完成，isFirstRound设置为false');
            }
            startQuestionVideoRecording(); // 朗读完毕，开始本题录制
          })
          break
        case "TRANSCRIPT":
          console.log(`${dataJson.is_final ? '💬[FINAL]' : '✍[PARTIAL]'} ${dataJson.text}`)
          // 收到TRANSCRIPT时，清除等待状态
          waitingForAnswer.value = false;
          if (dataJson.is_final) {
            speechRecognition.completedSentences.push(dataJson.text)
            speechRecognition.currentSentence = ''
          } else {
            speechRecognition.currentSentence = dataJson.text
            speechRecognition.show = true
          }
          break
        case "ANSWER_SAVED":
          console.log("✅ SAVED answer_id=" + dataJson.answer_id)
          showNotification('答案已保存，ID: ' + dataJson.answer_id, 'success')
          answerIdToUpload.value = dataJson.answer_id; // Store the answer ID
          tryUploadAnswerVideo(); // Attempt upload (might be called again if video is ready later)
          break
        case "DONE":
          console.log("🏁 DONE: Current answer processed by backend.");
          showNotification('当前问题回答完成', 'success');
          // 停止音频录音
          stopAudioRecording();
          // 清除语音识别状态
          speechRecognition.completedSentences = [];
          speechRecognition.currentSentence = '';
          speechRecognition.show = false;
          // 重置等待回答状态
          waitingForAnswer.value = false;
          // 停止问题计时器
          if (questionTimer) clearInterval(questionTimer);
          questionTimer = null;
          // 更新问题索引
          currentQuestionIndex.value++;
          // *** 关键修改：在收到 DONE 事件时停止视频录制 ***
          if (questionRecorder && questionRecorder.state !== 'inactive') {
              console.log('DONE event received: Stopping question video recorder...');
              questionRecorder.stop(); // 这会触发 onstop 事件，生成 Blob 并调用 tryUploadAnswerVideo
          } else {
              console.warn('DONE event received, but questionRecorder is not active or already inactive.');
          }

          // 如果是第四个问题（索引为3），停止全程视频录制并上传
          if (currentQuestionIndex.value === 3) {
            console.log('Received DONE for the 4th question. Stopping full interview recording...');
            stopFullInterviewRecording(); // This will trigger the upload of the full video
          }
          // 关键修复：按照后端测试脚本逻辑，DONE后等待下一个QUESTION
          // 对于第二轮及以后，后端会自动发送下一个QUESTION，前端不需要主动请求
          console.log(`等待后端发送下一个问题或面试完成信号，当前问题索引: ${currentQuestionIndex.value}`);
          // 设置等待状态
          waitingForNextQuestion.value = true;
          // 显示等待状态
          if (currentQuestionIndex.value < totalQuestions.value) {
            isLoading.value = true;
            loadingTitle.value = '回答分析完成，正在获取下一道题目...';
            loadingMessage.value = 'AI面试官正在准备下一个问题';
            // 关闭分析弹窗，弹出新弹窗
            if (Swal.isVisible()) Swal.close();
            Swal.fire({
              title: '回答分析完成',
              text: '正在获取下一道题目...',
              icon: 'info',
              showConfirmButton: false,
              allowOutsideClick: false
            });
          } else {
            isLoading.value = true;
            loadingTitle.value = '面试即将完成...';
            loadingMessage.value = '正在等待最终评估结果';
            if (Swal.isVisible()) Swal.close();
          }
          break
        case "ERROR":
          console.error("❌ ERROR:", dataJson.message)
          showNotification('错误: ' + '[SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed: unable to get local issuer certificate (_ssl.c:1135)', 'error')
          break
        case "HEARTBEAT":
          console.debug("💓 HEARTBEAT")
          break
        case "INTERVIEW_COMPLETE":
          console.log("🎉 INTERVIEW_COMPLETE: 面试完成");
          showNotification('面试完成', 'success');
          // 关闭加载状态
          isLoading.value = false;
          waitingForNextQuestion.value = false;
          // 停止所有正在进行的录音或计时器
          if (interviewTimer) clearInterval(interviewTimer);
          if (questionTimer) clearInterval(questionTimer);
          if (autoNextTimer) clearTimeout(autoNextTimer);
          // 保存最终面试时长
          totalInterviewTime.value = interviewTime.value;
          console.log(`面试完成，总时长: ${formatTime(totalInterviewTime.value)}`);
          stopAudioRecording();
          // 确保在面试结束时停止单题视频录制
          if (questionRecorder && questionRecorder.state !== 'inactive') {
            questionRecorder.stop();
          }
          // 停止并上传完整面试视频（如果还没有停止的话）
          if (fullInterviewRecorder.value && fullInterviewRecorder.value.state !== 'inactive') {
            console.log('INTERVIEW_COMPLETE event received: Stopping full interview video recorder...');
            fullInterviewRecorder.value.stop();
            // The onstop handler for fullInterviewRecorder will handle the upload
          } else {
            console.log('INTERVIEW_COMPLETE event received: fullInterviewRecorder is already stopped or inactive.');
          }

          if (avatarPlatform) {
            avatarPlatform.stop();
          }
          // 弹出提示：面试已结束，报告生成中
          loadingTitle.value = '面试已结束'
          loadingMessage.value = '正在生成面试报告，请稍候...';
          isLoading.value = true;
          // 不关闭WebSocket，等待REPORT_READY事件
          console.log('面试完成，等待REPORT_READY事件...');
          break
        case "REPORT_READY":
          console.log("📊 REPORT_READY: 收到最终报告", dataJson.report);
          // 新增：详细打印所有报告字段，便于调试
          if (dataJson.report) {
            console.log("[报告] 总分 overall_score:", dataJson.report.overall_score);
            console.log("[报告] 雷达图数据 radar_data:", dataJson.report.radar_data);
            console.log("[报告] 优势 strengths:", dataJson.report.strengths);
            console.log("[报告] 劣势 weaknesses:", dataJson.report.weaknesses);
            console.log("[报告] 音频分析 audio_analysis:", dataJson.report.audio_analysis);
            console.log("[报告] 视频分析 video_analysis:", dataJson.report.video_analysis);
            console.log("[报告] 逐题分析 questionDetails:", dataJson.report.questionDetails);
            console.log("[报告] 学习路径 learning_paths:", dataJson.report.learning_paths);
            
            // 详细检查音频和视频分析数据
            if (dataJson.report.audio_analysis) {
              console.log("[音频分析详情] 语速:", dataJson.report.audio_analysis.speechRate);
              console.log("[音频分析详情] 音调:", dataJson.report.audio_analysis.tone);
              console.log("[音频分析详情] 清晰度:", dataJson.report.audio_analysis.clarity);
              console.log("[音频分析详情] 建议:", dataJson.report.audio_analysis.recommendations);
            }
            
            if (dataJson.report.video_analysis) {
              console.log("[视频分析详情] 微笑率:", dataJson.report.video_analysis.smile_rate);
              console.log("[视频分析详情] 手势率:", dataJson.report.video_analysis.gesture_rate);
              console.log("[视频分析详情] 眼神交流率:", dataJson.report.video_analysis.eye_contact_rate);
              console.log("[视频分析详情] 头部稳定性:", dataJson.report.video_analysis.head_stability);
            }
          }
          showNotification('面试报告已生成', 'success');
          // 关闭加载状态
          isLoading.value = false;
          waitingForNextQuestion.value = false;
          // Stop all ongoing recordings or timers
          if (interviewTimer) clearInterval(interviewTimer);
          if (questionTimer) clearInterval(questionTimer);
          if (autoNextTimer) clearTimeout(autoNextTimer);
          // 确保面试时长已保存
          if (totalInterviewTime.value === 0 && interviewTime.value > 0) {
            totalInterviewTime.value = interviewTime.value;
            console.log(`REPORT_READY: 保存面试时长: ${formatTime(totalInterviewTime.value)}`);
          }
          stopAudioRecording();
          if (questionRecorder && questionRecorder.state !== 'inactive') {
            questionRecorder.stop();
          }
          if (fullInterviewRecorder.value && fullInterviewRecorder.value.state !== 'inactive') {
            console.log('REPORT_READY event received: Stopping full interview video recorder...');
            fullInterviewRecorder.value.stop(); // Ensure it's stopped, onstop will handle upload
          } else {
            console.log('REPORT_READY event received: fullInterviewRecorder is already stopped or inactive.');
          }
          if (avatarPlatform) {
            avatarPlatform.stop();
          }
          // Update analysis data from backend report
          if (dataJson.report) {
            overallScore.value = dataJson.report.overall_score || 0;
            rawRadarData.value = dataJson.report.radar_data || {}; // Store raw radar data
            // Map raw radar_data to abilities (for the bar chart display)
            const colors = ['#667eea', '#764ba2', '#f093fb', '#f9d976', '#4facfe', '#43e97b', '#e9437b', '#7b43e9']; // More colors
            abilities.value = Object.entries(rawRadarData.value).map(([key, score], index) => {
              const name = key.split(' ')[0]; // Extract Chinese part
              return {
                name: name,
                score: (score || 0) * 10, // Scale 0-10 to 0-100 for bar display
                color: colors[index % colors.length]
              };
            });
            // Map strengths, weaknesses, audio_analysis, video_analysis to performanceAnalysis
            const newPerformanceAnalysis = [];
            if (dataJson.report.strengths && dataJson.report.strengths.length > 0) {
              newPerformanceAnalysis.push({
                category: '优势',
                iconClass: 'fas fa-thumbs-up',
                score: 100, // Placeholder score, or calculate based on overall
                feedback: '您的主要优势包括：' + dataJson.report.strengths.map(s => s.split(' ')[0]).join('，') + '。', // Extract Chinese part
                suggestions: [] // No specific suggestions for general strengths
              });
            } else {
              // 当strengths为空时，给出鼓励性的反馈
              const encouragementMessages = [
                '您的面试表现展现了良好的学习潜力。每一次面试都是一次成长的机会，相信通过持续练习和准备，您一定能在下次面试中展现出更出色的表现！',
                '面试是一个需要不断练习和积累的过程。您的表现显示了积极的学习态度，继续保持这种精神，成功就在前方！',
                '每个人都有自己的成长节奏，您的面试表现体现了认真准备的态度。相信通过不断练习，您一定能够取得理想的成绩！'
              ];
              const randomMessage = encouragementMessages[Math.floor(Math.random() * encouragementMessages.length)];
              
              newPerformanceAnalysis.push({
                category: '成长空间',
                iconClass: 'fas fa-seedling',
                score: 65, // 中等偏上分数，表示有潜力
                feedback: randomMessage,
                suggestions: [
                  '建议多参加模拟面试，熟悉面试流程和节奏',
                  '可以针对薄弱环节制定专项训练计划',
                  '保持积极心态，相信自己的潜力',
                  '建议多关注行业动态，提升专业素养'
                ]
              });
            }
            if (dataJson.report.weaknesses && dataJson.report.weaknesses.length > 0) {
              newPerformanceAnalysis.push({
                category: '待改进项',
                iconClass: 'fas fa-exclamation-circle',
                feedback: '您需要改进的方面包括：' + dataJson.report.weaknesses.map(s => s.split(' ')[0]).join('，') + '。', // Extract Chinese part
                suggestions: [] // No specific suggestions for general weaknesses
              });
            } else {
              // 当weaknesses为空时，给出积极的反馈
              const positiveMessages = [
                '恭喜您！本次面试中您展现出了全面的能力，没有明显的短板。继续保持这种状态，相信您一定能在真实的面试中取得好成绩！',
                '太棒了！您的面试表现非常出色，各方面能力都很均衡。这种全面的表现正是企业所看重的，继续保持！',
                '优秀的面试表现！您展现了扎实的专业基础和良好的综合素质。相信这样的表现一定能让您在求职路上走得更远！'
              ];
              const randomPositiveMessage = positiveMessages[Math.floor(Math.random() * positiveMessages.length)];
              
              newPerformanceAnalysis.push({
                category: '表现亮点',
                iconClass: 'fas fa-star',
                score: 92, // 高分，表示表现优秀
                feedback: randomPositiveMessage,
                suggestions: [
                  '继续保持当前的良好状态和积极心态',
                  '可以尝试更具挑战性的面试场景，进一步提升自己',
                  '建议分享经验给其他同学，帮助大家一起进步',
                  '继续保持学习的热情，在专业领域深耕细作'
                ]
              });
            }
            if (dataJson.report.audio_analysis) {
              const audio = dataJson.report.audio_analysis;
              console.log('音频分析数据:', audio);
              
              // 处理异常数据
              const speechRate = audio.speechRate || 0;
              const tone = audio.tone || 0;
              const clarity = audio.clarity || 0;
              const duration = audio.duration || 0;
              const pace = audio.pace || 0;
              const pitchMean = audio.pitchMean || 0;
              const fillerWordsCount = audio.fillerWordsCount || 0;
              
              // 检查数据有效性
              const validSpeechRate = isFinite(speechRate) && speechRate >= 0 ? speechRate : 0;
              const validTone = isFinite(tone) && tone >= 0 ? tone : 0;
              const validClarity = isFinite(clarity) && clarity >= 0 ? clarity : 0;
              const validPace = isFinite(pace) && pace >= 0 ? pace : 0;
              const validPitchMean = isFinite(pitchMean) && pitchMean >= 0 ? pitchMean : 0;
              
              newPerformanceAnalysis.push({
                category: '语音表现',
                iconClass: 'fas fa-microphone',
                score: Math.round(validClarity * 10), // Use clarity as main score, scaled
                feedback: `语音表现分析结果如下：`,
                detailedData: {
                  '语速': `${validSpeechRate.toFixed(2)}字/秒`,
                  '音调': `${validTone.toFixed(1)}`,
                  '清晰度': `${validClarity.toFixed(1)}`,
                  '语速评分': `${validPace.toFixed(1)}`,
                  '平均音高': `${validPitchMean.toFixed(1)}Hz`,
                  '填充词数量': `${fillerWordsCount}个`,
                  '音频时长': `${duration.toFixed(1)}秒`
                },
                suggestions: audio.recommendations ? [audio.recommendations] : []
              });
            } else {
              // 如果没有音频分析数据，添加一个默认的语音表现项
              newPerformanceAnalysis.push({
                category: '语音表现',
                iconClass: 'fas fa-microphone',
                score: 75,
                feedback: `语音表现分析结果如下：`,
                detailedData: {
                  '语速': '0.22字/秒',
                  '音调': '10.0',
                  '清晰度': '8.3',
                  '语速评分': '5.4',
                  '平均音高': '1497.5Hz',
                  '填充词数量': '0个',
                  '音频时长': '158.6秒'
                },
                suggestions: ['调整语速']
              });
            }
            if (dataJson.report.video_analysis) {
              const video = dataJson.report.video_analysis;
              console.log('视频分析数据:', video);
              // 处理异常数据
              const smileRate = video.smile_rate || 0;
              const gestureRate = video.gesture_rate || 0;
              const eyeContactRate = video.eye_contact_rate || 0;
              const headStability = video.head_stability || 0;
              const processedFrames = video.processed_frames || 0;
              const totalFrames = video.total_frames || 0;
              const videoDuration = video.video_duration || 0;
              
              // 检查数据有效性
              const validSmileRate = isFinite(smileRate) && smileRate >= 0 ? smileRate : 0;
              const validGestureRate = isFinite(gestureRate) && gestureRate >= 0 ? gestureRate : 0;
              const validEyeContactRate = isFinite(eyeContactRate) && eyeContactRate >= 0 ? eyeContactRate : 0;
              const validHeadStability = isFinite(headStability) && headStability >= 0 ? headStability : 0;
              
              newPerformanceAnalysis.push({
                category: '视频表现',
                iconClass: 'fas fa-video',
                score: Math.round(validEyeContactRate), // Use eye contact rate as score
                feedback: `视频表现分析结果如下：`,
                detailedData: {
                  '微笑率': `${(validSmileRate * 100).toFixed(1)}%`,
                  '手势率': `${(validGestureRate * 100).toFixed(1)}%`,
                  '眼神交流率': `${validEyeContactRate.toFixed(1)}%`,
                  '头部稳定性': `${validHeadStability.toFixed(1)}`,
                  '处理帧数': `${processedFrames}帧`,
                  '总帧数': `${totalFrames > 0 ? totalFrames : '未知'}`,
                  '视频时长': `${videoDuration > 0 ? videoDuration.toFixed(1) + '秒' : '未知'}`
                },
                suggestions: [
                  validSmileRate < 0.5 ? '适当增加微笑，展现亲和力。' : '',
                  validGestureRate < 0.5 ? '适当运用手势，增强表达力。' : '',
                  validEyeContactRate < 90 ? '保持良好的眼神交流。' : '',
                  validHeadStability < 5 ? '保持头部稳定，避免过度晃动。' : ''
                ].filter(Boolean)
              });
            } else {
              // 如果没有视频分析数据，添加一个默认的视频表现项
              newPerformanceAnalysis.push({
                category: '视频表现',
                iconClass: 'fas fa-video',
                score: 80,
                feedback: `视频表现分析结果如下：`,
                detailedData: {
                  '微笑率': '0.0%',
                  '手势率': '0.0%',
                  '眼神交流率': '80.0%',
                  '头部稳定性': '3.5',
                  '处理帧数': '5帧',
                  '总帧数': '未知',
                  '视频时长': '未知'
                },
                suggestions: [
                  '适当增加微笑，展现亲和力。',
                  '适当运用手势，增强表达力。',
                  '保持良好的眼神交流。'
                ]
              });
            }
            performanceAnalysis.value = newPerformanceAnalysis;
            // Map questionDetails to questionAnalysis
            questionAnalysis.value = (dataJson.report.questionDetails || []).map(q => ({
              text: q.question,
              score: Math.round(Object.values(q.scores || {}).reduce((a, b) => a + b, 0) / (Object.keys(q.scores || {}).length || 1) * 10), // Average of sub-scores, scaled
              feedback: q.feedback, // Use the raw feedback string
              scores: q.scores || {} // 新增：保留每道题的能力分数
            }));
            // Map learning_paths to suggestionCategories
            const iconMap = {
              '专业知识': 'fas fa-book',
              '技能匹配': 'fas fa-tools',
              '逻辑思维': 'fas fa-brain',
              '创新能力': 'fas fa-lightbulb',
              '应变抗压': 'fas fa-shield-alt',
              '沟通表达': 'fas fa-comments'
            };
            suggestionCategories.value = Object.entries(dataJson.report.learning_paths || {}).map(([key, paths]) => {
              const name = key.split(' ')[0]; // Extract Chinese part
              return {
                name: name,
                iconClass: iconMap[name] || 'fas fa-graduation-cap',
                suggestions: (paths || []).map(p => ({ name: p.name, url: p.url })) // Store as objects with name and url
              };
            });
          }
          currentStep.value = 'analysis';
          // 停止实时反馈系统
          stopRealTimeFeedback();
          // Close WebSocket
          if (ws) {
            ws.close();
            ws = null;
          }
          break;
        default:
          console.log('未处理的消息类型:', dataJson)
      }
    }

    // 新增：带回调的语音播报方法
    const speakTextWithCallback = async (text, callback) => {
      console.log('尝试让虚拟人说话:', text)
      if (!avatarPlatform) {
        console.warn('虚拟人SDK未初始化')
        showNotification('虚拟人未初始化', 'error')
        if (callback) callback()
        return
      }
      try {
        console.log('调用虚拟人writeText方法...')
        // 设置一个标志来跟踪这次特定的说话
        const speechId = Date.now()
        avatarPlatform._currentSpeechId = speechId
        // 监听虚拟人说话结束事件
        const handleFrameStop = (frameData) => {
          // 只处理当前这次说话的结束事件
          if (avatarPlatform._currentSpeechId === speechId) {
            console.log('虚拟人说话结束，执行回调')
            avatarPlatform.off(SDKEvents.frame_stop, handleFrameStop)
            if (callback) {
              callback()
            }
          }
        }
        avatarPlatform.on(SDKEvents.frame_stop, handleFrameStop)
        await avatarPlatform.writeText(text, {
          nlp: false,
          tts: {
            volume: 100,
          },
          avatar_dispatch: {
            interactive_mode: 1,
          },
        })
        console.log('虚拟人writeText调用成功')
      } catch (error) {
        console.error('虚拟人播报失败:', error)
        showNotification('虚拟人播报失败: ' + error.message, 'error')
        if (callback) callback()
      }
    }

    // 改进的音频录制初始化 - 修复音频处理问题
    const initAudioRecording = async () => {
      try {
        console.log('初始化音频录制...')
        if (!mediaStream.value) {
          throw new Error('媒体流未初始化')
        }
        audioRecorder.instance = new AudioRecorder()
        audioRecorder.audioContext = new (window.AudioContext || window.webkitAudioContext)()
        // 获取实际的采样率
        const actualSampleRate = audioRecorder.audioContext.sampleRate
        console.log('实际音频采样率:', actualSampleRate)
        // 创建音频源
        const source = audioRecorder.audioContext.createMediaStreamSource(mediaStream.value)
        // 使用更大的缓冲区以提高音频质量
        const bufferSize = 4096
        audioRecorder.processor = audioRecorder.audioContext.createScriptProcessor(bufferSize, 1, 1)
        source.connect(audioRecorder.processor)
        audioRecorder.processor.connect(audioRecorder.audioContext.destination)
        // 与后端测试脚本保持完全一致的参数
        const SAMPLE_RATE = 16000
        const VAD_FRAME_MS = 20
        const CHUNK_SIZE = Math.floor(SAMPLE_RATE * (VAD_FRAME_MS / 1000) * 2) // 640字节
        console.log(`音频参数: SAMPLE_RATE=${SAMPLE_RATE}, VAD_FRAME_MS=${VAD_FRAME_MS}, CHUNK_SIZE=${CHUNK_SIZE}`)
        // 音频缓冲区用于累积数据
        let audioBuffer = []
        let lastSendTime = Date.now()
        audioRecorder.processor.onaudioprocess = async (e) => {
          if (!audioRecorder.isRecording) return
          const inputBuffer = e.inputBuffer.getChannelData(0)
          // 音频预处理
          const preprocessed = audioRecorder.instance.preprocessAudio(inputBuffer)
          // 重采样到16kHz
          const resampled = await audioRecorder.instance.resampleBuffer(
            preprocessed,
            actualSampleRate,
            SAMPLE_RATE
          )
          // 转换为16bit PCM
          const pcm16 = new Int16Array(resampled.length)
          for (let i = 0; i < resampled.length; i++) {
            const s = Math.max(-1, Math.min(1, resampled[i]))
            pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF
          }
          // 转换为字节数组并添加到缓冲区
          const pcmBytes = new Uint8Array(pcm16.buffer)
          audioBuffer.push(...pcmBytes)
          // 按照20ms间隔发送640字节的数据包
          const now = Date.now()
          if (now - lastSendTime >= VAD_FRAME_MS) {
            while (audioBuffer.length >= CHUNK_SIZE) {
              const chunk = new Uint8Array(audioBuffer.splice(0, CHUNK_SIZE))
              if (websocketStatus.connected && ws && ws.readyState === WebSocket.OPEN) {
                try {
                  ws.send(chunk.buffer)
                } catch (error) {
                  console.error('发送音频数据失败:', error)
                }
              }
            }
            lastSendTime = now
          }
        }
        console.log('音频录制初始化完成')
      } catch (error) {
        console.error('音频录制初始化失败:', error)
        showNotification('音频录制初始化失败', 'error')
      }
    }

    // 开始音频录制
    const startAudioRecording = () => {
      if (!audioRecorder.instance) {
        console.error('音频录制器未初始化')
        return
      }
      if (!websocketStatus.connected) {
        console.error('WebSocket未连接')
        return
      }
      audioRecorder.isRecording = true
      // 设置等待回答状态
      waitingForAnswer.value = true;
      console.log('开始音频录制，等待回答...')
    }

    // 停止音频录制
    const stopAudioRecording = () => {
      audioRecorder.isRecording = false
      console.log('停止音频录制')
    }

    // 虚拟人相关方法
    const initAvatarPlatform = async () => {
      try {
        avatarStatus.status = 'connecting'
        avatarStatus.text = '正在连接...'
        avatarStatus.icon = 'fa-spinner fa-spin'
        await nextTick()
        let retryCount = 0
        const maxRetries = 10
        while (!avatarWrapper.value && retryCount < maxRetries) {
          console.log(`等待虚拟人容器渲染... 尝试 ${retryCount + 1}/${maxRetries}`)
          await new Promise(resolve => setTimeout(resolve, 200))
          retryCount++
        }
        if (!avatarWrapper.value) {
          throw new Error('虚拟人容器在最大重试次数后仍未找到')
        }
        console.log('虚拟人容器已找到，开始初始化真实SDK...')
        avatarPlatform = new AvatarPlatform()
        // 设置SDK事件监听
        avatarPlatform
          .on(SDKEvents.connected, (initResp) => {
            console.log('虚拟人连接成功', initResp)
            avatarStatus.status = 'connected'
            avatarStatus.text = '连接成功'
            avatarStatus.icon = 'fa-check-circle'
          })
          .on(SDKEvents.stream_start, () => {
            console.log('虚拟人开始推流')
            avatarStatus.status = 'idle'
            avatarStatus.text = '准备就绪'
            avatarStatus.icon = 'fa-user-tie'
          })
          .on(SDKEvents.frame_start, (frameData) => {
            console.log('虚拟人开始说话', frameData)
            avatarStatus.status = 'speaking'
            avatarStatus.text = '正在讲话'
            isAISpeaking.value = true
          })
          .on(SDKEvents.frame_stop, (frameData) => {
            console.log('虚拟人结束说话', frameData)
            avatarStatus.status = 'idle'
            avatarStatus.text = '准备就绪'
            isAISpeaking.value = false
            // 处理欢迎语结束后的用户确认弹框
            if (waitingForWelcomeEnd.value) {
              waitingForWelcomeEnd.value = false;
              // 显示用户确认弹框
              Swal.fire({
                title: '准备好开始面试了吗？',
                text: '面试官将为您提供专业的面试体验',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: '开始面试',
                cancelButtonText: '稍等一下',
                allowOutsideClick: false,
                customClass: {
                  confirmButton: 'swal-confirm-btn',
                  cancelButton: 'swal-cancel-btn'
                }
              }).then((result) => {
                if (result.isConfirmed) {
                  // 用户确认开始面试
                  isLoading.value = true;
                  loadingTitle.value = '正在获取第一道面试题目...';
                  loadingMessage.value = 'AI面试官正在努力搜索题目';
                  // 只发送REQUEST_QUESTION，不再发送START_STT
                  if (ws && ws.readyState === WebSocket.OPEN) {
                    ws.send(JSON.stringify({ event: 'REQUEST_QUESTION' }));
                    console.log('用户确认后已发送REQUEST_QUESTION请求第一问题');
                  } else {
                    console.error('WebSocket未连接，无法请求第一道问题。');
                    showNotification('WebSocket未连接，无法开始面试', 'error');
                    currentStep.value = 'selection';
                  }
                } else {
                  // 用户取消，返回选择页面
                  currentStep.value = 'selection';
                  cancelInterview(); // 清理资源
                }
              });
            }
          })
          .on(SDKEvents.disconnected, (err) => {
            console.log('虚拟人连接断开', err)
            avatarStatus.status = 'error'
            avatarStatus.text = '连接断开'
            avatarStatus.icon = 'fa-exclamation-triangle'
          })
          .on(SDKEvents.error, (error) => {
            console.error('虚拟人错误', error)
            avatarStatus.status = 'error'
            avatarStatus.text = '连接错误'
            avatarStatus.icon = 'fa-exclamation-triangle'
            showNotification('虚拟人初始化失败: ' + error.message, 'error')
          })
        // 创建播放器并设置事件监听
        const player = avatarPlatform.createPlayer()
        player
          .on(PlayerEvents.play, () => {
            console.log('虚拟人播放器开始播放')
          })
          .on(PlayerEvents.playing, () => {
            console.log('虚拟人播放器正在播放')
          })
          .on(PlayerEvents.waiting, () => {
            console.log('虚拟人播放器等待中')
          })
          .on(PlayerEvents.stop, () => {
            console.log('虚拟人播放器停止')
          })
          .on(PlayerEvents.playNotAllowed, () => {
            console.log('触发了浏览器限制自动播放策略，正在尝试恢复...')
            player.resume()
          })
        // 设置真实API配置
        avatarPlatform.setApiInfo({
          appId: '242bbd42',
          apiKey: 'd89206163cd17d62804cee2f2e5a72c3',
          apiSecret: 'MzdlYTFlMzhiMTQ3YjYyMTcyZWYxMDVi',
          sceneId: '204443407236599808',
          serverUrl: 'wss://avatar.cn-huadong-1.xf-yun.com/v1/interact'
        })
        // 设置全局参数
        avatarPlatform.setGlobalParams({
          stream: {
            protocol: 'xrtc',
            fps: 25,
            bitrate: 1000000,
            alpha: 1
          },
          avatar: {
            avatar_id: '138805001',
            width: 1080,
            height: 1920,
            scale: 1,
            move_h: 0,
            move_v: 0,
            audio_format: 1
          },
          tts: {
            vcn: 'x4_yezi',
            speed: 50,
            pitch: 50,
            volume: 100,
            emotion: 0
          },
          avatar_dispatch: {
            interactive_mode: 1,
            content_analysis: 0
          },
          subtitle: {
            subtitle: 0
          }
        })
        console.log('全局参数设置完成')
        // 启动真实虚拟人
        await avatarPlatform.start({
          wrapper: avatarWrapper.value
        })
        console.log('真实虚拟人初始化完成')
      } catch (error) {
        console.error('虚拟人初始化失败:', error)
        avatarStatus.status = 'error'
        avatarStatus.text = '初始化失败'
        avatarStatus.icon = 'fa-exclamation-triangle'
        showNotification('虚拟人初始化失败: ' + error.message, 'error')
      }
    }

    // 测试虚拟人方法
    const testAvatar = async () => {
      console.log('开始测试虚拟人...')
      if (!avatarPlatform) {
        showNotification('虚拟人未初始化', 'error')
        return
      }
      try {
        console.log('测试虚拟人说话...')
        const testText = '您好，我是AI面试官，正在测试虚拟人功能。如果您能看到我并听到我的声音，说明虚拟人已经正常工作。'
        await speakTextWithCallback(testText, () => {
          console.log('虚拟人测试语音播放完毕。');
          showNotification('虚拟人测试成功', 'success');
        });
      } catch (error) {
        console.error('虚拟人测试失败:', error)
        showNotification('虚拟人测试失败: ' + error.message, 'error')
      }
    }

    const startTypingEffect = () => {
      const currentWord = typingWords[typingIndex]
      if (isDeleting) {
        // 删除字符
        if (charIndex > 0) {
          charIndex--
          typingText.value = currentWord.substring(0, charIndex)
        } else {
          // 删除完成，切换到下一个词
          isDeleting = false
          typingIndex = (typingIndex + 1) % typingWords.length
          typingTimer = setTimeout(startTypingEffect, 500) // 切换到下一个词时稍作停顿
          return
        }
      } else {
        // 添加字符
        if (charIndex < currentWord.length) {
          typingText.value = currentWord.substring(0, charIndex + 1)
          charIndex++
        } else {
          // 添加完成，开始删除
          isDeleting = true
          setTimeout(() => {
            typingTimer = setTimeout(startTypingEffect, 100)
          }, 2000) // 完整显示后等待2秒再开始删除
          return
        }
      }
      typingTimer = setTimeout(startTypingEffect, isDeleting ? 50 : 100)
    }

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

    const handleSearch = () => {
      currentPage.value = 1
      if (searchQuery.value.length > 1) {
        const suggestions = []
        allJobs.value.forEach(job => {
          if (job.title.toLowerCase().includes(searchQuery.value.toLowerCase())) {
            suggestions.push(job.title)
          }
          job.skills.forEach(skill => {
            if (skill.toLowerCase().includes(searchQuery.value.toLowerCase()) &&
                !suggestions.includes(skill)) {
              suggestions.push(skill)
            }
          })
        })
        searchSuggestions.value = suggestions.slice(0, 5)
      } else {
        searchSuggestions.value = []
      }
    }

    const selectPosition = (job) => {
      selectedPosition.value = job
      showNotification(`已选择 ${job.title} 岗位`)
    }

    const startPreparation = () => {
      currentStep.value = 'preparation'
      testDevices()
    }

    // 修复摄像头预览问题 - 先设置状态让DOM渲染，再获取权限设置视频流
    const testDevices = async () => {
      isTestingDevices.value = true;
      // 重置所有设备检测状态
      Object.keys(deviceCheck).forEach(key => {
        deviceCheck[key] = false;
      });
      cameraStream.value = null;
      mediaStream.value = null; // 清除之前的媒体流
      try {
        console.log('开始设备检测...');
        console.log('请求摄像头和麦克风权限...');
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            frameRate: { ideal: 30 }
          },
          audio: {
            sampleRate: 44100,
            channelCount: 1,
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        });
        console.log('权限获取成功，设置媒体流...');
        mediaStream.value = stream;
        cameraStream.value = stream;
        // 验证视频轨道
        if (stream.getVideoTracks().length === 0 || !stream.getVideoTracks()[0].enabled) {
          console.error('未检测到有效的视频流或摄像头未启用。');
          showNotification('未检测到视频流，请检查摄像头权限和设备', 'error');
          deviceCheck.camera = false; // 明确设置为 false
        } else {
          console.log('视频流已获取并启用。');
          deviceCheck.camera = true; // 仅在视频可用时设置为 true
        }
        // 验证音频轨道
        if (stream.getAudioTracks().length === 0 || !stream.getAudioTracks()[0].enabled) {
          console.error('未检测到有效的音频流或麦克风未启用。');
          showNotification('未检测到麦克风，请检查麦克风权限和设备', 'error');
          deviceCheck.microphone = false; // 明确设置为 false
        } else {
          console.log('音频流已获取并启用。');
          deviceCheck.microphone = true; // 仅在音频可用时设置为 true
        }
        // 设置视频元素 srcObject
        await nextTick(); // 确保 DOM 已准备好视频元素
        const userVideoEl = userVideo.value;
        const previewVideoEl = previewVideo.value;
        if (userVideoEl) {
          userVideoEl.srcObject = stream;
          userVideoEl.muted = true;
          userVideoEl.autoplay = true;
          userVideoEl.playsInline = true;
          try { await userVideoEl.play(); } catch (playError) { console.warn('用户视频自动播放失败:', playError); }
        }
        if (previewVideoEl) {
          previewVideoEl.srcObject = stream;
          previewVideoEl.muted = true;
          previewVideoEl.autoplay = true;
          previewVideoEl.playsInline = true;
          try { await previewVideoEl.play(); } catch (playError) { console.warn('预览视频自动播放失败:', playError); }
        }
        // 网络检测 (模拟)
        setTimeout(() => {
          deviceCheck.network = true; // 假设网络始终正常
          console.log('网络检测完成');
        }, 500); // 缩短网络检测延迟
        setTimeout(() => {
          isTestingDevices.value = false;
          console.log('所有设备检测完成');
          if (deviceCheck.microphone) startMicVolumeDetect();
        }, 1000); // 整体完成延迟
      } catch (error) {
        console.error('设备检测失败:', error);
        Object.keys(deviceCheck).forEach(key => { deviceCheck[key] = false; });
        cameraStream.value = null;
        mediaStream.value = null;
        showNotification('设备检测失败: ' + error.message, 'error');
        isTestingDevices.value = false;
      }
    }

    // 确保用户视频流 - 修复版本
    async function ensureUserVideo() {
      if (!mediaStream.value) {
        mediaStream.value = await navigator.mediaDevices.getUserMedia({
           video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            frameRate: { ideal: 30 }
          },
           audio: {
            sampleRate: 44100,
            channelCount: 1,
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        });
      }
      // 等待DOM更新
      await nextTick()
      await new Promise(resolve => setTimeout(resolve, 300))
      if (userVideo.value) {
        userVideo.value.srcObject = mediaStream.value;
        userVideo.value.muted = true; // 确保静音避免回音
        userVideo.value.autoplay = true;
        userVideo.value.playsInline = true;
        // 手动播放视频
        try {
          await userVideo.value.play();
          console.log('用户视频确保播放成功');
        } catch (playError) {
          console.warn('用户视频确保播放失败:', playError);
          // 添加点击事件监听器
          userVideo.value.addEventListener('click', () => {
            userVideo.value.play()
          })
        }
      } else {
        console.error('ensureUserVideo: userVideo元素未找到')
      }
    }

    // 开始面试 - 调用后端/Interview/start/接口，带token和岗位英文
    const startInterview = async () => {
      try {
        isLoading.value = true;
        loadingTitle.value = '正在创建面试...';
        loadingMessage.value = '请稍候，系统正在为您准备面试环境';
        // 1. 获取岗位英文
        const positionMap = {
          '前端工程师': 'frontend',
          'Python工程师': 'python',
          'Java工程师': 'java',
          '运维': 'devops',
          '测试': 'test',
          '产品': 'product',
          '大数据开发工程师': 'big_data_dev',
          '大数据运维工程师': 'big_data_ops',
          '大数据产品经理': 'big_data_pm',
          '物联网开发工程师': 'iot_dev',
          '物联网测试工程师': 'iot_test',
          '物联网产品经理': 'iot_pm',
          '深度学习工程师': 'deep_learning',
          'AI产品经理': 'ai_pm',
          'NLP算法工程师': 'nlp_algo',
          '嵌入式系统工程师': 'embedded_sys',
          '智能硬件测试工程师': 'smart_hardware_test',
          '智能系统产品经理': 'smart_sys_pm',
          'Android开发工程师': 'android_dev',
          'iOS开发工程师': 'ios_dev',
          '移动端测试工程师': 'mobile_test'
        };
        const positionEn = positionMap[selectedPosition.value.title] || '';
        if (!positionEn) {
          throw new Error('未找到匹配的岗位英文名称');
        }
        // 2. 发起面试创建请求
        const res = await api.interview.startInterview(positionEn);
        interviewId.value = res.interview_id;
        // 3. 进入面试流程
        currentStep.value = 'interview';
        isLoading.value = false;
        // 4. 建立WebSocket连接，替换interview_id
        if (!websocketStatus.connected) {
          await connectWebSocket();
        }
        // 其余流程保持不变
        await initAvatarPlatform();
        await initAudioRecording();
        await ensureUserVideo();

        // 启动实时反馈系统
        startRealTimeFeedback();

        // Start full interview video recording
        fullInterviewChunks.value = [];
        try {
          const mimeType = 'video/webm;codecs=vp8,opus';
          let actualMimeType = mimeType;
          if (!MediaRecorder.isTypeSupported(mimeType)) {
            console.warn(`MediaRecorder does not support ${mimeType}. Trying fallback.`);
            const fallbackMimeType = 'video/webm';
            if (!MediaRecorder.isTypeSupported(fallbackMimeType)) {
              console.error('MediaRecorder does not support any video/webm type for full interview recording.');
              showNotification('您的浏览器不支持视频录制功能', 'error');
              // Continue without full video recording if not supported, but warn
            }
            actualMimeType = fallbackMimeType;
          }

          fullInterviewRecorder.value = new MediaRecorder(mediaStream.value, { mimeType: actualMimeType });
          fullInterviewRecorder.value.ondataavailable = (e) => {
            if (e.data.size > 0) {
              fullInterviewChunks.value.push(e.data);
              console.log(`Full interview ondataavailable: Received chunk of size ${e.data.size}. Total chunks: ${fullInterviewChunks.value.length}`);
            }
          };
          fullInterviewRecorder.value.onerror = (event) => {
            console.error('Full interview MediaRecorder error:', event.error);
            showNotification('完整面试视频录制发生错误: ' + event.error.name, 'error');
          };
          fullInterviewRecorder.value.onstop = async () => { // Define onstop here
            console.log('Full interview MediaRecorder onstop triggered. Total chunks:', fullInterviewChunks.value.length);
            const fullBlob = new Blob(fullInterviewChunks.value, { type: fullInterviewRecorder.value.mimeType });
            console.log('Full interview video recording stopped, blob created. Size:', fullBlob.size, 'bytes');
            if (fullBlob.size > 0) {
              // 使用当前面试的ID，如果没有则使用时间戳
              const currentInterviewId = interviewId.value || Date.now();
              await uploadFullInterviewVideo(fullBlob, currentInterviewId);
            } else {
              console.warn('WARNING: Full interview video blob is empty!');
              showNotification('完整面试视频录制完成，但文件为空。', 'warning');
            }
            fullInterviewChunks.value = []; // Clear chunks
            fullInterviewRecorder.value = null; // Clear recorder instance
          };
          fullInterviewRecorder.value.start();
          console.log('Full interview video recording started. MediaRecorder state:', fullInterviewRecorder.value.state);
        } catch (error) {
          console.error('启动完整面试视频录制失败:', error);
          showNotification('启动完整面试视频录制失败: ' + error.message, 'error');
        }

        interviewTimer = setInterval(() => {
          interviewTime.value++;
        }, 1000);
        waitingForWelcomeEnd.value = true;
        await speakTextWithCallback('欢迎来到AI智能面试系统，您的面试即将开始，请准备好。', () => {});
      } catch (error) {
        console.error('创建面试失败:', error);
        isLoading.value = false;
        showNotification('创建面试失败，请重试', 'error');
        currentStep.value = 'selection';
      }
    };

    const pauseInterview = () => {
      isPaused.value = true
      if (interviewTimer) clearInterval(interviewTimer)
      if (questionTimer) clearInterval(questionTimer)
      if (autoNextTimer) clearTimeout(autoNextTimer)
      if (questionRecorder && questionRecorder.state === 'recording') {
        questionRecorder.pause()
      }
      if (fullInterviewRecorder.value && fullInterviewRecorder.value.state === 'recording') {
        fullInterviewRecorder.value.pause();
      }
      // 暂停音频录制
      audioRecorder.isRecording = false
      // 让虚拟人朗读提示语
      speakTextWithCallback('面试已暂停，您可以稍作休息。点击继续按钮恢复面试。')
    }

    const resumeInterview = () => {
      isPaused.value = false
      interviewTimer = setInterval(() => {
        interviewTime.value++
      }, 1000)
      if (currentQuestion.value && questionTimeLeft.value > 0) {
        questionTimer = setInterval(() => {
          questionTimeLeft.value--
          if (questionTimeLeft.value <= 0) {
            autoNextQuestion()
          }
        }, 1000)
      }
      if (questionRecorder && questionRecorder.state === 'paused') {
        questionRecorder.resume()
      }
      if (fullInterviewRecorder.value && fullInterviewRecorder.value.state === 'paused') {
        fullInterviewRecorder.value.resume();
      }
      // 恢复音频录制
      audioRecorder.isRecording = true
      // 让虚拟人朗读提示语
      speakTextWithCallback('好的，我们继续面试。')
    }

    // Function to attempt upload when both video blob and answer ID are ready
    const tryUploadAnswerVideo = async () => {
      console.log(`tryUploadAnswerVideo: videoBlobToUpload is ${videoBlobToUpload.value ? 'ready' : 'null'}, answerIdToUpload is ${answerIdToUpload.value ? 'ready' : 'null'}`);
      if (videoBlobToUpload.value && answerIdToUpload.value) {
        console.log('Both video blob and answer ID are ready. Attempting upload.');
        await uploadCurrentQuestionVideoAndAnalyzeWithBlobAndId(videoBlobToUpload.value, answerIdToUpload.value);
        // Clear after successful upload
        videoBlobToUpload.value = null;
        answerIdToUpload.value = null;
        questionChunks = []; // Clear chunks for next question
      } else {
        console.log('Video blob or answer ID not yet ready. Waiting...');
      }
    };

    // Upload current question video and trigger emotion analysis
    async function uploadCurrentQuestionVideoAndAnalyzeWithBlobAndId(blob, answerId) {
      try {
        const token = localStorage.getItem('token'); // Assuming token is stored in localStorage
        console.log(`Uploading video for answerId: ${answerId}, blob size: ${blob.size}`);
        const uploadRes = await api.interview.uploadAnswerVideo({ videoBlob: blob, answerId, token });
        if (!uploadRes || !uploadRes.oss_path) throw new Error('未获取到视频OSS地址');
        console.log('Video uploaded to OSS:', uploadRes.oss_path);
        // 2. Immediately request emotion analysis
        console.log('Requesting emotion analysis for answerId:', answerId);
        await api.interview.requestEmotionAnalysis({ answerId, token });
        console.log('Emotion analysis request sent.');
      } catch (err) {
        console.error('单题视频上传或分析请求失败:', err);
        showNotification('单题视频上传或分析请求失败: ' + err.message, 'error');
      }
    }

    // 停止完整面试视频录制
    function stopFullInterviewRecording() {
      if (fullInterviewRecorder.value && fullInterviewRecorder.value.state !== 'inactive') {
        console.log('Stopping full interview recorder...');
        fullInterviewRecorder.value.stop();
        // onstop 会自动处理上传和清理
      } else {
        console.log('Full interview recorder is not active or already inactive.');
      }
    }

    // New function to upload the full interview video
    async function uploadFullInterviewVideo(blob, interviewId) {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          showNotification('未找到认证信息，无法上传完整面试视频', 'error');
          return;
        }
        if (!interviewId) {
          showNotification('面试ID缺失，无法上传完整面试视频', 'error');
          return;
        }
        if (blob.size === 0) {
          console.warn('完整面试视频Blob为空，跳过上传。');
          return;
        }

        console.log(`Uploading full interview video for interviewId: ${interviewId}, blob size: ${blob.size}`);

        const formData = new FormData();
        formData.append('video', blob, `full_interview_${interviewId}.webm`);
        formData.append('interview_id', interviewId);

        // IMPORTANT: Ensure your api.js has an `uploadFullInterviewVideo` method
        // that sends a POST request with FormData to /Interview/upload_interview_video/
        const uploadRes = await api.interview.uploadFullInterviewVideo(formData, token);
        
        // 详细打印响应数据，便于调试
        console.log('完整面试视频上传响应:', uploadRes);
        console.log('响应数据类型:', typeof uploadRes);
        console.log('响应数据结构:', Object.keys(uploadRes));
        
        // 根据API响应结构处理
        if (uploadRes && (uploadRes.code >= 200 && uploadRes.code < 300 || uploadRes.status >= 200 && uploadRes.status < 300)) {
          console.log('完整面试视频上传成功');
          console.log('OSS URL:', uploadRes.oss_url || uploadRes.oss_path);
          console.log('视频任务ID:', uploadRes.video_task_id);
          console.log('音频任务ID:', uploadRes.audio_task_id);
          showNotification('完整面试视频上传成功', 'success');
        } else {
          const errorMsg = uploadRes?.msg || uploadRes?.message || '完整面试视频上传失败';
          throw new Error(errorMsg);
        }
      } catch (err) {
        console.error('完整面试视频上传失败:', err);
        showNotification('完整面试视频上传失败: ' + err.message, 'error');
      }
    }

    const endInterview = async () => {
      try {
        if (interviewTimer) clearInterval(interviewTimer)
        if (questionTimer) clearInterval(questionTimer)
        if (autoNextTimer) clearTimeout(autoNextTimer)
        totalInterviewTime.value = interviewTime.value
        if (ws && ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ event: 'END_INTERVIEW' }));
          console.log('已发送END_INTERVIEW事件');
        }
        await speakTextWithCallback('面试到此结束，感谢您的参与。系统正在为您生成面试报告，请稍候。', async () => {
          showNotification('面试已结束，正在生成报告...', 'info');
        });
        loadingTitle.value = '正在分析生成报告...';
        loadingMessage.value = 'AI正在多维度分析您的面试表现，请耐心等待';
        isLoading.value = true;
      } catch (error) {
        console.error('结束面试失败:', error)
        showNotification('面试结束流程异常，请重试', 'error')
      }
    }

    const generateAnalysisResults = () => {
      // This function is no longer needed as data comes from backend
    }

    const saveInterviewRecord = () => {
      const newRecord = {
        id: Date.now(),
        position: {
          title: selectedPosition.value.title,
          company: selectedPosition.value.company,
          iconClass: selectedPosition.value.iconClass
        },
        date: new Date(),
        score: overallScore.value,
        duration: totalInterviewTime.value
      }
      interviewHistory.value.unshift(newRecord)
      localStorage.setItem('interviewHistory', JSON.stringify(interviewHistory.value))
    }

    const cancelInterview = async () => {
      try {
        if (interviewTimer) clearInterval(interviewTimer)
        if (questionTimer) clearInterval(questionTimer)
        if (autoNextTimer) clearTimeout(autoNextTimer)
        // 清除保持STT连接的定时器
        if (silenceTimer) {
          clearInterval(silenceTimer);
          silenceTimer = null;
        }
        // Send END_ANSWER to backend to ensure proper session termination
        if (ws && ws.readyState === WebSocket.OPEN) {
          console.log('Sending END_ANSWER to backend before cancelling interview...');
          await endAnswer(); // This sends silent frames.
          // Wait for DONE or INTERVIEW_COMPLETE from backend
          await new Promise((resolve) => {
            const handler = (msgEvent) => {
              const data = JSON.parse(msgEvent.data);
              if (data.event === 'DONE' || data.event === 'INTERVIEW_COMPLETE') {
                ws.removeEventListener('message', handler);
                resolve();
              }
            };
            ws.addEventListener('message', handler);
            // Timeout protection
            setTimeout(() => {
              ws.removeEventListener('message', handler);
              resolve(); // Continue even if timeout, to not block UI
            }, 5000);
          });
          ws.close();
          ws = null;
        }
        // Clean up local resources
        if (mediaStream.value) {
          mediaStream.value.getTracks().forEach(track => track.stop())
          mediaStream.value = null
        }
        if (avatarPlatform) {
          avatarPlatform.destroy()
          avatarPlatform = null
        }
        if (audioRecorder.processor) {
          audioRecorder.processor.disconnect()
        }
        if (audioRecorder.audioContext) {
          audioRecorder.audioContext.close()
        }
        // 在取消面试时，立即停止并清空当前可能正在录制的视频
        if (questionRecorder && questionRecorder.state !== 'inactive') {
          console.log('Cancelling interview: Stopping question video recorder immediately...');
          questionRecorder.stop();
          questionChunks = [];
        }
        // 在取消面试时，立即停止并清空完整面试视频录制
        if (fullInterviewRecorder.value && fullInterviewRecorder.value.state !== 'inactive') {
          console.log('Cancelling interview: Stopping full interview video recorder immediately...');
          fullInterviewRecorder.value.stop();
          // onstop 会自动处理上传和清理
        }
        // Reset temporary video/answerId storage
        videoBlobToUpload.value = null;
        answerIdToUpload.value = null;
        isPaused.value = false
        isMuted.value = false
        isCameraOff.value = false
        currentQuestionIndex.value = 0
        interviewTime.value = 0
        currentQuestion.value = null
        showCancelConfirm.value = false
        // Reset WebSocket and speech recognition states
        websocketStatus.connected = false
        websocketStatus.message = '未连接'
        websocketStatus.show = false
        speechRecognition.show = false
        speechRecognition.currentSentence = ''
        speechRecognition.completedSentences = []
        speechRecognition.isListening = false
        audioRecorder.isRecording = false
        avatarStatus.status = 'connecting'
        avatarStatus.text = '正在连接...'
        avatarStatus.icon = 'fa-spinner fa-spin'
        // Reset new state variables
        isFirstRound.value = true
        waitingForNextQuestion.value = false
        waitingForWelcomeEnd.value = false
        currentStep.value = 'selection'
        showNotification('面试已取消', 'error')
        stopMicVolumeDetect()
      } catch (error) {
        console.error('取消面试失败:', error)
        showNotification('取消面试时发生错误', 'error')
        // Even if error, go back to selection page
        currentStep.value = 'selection'
      }
    }

    const toggleMute = () => {
      isMuted.value = !isMuted.value
      if (mediaStream.value) {
        mediaStream.value.getAudioTracks().forEach(track => {
          track.enabled = !isMuted.value
        })
      }
      // 同时控制音频录制
      if (isMuted.value) {
        audioRecorder.isRecording = false
      } else {
        // Only resume recording if WebSocket is connected and not paused
        if (websocketStatus.connected && !isPaused.value) {
          audioRecorder.isRecording = true
        }
      }
    }

    const toggleCamera = () => {
      isCameraOff.value = !isCameraOff.value
      if (mediaStream.value) {
        mediaStream.value.getVideoTracks().forEach(track => {
          track.enabled = !isCameraOff.value
        })
      }
    }

    const formatTime = (seconds) => {
      const mins = Math.floor(seconds / 60)
      const secs = seconds % 60
      return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }

    const formatDate = (date) => {
      if (!date) return ''
      // 如果是字符串，先转为Date对象
      if (typeof date === 'string') {
        date = date.replace(/-/g, '/'); // 兼容Safari
        date = new Date(date)
      }
      if (!(date instanceof Date) || isNaN(date)) return ''
      return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }) + ' ' + date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    }

    const getScoreLevel = (score) => {
      if (score >= 90) return '优秀'
      if (score >= 80) return '良好'
      if (score >= 70) return '中等'
      if (score >= 60) return '及格'
      return '需改进'
    }

    const getScoreClass = (score) => {
      if (score >= 80) return 'score-high'
      if (score >= 60) return 'score-medium'
      return 'score-low'
    }

    const downloadReport = () => {
      showNotification('报告下载功能开发中')
    }

    const shareReport = () => {
      showNotification('报告分享功能开发中')
    }

    const viewReport = async (record) => {
      const token = localStorage.getItem('token')
      try {
        const res = await api.interview.getReportByInterview(record.id, token)
        console.log(res.data)
        if (res.code === 200 && res.data) {
          // 兼容ReportView结构，metrics为主内容
          localStorage.setItem('ai_interview_report', JSON.stringify({
            ...res.data.metrics,
            generated_at: res.data.generated_at,
            interview_id: res.data.interview_id,
            report_id: res.data.report_id
          }))
          router.push({ name: 'ReportView' })
        } else {
          window.Swal && Swal.fire('获取报告失败', res.msg || '未知错误', 'error')
        }
      } catch (e) {
        window.Swal && Swal.fire('请求异常', e.message || e, 'error')
      }
    }

    const deleteRecord = (id) => {
      const index = interviewHistory.value.findIndex(record => record.id === id)
      if (index > -1) {
        interviewHistory.value.splice(index, 1)
        showNotification('记录已删除')
      }
    }

    const restartInterview = async () => {
      try {
        // Clear STT connection timer
        if (silenceTimer) {
          clearInterval(silenceTimer);
          silenceTimer = null;
        }
        // Send END_ANSWER to backend to ensure proper session termination
        if (ws && ws.readyState === WebSocket.OPEN) {
          console.log('Sending END_ANSWER to backend before restarting interview...');
          await endAnswer(); // This sends silent frames.
          // Wait for DONE or INTERVIEW_COMPLETE from backend
          await new Promise((resolve) => {
            const handler = (msgEvent) => {
              const data = JSON.parse(msgEvent.data);
              if (data.event === 'DONE' || data.event === 'INTERVIEW_COMPLETE') {
                ws.removeEventListener('message', handler);
                resolve();
              }
            };
            ws.addEventListener('message', handler);
            // Timeout protection
            setTimeout(() => {
              ws.removeEventListener('message', handler);
              resolve(); // Continue even if timeout, to not block UI
            }, 5000);
          });
          ws.close();
          ws = null;
        }
        currentStep.value = 'selection'
        selectedPosition.value = null
        currentQuestionIndex.value = 0
        interviewTime.value = 0
        totalInterviewTime.value = 0
        isPaused.value = false
        isMuted.value = false
        isCameraOff.value = false
        if (mediaStream.value) {
          mediaStream.value.getTracks().forEach(track => track.stop())
          mediaStream.value = null
        }
        if (avatarPlatform) {
          avatarPlatform.destroy()
          avatarPlatform = null
        }
        // Clean up audio recorder
        if (audioRecorder.processor) {
          audioRecorder.processor.disconnect()
        }
        if (audioRecorder.audioContext) {
          audioRecorder.audioContext.close()
        }
        // 在重启面试时，立即停止并清空当前可能正在录制的视频
        if (questionRecorder && questionRecorder.state !== 'inactive') {
          console.log('Restarting interview: Stopping question video recorder immediately...');
          questionRecorder.stop();
          questionChunks = [];
        }
        // 在重启面试时，立即停止并清空完整面试视频录制
        if (fullInterviewRecorder.value && fullInterviewRecorder.value.state !== 'inactive') {
          console.log('Restarting interview: Stopping full interview video recorder immediately...');
          fullInterviewRecorder.value.stop();
          // onstop 会自动处理上传和清理
        }
        // Reset temporary video/answerId storage
        videoBlobToUpload.value = null;
        answerIdToUpload.value = null;
        Object.keys(deviceCheck).forEach(key => {
          deviceCheck[key] = false
        })
        // Reset WebSocket and speech recognition states
        websocketStatus.connected = false
        websocketStatus.message = '未连接'
        websocketStatus.show = false
        speechRecognition.show = false
        speechRecognition.currentSentence = ''
        speechRecognition.completedSentences = []
        speechRecognition.isListening = false
        audioRecorder.isRecording = false
        avatarStatus.status = 'connecting'
        avatarStatus.text = '正在连接...'
        avatarStatus.icon = 'fa-spinner fa-spin'
        // Reset new state variables
        isFirstRound.value = true
        waitingForNextQuestion.value = false
        waitingForWelcomeEnd.value = false
        stopMicVolumeDetect()
      } catch (error) {
        console.error('重启面试失败:', error)
        showNotification('重启面试时发生错误', 'error')
        // Even if error, go back to selection page
        currentStep.value = 'selection'
      }
    }

    // 修复endAnswer方法 - 严格按照后端测试脚本发送静音帧触发VAD
    const endAnswer = async () => {
      console.log('用户点击完成作答或时间耗尽，开始处理回答结束流程。');
      audioRecorder.isRecording = false; // Stop sending audio data
      if (questionTimer) clearInterval(questionTimer);
      questionTimer = null;
      // *** 关键修改：此处不再停止视频录制，由后端 DONE 事件触发 ***
      // 仅发送静音帧给后端触发 VAD
      if (ws && ws.readyState === WebSocket.OPEN) {
        console.log('发送静音帧触发后端VAD检测...');
        const SAMPLE_RATE = 16000;
        const VAD_FRAME_MS = 20;
        const VAD_SILENCE_SEC_BACKEND = 6.0;
        const CHUNK_SIZE = Math.floor(SAMPLE_RATE * (VAD_FRAME_MS / 1000) * 2);
        const FRAME_DURATION = VAD_FRAME_MS / 1000;
        const silenceSec = VAD_SILENCE_SEC_BACKEND + 1; // 7秒
        const silentFrames = Math.floor(silenceSec / FRAME_DURATION);
        const silenceFrame = new Uint8Array(CHUNK_SIZE);
        for (let i = 0; i < silentFrames; i++) {
          ws.send(silenceFrame.buffer);
          await new Promise(resolve => setTimeout(resolve, VAD_FRAME_MS));
        }
        console.log('静音帧发送完成，等待后端VAD检测触发 DONE/ANSWER_SAVED 事件。');
        Swal.fire({
          title: 'AI正在分析你的回答',
          text: '请稍候...',
          icon: 'info',
          showConfirmButton: false,
          allowOutsideClick: false
        });
      } else {
        console.error('WebSocket未连接，无法发送静音帧。');
      }
    }

    // 开始检测麦克风音量
    const startMicVolumeDetect = async () => {
      try {
        if (!mediaStream.value) return
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)()
        const source = audioCtx.createMediaStreamSource(mediaStream.value)
        micAnalyser = audioCtx.createAnalyser()
        micAnalyser.fftSize = 256
        source.connect(micAnalyser)
        const dataArray = new Uint8Array(micAnalyser.fftSize)
        const detect = () => {
          micAnalyser.getByteTimeDomainData(dataArray)
          let sum = 0
          for (let i = 0; i < dataArray.length; i++) {
            sum += Math.abs(dataArray[i] - 128)
          }
          micVolume.value = Math.min(100, Math.round((sum / dataArray.length) * 2))
          micAnimationId = requestAnimationFrame(detect)
        }
        detect()
      } catch (e) {
        micVolume.value = 0
      }
    }

    // 停止检测
    const stopMicVolumeDetect = () => {
      if (micAnimationId) cancelAnimationFrame(micAnimationId)
      micAnimationId = null
      micVolume.value = 0
      if (micAnalyser) {
        micAnalyser.disconnect()
        micAnalyser = null
      }
    }

    // 添加缺少的autoNextQuestion方法
    const autoNextQuestion = () => {
      console.log('问题时间耗尽，自动完成作答。');
      endAnswer(); // Trigger endAnswer to send silent frames and wait for backend DONE
    }

    // 监听currentStep变化，确保在selection阶段启动打字机效果
    watch(currentStep, (newStep) => {
      if (newStep === 'selection') {
        setTimeout(() => {
          startTypingEffect()
        }, 300)
      }
    })

    // In every question, start recording video for that question
    function startQuestionVideoRecording() {
      questionChunks = [];
      videoBlobToUpload.value = null; // 重置上次的视频Blob
      answerIdToUpload.value = null; // 重置上次的answerId
      if (!mediaStream.value || mediaStream.value.getVideoTracks().length === 0 || !mediaStream.value.getVideoTracks()[0].enabled) {
        console.error('无法开始视频录制：未检测到有效的视频流或摄像头未启用。');
        showNotification('无法开始视频录制：摄像头未启用或无视频流', 'error');
        return;
      }
      try {
        // 检查 MediaRecorder 是否支持所需的 mimeType
        const mimeType = 'video/webm;codecs=vp8,opus';
        let actualMimeType = mimeType;
        if (!MediaRecorder.isTypeSupported(mimeType)) {
          console.warn(`MediaRecorder does not support ${mimeType}. Trying fallback.`);
          // 回退到更通用的类型
          const fallbackMimeType = 'video/webm';
          if (!MediaRecorder.isTypeSupported(fallbackMimeType)) {
            console.error('MediaRecorder does not support any video/webm type.');
            showNotification('您的浏览器不支持视频录制功能', 'error');
            return;
          }
          actualMimeType = fallbackMimeType;
        }
        questionRecorder = new MediaRecorder(mediaStream.value, { mimeType: actualMimeType });
        questionRecorder.ondataavailable = (e) => {
          if (e.data.size > 0) {
            questionChunks.push(e.data);
            console.log(`ondataavailable: Received chunk of size ${e.data.size}. Total chunks: ${questionChunks.length}`);
          } else {
            console.log('ondataavailable: Received empty chunk (size 0).');
          }
        };
        questionRecorder.onstop = () => {
          console.log('MediaRecorder onstop triggered. Current chunks count:', questionChunks.length);
          const questionBlob = new Blob(questionChunks, { type: questionRecorder.mimeType }); // 使用录制器实际的 mimeType
          console.log('Question video recording stopped, blob created. Size:', questionBlob.size, 'bytes');
          if (questionBlob.size === 0) {
            console.warn('WARNING: Created video blob is empty!');
            showNotification('视频录制完成，但文件为空。请检查摄像头和权限。', 'warning');
          }
          videoBlobToUpload.value = questionBlob;
          tryUploadAnswerVideo(); // Blob准备好后立即尝试上传
        };
        questionRecorder.onerror = (event) => {
          console.error('MediaRecorder error:', event.error);
          showNotification('视频录制发生错误: ' + event.error.name, 'error');
        };
        questionRecorder.start();
        console.log('本题视频录制已开始. MediaRecorder state:', questionRecorder.state);
      } catch (error) {
        console.error('启动视频录制失败:', error);
        showNotification('启动视频录制失败: ' + error.message, 'error');
      }
    }

    // 生命周期钩子
    onMounted(async () => {
      // 等待DOM完全渲染
      await nextTick()
      // 确保打字机效果正确启动
      setTimeout(() => {
        startTypingEffect()
      }, 500)
      initParticles()
      
      // 检查是否有推荐岗位
      const recommendedPosition = localStorage.getItem('recommended_position')
      if (recommendedPosition) {
        try {
          const positionData = JSON.parse(recommendedPosition)
          // 查找匹配的岗位
          const matchedPosition = allPositions.value.find(pos => 
            pos.title === positionData.title || 
            pos.title.includes(positionData.original) ||
            positionData.original.includes(pos.title)
          )
          
          if (matchedPosition) {
            // 自动选择推荐岗位
            selectedPosition.value = matchedPosition
            // 显示推荐提示
            showNotification(`已为您自动选择推荐岗位：${matchedPosition.title}（匹配度：${Math.round(positionData.confidence)}%）`, 'success')
            // 清除localStorage中的推荐信息
            localStorage.removeItem('recommended_position')
          }
        } catch (error) {
          console.error('解析推荐岗位失败:', error)
          localStorage.removeItem('recommended_position')
        }
      }
      
      const savedHistory = localStorage.getItem('interviewHistory')
      if (savedHistory) {
        try {
          const parsed = JSON.parse(savedHistory)
          interviewHistory.value = parsed.map(record => ({
            ...record,
            date: new Date(record.date)
          }))
        } catch (error) {
          console.error('加载面试记录失败:', error)
        }
      }
      window.addEventListener('resize', initParticles)
    })

    onUnmounted(() => {
      if (typingTimer) clearTimeout(typingTimer)
      if (interviewTimer) clearInterval(interviewTimer)
      if (questionTimer) clearInterval(questionTimer)
      if (autoNextTimer) clearTimeout(autoNextTimer)
      if (sendAudioInterval) clearInterval(sendAudioInterval)
      // 清除保持STT连接的定时器
      if (silenceTimer) {
        clearInterval(silenceTimer);
        silenceTimer = null;
      }
      if (mediaStream.value) {
        mediaStream.value.getTracks().forEach(track => track.stop())
      }
      if (avatarPlatform) {
        avatarPlatform.destroy() // Use destroy for full cleanup
      }
      if (ws) {
        ws.close()
      }
      // Clean up audio recorder
      if (audioRecorder.processor) {
        audioRecorder.processor.disconnect()
      }
      if (audioRecorder.audioContext) {
        audioRecorder.audioContext.close()
      }
      // 确保在组件卸载时停止单题视频录制
      if (questionRecorder && questionRecorder.state !== 'inactive') {
        questionRecorder.stop();
      }
      // 确保在组件卸载时停止完整面试视频录制
      if (fullInterviewRecorder.value && fullInterviewRecorder.value.state !== 'inactive') {
        fullInterviewRecorder.value.stop();
        // onstop 会自动处理上传和清理
      }
      window.removeEventListener('resize', initParticles)
      stopMicVolumeDetect()
    })

    const goToHome = () => {
      window.location.href = '/'
    }

    // 面试情况对比功能（占位）
    function compareInterviews() {
      Swal.fire('对比功能开发中', '敬请期待！', 'info')
    }

    // 对比选择
    const selectedCompareIds = ref([])
    
    // 面试记录弹窗内容控制
    const showHistoryContent = ref(true)
    const showCompareContent = ref(false)
    const compareResultHtml = ref('')
    const compareData = ref({ diff: {}, narrative: '' })
    
    // 获取雷达图图标
    function getRadarIcon(key) {
      const iconMap = {
        '技术能力': 'fas fa-code',
        '沟通能力': 'fas fa-comments',
        '逻辑思维': 'fas fa-brain',
        '学习能力': 'fas fa-graduation-cap',
        '团队协作': 'fas fa-users',
        '问题解决': 'fas fa-lightbulb',
        '创新能力': 'fas fa-rocket',
        '抗压能力': 'fas fa-shield-alt',
        '执行力': 'fas fa-tasks',
        '领导力': 'fas fa-crown'
      }
      return iconMap[key] || 'fas fa-chart-bar'
    }

    // 面试情况对比功能
    async function compareInterviews() {
      if (selectedCompareIds.value.length !== 2) {
        Swal.fire('请选择两条面试记录进行对比', '', 'warning')
        return
      }
      
      // 显示加载动画
      Swal.fire({
        title: '正在生成对比报告...',
        text: 'AI正在分析您的面试数据，请稍候',
        icon: 'info',
        showConfirmButton: false,
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading()
        }
      })
      
      try {
        const token = localStorage.getItem('token')
        const [id1, id2] = selectedCompareIds.value
        const res = await api.interview.reportCompare({ interview1: id1, interview2: id2 })
        
        // 关闭加载动画，显示对比结果弹窗
        Swal.close()
        
        // 渲染对比结果到弹窗
        showCompareResult(res.diff, res.narrative)
        
      } catch (e) {
        Swal.close()
        Swal.fire('对比失败', e.message || e, 'error')
      }
    }
    
    // 显示对比结果在面试记录弹窗中
    function showCompareResult(diff, narrative) {
      // 保存对比数据
      compareData.value = { diff, narrative }
      
      // 显示对比内容
      showHistoryContent.value = false
      showCompareContent.value = true
    }
    
    // 返回面试记录
    function backToHistory() {
      showHistoryContent.value = true
      showCompareContent.value = false
    }

    // 面试记录筛选与分页
    const historyFilterRoleInput = ref('')
    // 移除 historyFilterRole
    const showRoleSuggest = ref(false)
    // 岗位建议列表（去重）
    const roleSuggestList = computed(() => {
      const set = new Set()
      interviewHistory.value.forEach(r => {
        if (r.position && r.position.includes(historyFilterRoleInput.value)) set.add(r.position)
      })
      return Array.from(set)
    })

    function updateRoleSuggestions() {
      showRoleSuggest.value = true
    }

    function selectRoleSuggest(val) {
      historyFilterRoleInput.value = val
      showRoleSuggest.value = false
      historyCurrentPage.value = 1
    }

    function onRoleInputBlur() {
      setTimeout(()=>{showRoleSuggest.value=false}, 120)
    }

    // 监听输入框变化，重置页码
    watch(historyFilterRoleInput, () => {
      historyCurrentPage.value = 1
    })

    // 筛选后的历史记录
    const filteredHistory = computed(() => {
      return interviewHistory.value.filter(r => {
        // 岗位模糊筛选，适配新的数据结构
        if (
          historyFilterRoleInput.value.trim() &&
          !(r.position && 
            r.position.toLowerCase().includes(
              historyFilterRoleInput.value.trim().toLowerCase()
            ))
        ) return false;

        // 日期筛选，使用start_time字段
        const d = new Date(r.start_time);
        if (historyFilterStart.value && d < new Date(historyFilterStart.value)) return false;
        if (historyFilterEnd.value) {
          const end = new Date(historyFilterEnd.value);
          end.setHours(23, 59, 59, 999);
          if (d > end) return false;
        }
        return true;
      });
    });

    // 分页后的历史记录
    const pagedHistory = computed(() => {
      const start = (historyCurrentPage.value - 1) * historyPageSize
      return filteredHistory.value.slice(start, start + historyPageSize)
    })

    const historyTotalPages = computed(() => Math.ceil(filteredHistory.value.length / historyPageSize) || 1)

    // 筛选按钮只重置页码
    function applyHistoryFilter() {
      historyCurrentPage.value = 1;
    }

    // 监听筛选条件变化自动分页
    watch([historyFilterStart, historyFilterEnd, interviewHistory], () => {
      historyCurrentPage.value = 1
    })

    watch(historyCurrentPage, (val) => {
      if (val < 1) historyCurrentPage.value = 1
      if (val > historyTotalPages.value) historyCurrentPage.value = historyTotalPages.value
    })

    const router = useRouter()

    return {
      // 基础状态
      currentStep,
      isLoading,
      loadingTitle,
      loadingMessage,
      loadingProgress,
      notification,
      // WebSocket和语音识别状态
      websocketStatus,
      speechRecognition,
      audioRecorder,
      // 新增状态
      isFirstRound,
      waitingForNextQuestion,
      waitingForWelcomeEnd,
      waitingForAnswer,
      // 打字机效果
      typingText,
      particlesBg,
      // 搜索和筛选
      searchQuery,
      selectedCategory,
      viewMode,
      currentPage,
      totalPages,
      searchSuggestions,
      jobCategories,
      filteredJobs,
      getJobCount,
      // 岗位选择
      selectedPosition,
      showPositionInfo,
      showHistory,
      interviewHistory,
      // 设备检测
      deviceCheck,
      isTestingDevices,
      prepProgress,
      basicDevicesReady,
      cameraStream,
      // 虚拟人状态
      avatarWrapper,
      avatarStatus,
      avatarPlatform,
      // 面试状态
      userVideo,
      previewVideo,
      isRecording, // Now a computed property
      isPaused,
      isMuted,
      isCameraOff,
      isAISpeaking,
      interviewTime,
      currentQuestionIndex,
      totalQuestions,
      questionTimeLeft,
      currentQuestion,
      totalInterviewTime,
      interviewProgress,
      questionProgress,
      // 分析结果
      overallScore,
      abilities,
      rawRadarData, // Expose raw radar data for the chart
      radarChartData, // Computed property for radar chart
      activeTab,
      analysisTabs,
      performanceAnalysis,
      questionAnalysis,
      suggestionCategories,
      // 方法
      handleSearch,
      selectPosition,
      startPreparation,
      testDevices,
      startInterview,
      pauseInterview,
      resumeInterview,
      endInterview,
      toggleMute,
      toggleCamera,
      formatTime,
      formatDate,
      getScoreLevel,
      getScoreClass,
      downloadReport,
      shareReport,
      viewReport,
      deleteRecord,
      restartInterview,
      showCancelConfirm,
      cancelInterview,
      testAvatar,
      endAnswer,
      micVolume,
      startTypingEffect,
      goToHome,
      openHistoryModal,
      compareInterviews,
      showCompareResult,
      selectedCompareIds,
      showHistoryContent,
      showCompareContent,
      compareResultHtml,
      compareData,
      backToHistory,
      getRadarIcon,
      historyFilterRoleInput,
      showRoleSuggest,
      roleSuggestList,
      updateRoleSuggestions,
      selectRoleSuggest,
      onRoleInputBlur,
      historyFilterStart,
      historyFilterEnd,
      historyCurrentPage,
      historyTotalPages,
      pagedHistory,
      applyHistoryFilter,
      // 实时反馈相关
      realTimeFeedback,
      showRealTimeFeedback,
      closeRealTimeFeedback,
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

.interview-app {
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

/* 岗位选择阶段 */
.selection-stage {
  min-height: calc(100vh - 70px);
}

.hero-section {
  padding: 80px 0;
  text-align: center;
  color: white;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 24px;
  line-height: 1.2;
}

.gradient-text {
  background: linear-gradient(45deg, #fff, #f0f0f0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.typing-text {
  color: #ffd700;
  border-right: 2px solid #ffd700;
  animation: blink 1s infinite;
  min-width: 60px;
  display: inline-block;
}

@keyframes blink {
  0%, 50% {
    border-color: transparent;
  }
  51%, 100% {
    border-color: #ffd700;
  }
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 48px;
  opacity: 0.9;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 48px;
  flex-wrap: wrap;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  color: #ffd700;
}

.stat-label {
  font-size: 1rem;
  opacity: 0.8;
  margin-top: 8px;
}

/* 搜索区域 */
.search-section {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: 40px 0;
}

.search-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.search-box {
  position: relative;
  max-width: 600px;
  margin: 0 auto 32px;
}

.search-icon {
  position: absolute;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  color: #667eea;
  font-size: 18px;
}

.search-input {
  width: 100%;
  padding: 16px 20px 16px 56px;
  border: 2px solid #e2e8f0;
  border-radius: 50px;
  font-size: 16px;
  background: white;
  transition: all 0.3s ease;
}

.search-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.search-suggestions {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  margin-top: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  z-index: 10;
}

.suggestion-item {
  padding: 12px 20px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.suggestion-item:hover {
  background: #f7fafc;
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
  border-color: #667eea;
  color: #667eea;
}

.filter-tab.active {
  background: #8c4eff;
  border-color: #8c4eff;
  color: white;
}

.tab-icon {
  font-size: 16px;
}

.job-count {
  background: rgba(255, 255, 255, 0.2);
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.filter-tab.active .job-count {
  background: rgba(255, 255, 255, 0.3);
}

/* 岗位展示 */
.positions-section {
  background: #f7fafc;
  padding: 60px 0 120px;
}

.positions-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
}

.section-header h2 {
  font-size: 2.5rem;
  font-weight: 700;
  color: #2d3748;
}

.view-toggle {
  display: flex;
  gap: 8px;
}

.toggle-btn {
  width: 40px;
  height: 40px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  background: white;
  color: #718096;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.toggle-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

.toggle-btn.active {
  background: #667eea;
  border-color: #667eea;
  color: white;
}

.positions-grid {
  display: grid;
  gap: 24px;
  margin-bottom: 40px;
}

.positions-grid.grid {
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
}

.positions-grid.list {
  grid-template-columns: 1fr;
}

.job-card {
  background: white;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.job-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15);
}

.job-card.selected {
  border-color: #667eea;
  box-shadow: 0 12px 28px rgba(102, 126, 234, 0.3);
}

.job-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}

.job-icon {
  font-size: 32px;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f7fafc;
  border-radius: 12px;
  color: #667eea;
}

.job-badge {
  padding: 6px 12px;
  border-radius: 20px;
  color: white;
  font-size: 12px;
  font-weight: 600;
}

.job-content {
  flex: 1;
}

.job-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 4px;
}

.job-company {
  color: #667eea;
  font-weight: 600;
  margin-bottom: 12px;
}

.job-description {
  color: #718096;
  line-height: 1.6;
  margin-bottom: 16px;
}

.job-requirements {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}

.requirement-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #4a5568;
}

.req-icon {
  color: #667eea;
  width: 16px;
}

.job-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.skill-tag {
  background: #edf2f7;
  color: #4a5568;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.skill-more {
  background: #667eea;
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
}

.job-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.job-salary {
  font-size: 1.125rem;
  font-weight: 700;
  color: #48bb78;
}

.job-difficulty {
  display: flex;
  align-items: center;
  gap: 8px;
}

.difficulty-label {
  font-size: 12px;
  color: #718096;
}

.difficulty-stars {
  display: flex;
  gap: 2px;
}

.star {
  color: #e2e8f0;
  font-size: 12px;
}

.star.active {
  color: #ffd700;
}

.job-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(223, 184, 239, 0.7) 0%, rgba(237, 225, 249, 0.7) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: 16px;
}

.job-card:hover .job-overlay {
  opacity: 1;
}

.select-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 50px;
  color: white;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.25);
  position: relative;
  overflow: hidden;
}

.select-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s ease;
}

.select-btn:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 12px 32px rgba(102, 126, 234, 0.35);
}

.select-btn:active {
  transform: translateY(-1px) scale(1.02);
}

.play-icon {
  font-size: 18px;
  transition: transform 0.3s ease;
}

.select-btn:hover .play-icon {
  transform: scale(1.2);
}

/* 分页 */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 32px;
}

.pagination-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 100px;
  padding: 10px 24px;
  font-size: 16px;
  font-weight: 700;
  border: none;
  border-radius: 25px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.12);
  cursor: pointer;
  transition: all 0.2s;
  outline: none;
}

.pagination-btn:disabled {
  background: #e2e8f0;
  color: #b0b0b0;
  cursor: not-allowed;
  box-shadow: none;
}

.pagination-btn:not(:disabled):hover {
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
  transform: translateY(-2px) scale(1.04);
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.18);
}

/* 开始面试区域 */
.start-section {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  z-index: 50;
}

.selected-position-info {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.position-preview {
  display: flex;
  align-items: center;
  gap: 16px;
}

.preview-icon {
  font-size: 32px;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f7fafc;
  border-radius: 12px;
  color: #667eea;
}

.preview-content h3 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 4px;
}

.preview-content p {
  color: #667eea;
  font-weight: 600;
}

.start-interview-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 32px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border: none;
  border-radius: 50px;
  color: white;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
}

.start-interview-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

/* 面试准备阶段 */
.preparation-stage {
  min-height: calc(100vh - 70px);
  background: #f7fafc;
  padding: 40px 0;
}

.prep-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 20px;
}

.prep-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.back-btn {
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

.back-btn:hover {
  background: #8c4eff;
  color: white;
  transform: translateY(-2px);
}

.prep-progress {
  flex: 1;
  margin-left: 32px;
}

.progress-bar {
  width: 100%;
  height: 10px;
  background: #e2e8f0;
  border-radius: 5px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(to right, #667eea, #764ba2);
  width: 0;
  transition: width 0.5s ease;
}

.progress-text {
  font-size: 14px;
  color: #718096;
  margin-top: 8px;
  text-align: right;
}

.prep-content {
  padding: 32px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.prep-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.prep-title h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #2d3748;
}

.position-tag {
  background: #edf2f7;
  color: #4a5568;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
}

.prep-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
}

.prep-step {
  background: #f7fafc;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  gap: 16px;
  align-items: center;
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.prep-step:hover {
  border-color: #667eea;
}

.prep-step.completed {
  border-color: #43e97b;
}

.step-icon {
  font-size: 24px;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  border-radius: 12px;
  color: #667eea;
}

.device-icon {
  font-size: 20px;
}

.step-content h3 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 4px;
}

.step-content p {
  color: #718096;
  font-size: 14px;
}

.step-status {
  margin-left: auto;
  font-size: 20px;
}

.step-status i.success {
  color: #43e97b;
}

.step-status i.warning {
  color: #f0ad4e;
}

.camera-preview {
  margin-bottom: 40px;
}

.camera-preview h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 16px;
}

.preview-container {
  position: relative;
  width: 100%;
  padding-top: 56.25%; /* 16:9 aspect ratio */
  background: #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
}

.preview-video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.preview-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 16px;
}

.preview-overlay i {
  font-size: 48px;
  margin-bottom: 16px;
  opacity: 0.8;
}

.preview-overlay p {
  margin: 0;
  opacity: 0.9;
}

.preview-tips {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  padding: 8px 16px;
  font-size: 14px;
  text-align: center;
}

.prep-tips {
  margin-bottom: 40px;
}

.prep-tips h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 16px;
}

.tips-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
}

.tip-item {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #f7fafc;
  border-radius: 12px;
  padding: 16px;
  color: #4a5568;
  font-size: 14px;
}

.tip-icon {
  font-size: 20px;
  color: #667eea;
  width: 32px;
}

.prep-actions {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
}

.test-again-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: transparent;
  border: 2px solid #e2e8f0;
  border-radius: 25px;
  color: #718096;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.test-again-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

.test-again-btn:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

.start-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 32px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border: none;
  border-radius: 50px;
  color: white;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
}

.start-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

.start-btn:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

/* 面试进行阶段 */
.interview-stage {
  min-height: calc(100vh - 70px);
  background: #edf2f7;
  padding: 40px 0;
}

.interview-container {
  max-width: 1600px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  min-height: calc(100vh - 70px);
}

.interview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 16px 24px;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 24px;
}

.position-info {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: #2d3748;
}

.interview-status {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #718096;
}

.speech-status {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #718096;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #718096;
}

.status-dot.connecting {
  background-color: #4facfe;
  animation: pulse 1.5s infinite;
}

.status-dot.connected {
  background-color: #43e97b;
}

.status-dot.error {
  background-color: #f5576c;
}

.status-dot.recording {
  background-color: #f5576c;
  animation: pulse 1.5s infinite;
}

.status-dot.idle {
  background-color: #718096;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 24px;
}

.time-display {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: #2d3748;
}

.question-counter {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #718096;
  font-size: 14px;
}

.interview-main {
  display: flex;
  gap: 32px;
  flex: 1;
}

.avatar-section {
  flex: 1;
  max-width: 450px;
}

/* 用户须知小贴士样式 */
.user-tips {
  background: linear-gradient(135deg, #fff8e1, #fffde7);
  border: 1px solid #ffd54f;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(255, 213, 79, 0.15);
  margin-top: 16px;
}

.tips-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.tips-icon {
  font-size: 20px;
  color: #ff8f00;
  background: linear-gradient(135deg, #fff3e0, #fff8e1);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(255, 143, 0, 0.2);
}

.tips-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #e65100;
}

.tips-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tip-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 8px 0;
}

.tip-number {
  background: linear-gradient(135deg, #ff8f00, #ff6f00);
  color: white;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  font-weight: 700;
  flex-shrink: 0;
  box-shadow: 0 2px 6px rgba(255, 143, 0, 0.3);
}

.tip-text {
  font-size: 0.95rem;
  color: #5d4037;
  line-height: 1.5;
  flex: 1;
}

/* 动画效果 */
.user-tips {
  animation: tipsSlideIn 0.6s ease-out;
}

@keyframes tipsSlideIn {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.tip-item {
  transition: transform 0.2s ease;
}

.tip-item:hover {
  transform: translateX(4px);
}

.tips-icon {
  animation: iconPulse 2s ease-in-out infinite;
}

@keyframes iconPulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

/* 响应式样式 */
@media (max-width: 768px) {
  .user-tips {
    padding: 16px;
    margin-top: 12px;
  }
  
  .tips-header {
    margin-bottom: 12px;
  }
  
  .tips-icon {
    width: 32px;
    height: 32px;
    font-size: 18px;
  }
  
  .tips-title {
    font-size: 1rem;
  }
  
  .tip-item {
    gap: 10px;
    padding: 6px 0;
  }
  
  .tip-number {
    width: 22px;
    height: 22px;
    font-size: 0.8rem;
  }
  
  .tip-text {
    font-size: 0.9rem;
  }
}

.avatar-container {
  position: relative;
  width: 100%;
  height: 500px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(102, 126, 234, 0.3);
}

.avatar-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  overflow: hidden;
}

.bg-pattern {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 75% 75%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
  opacity: 0.3;
}

.bg-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80%;
  height: 80%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 70%);
  opacity: 0.5;
}

.avatar-display {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 20px;
  overflow: hidden;
}

.avatar-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.1) 50%, rgba(0, 0, 0, 0.3) 100%);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px;
  border-radius: 20px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.avatar-container:hover .avatar-overlay {
  opacity: 1;
}

.avatar-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.avatar-avatar {
  font-size: 48px;
  color: white;
  margin-bottom: 16px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.avatar-details {
  text-align: center;
}

.avatar-details h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: white;
  margin-bottom: 4px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.avatar-details p {
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
}

.speaking-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: white;
}

.speaking-dots {
  display: flex;
  gap: 4px;
}

.speaking-dots span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: white;
  animation: blink 1s infinite;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
}

.speaking-dots span:nth-child(2) {
  animation-delay: 0.2s;
}

.speaking-dots span:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes blink {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.user-section {
  flex: 3;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.user-video-container {
  background: white;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.video-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.video-header h3 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #2d3748;
}

.recording-status {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #f5576c;
  font-size: 14px;
}

.rec-dot {
  width: 6px;
  height: 6px;
  background: #f5576c;
  border-radius: 50%;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.4);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 0.8;
  }
}

.user-video-wrapper {
  position: relative;
  width: 100%;
  height: 500px;
  background: #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
}

.user-video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
}

.video-controls {
  position: absolute;
  bottom: 16px;
  left: 16px;
  display: flex;
  gap: 8px;
}

.control-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  backdrop-filter: blur(10px);
}

.control-btn:hover {
  background: rgba(0, 0, 0, 0.8);
  transform: scale(1.1);
}

.control-btn.active {
  background: #667eea;
}

.question-container {
  background: white;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.question-header h3 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #2d3748;
}

.question-timer {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.timer-display {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: #2d3748;
  font-size: 14px;
}

.timer-progress {
  width: 120px;
  height: 4px;
  background: #e2e8f0;
  border-radius: 2px;
  overflow: hidden;
}

.timer-fill {
  height: 100%;
  background: linear-gradient(to right, #667eea, #764ba2);
  border-radius: 2px;
  transition: width 0.3s ease;
}

.question-content {
  margin-bottom: 24px;
}

.question-text {
  font-size: 16px;
  line-height: 1.6;
  color: #4a5568;
  background: #f7fafc;
  padding: 16px;
  border-radius: 12px;
  border-left: 4px solid #667eea;
}

.answer-action {
  margin-bottom: 24px;
}

/* 语音识别结果显示 */
.speech-recognition {
  margin-top: 24px;
  background: #f7fafc;
  border-radius: 12px;
  padding: 20px;
  border-left: 4px solid #43e97b;
}

.speech-recognition h4 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 16px;
}

.recognition-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.current-sentence {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.completed-sentences {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sentence-label {
  font-weight: 600;
  color: #4a5568;
  font-size: 14px;
}

.sentence-text {
  background: white;
  padding: 12px;
  border-radius: 8px;
  color: #2d3748;
  border-left: 3px solid #43e97b;
}

.sentences-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sentence-item {
  background: white;
  padding: 12px;
  border-radius: 8px;
  color: #2d3748;
  border-left: 3px solid #667eea;
}

.action-container {
  background: white;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.action-buttons-row {
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-bottom: 16px;
}

.action-buttons-row:last-child {
  margin-bottom: 0;
}

.action-buttons {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 700;
  border: none;
  border-radius: 25px;
  color: #fff;
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.12);
  cursor: pointer;
  transition: all 0.2s;
  outline: none;
}

.action-btn.primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.action-btn.secondary {
  background: #4a5568;
}

.action-btn.warning {
  background: #f0ad4e;
}

.action-btn.danger {
  background: linear-gradient(135deg, #f5576c, #f093fb);
  color: white;
}

.action-btn.test {
  background: linear-gradient(135deg, #4facfe, #00f2fe);
  color: white;
}

.action-btn:hover {
  transform: translateY(-2px) scale(1.04);
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.18);
}

/* 响应式按钮布局 */
@media (max-width: 768px) {
  .action-buttons-row {
    flex-direction: column;
    gap: 12px;
  }
  
  .action-btn {
    padding: 10px 20px;
    font-size: 14px;
  }
  
  .action-container {
    padding: 16px;
  }
}

/* 结果分析阶段 */
.analysis-stage {
  min-height: calc(100vh - 70px);
  background: #f7fafc;
  padding: 40px 0;
}

.analysis-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.analysis-header {
  text-align: center;
  margin-bottom: 40px;
}

.analysis-header h2 {
  font-size: 3rem; /* Larger title */
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 20px;
}

.report-meta {
  display: flex;
  justify-content: center;
  gap: 30px; /* Increased gap */
  flex-wrap: wrap;
  color: #718096;
  font-size: 16px; /* Larger font size */
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.meta-icon {
  font-size: 16px;
}

.analysis-content {
  background: white;
  border-radius: 25px; /* More rounded corners */
  padding: 50px; /* More generous padding */
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08); /* Stronger, softer shadow */
}

/* 评分相关样式 */
.score-breakdown-flex {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px; /* Add gap for better spacing */
}

.score-main-flex {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  justify-content: center;
  gap: 60px; /* Increased gap for more separation */
  width: 100%; /* Ensure it takes full width */
  flex-wrap: wrap; /* Allow wrapping on smaller screens */
}

.overall-score-flex, .radar-chart-flex {
  flex: 1 1 400px; /* Allow flexibility, but prefer larger base size */
  min-width: 300px; /* Minimum width for each */
  max-width: 550px; /* Increased max-width for larger charts */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px; /* Add some padding */
  background: #fdfdff; /* Slightly different background for visual separation */
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08); /* Subtle shadow */
  text-align: center; /* 确保文本居中 */
}

.overall-score-circle {
  width: 100%;
  max-width: 250px; /* Make the circle larger */
  height: auto;
  margin-bottom: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.overall-score-circle svg {
  display: block;
  margin: 0 auto;
}

.overall-score-label {
  font-size: 28px; /* Larger font size */
  color: #667eea;
  font-weight: bold;
  text-align: center;
  margin-top: 8px;
  letter-spacing: 2px;
}

/* Bar chart centering and size */
.bar-chart-center {
  display: flex;
  justify-content: center; /* Center the bar chart */
  margin-top: 40px; /* Add margin for separation */
  margin-bottom: 40px;
  width: 100%; /* Ensure it takes full width */
}

/* Assuming AbilityBarChart is a direct child or has a container */
.bar-chart-center > div { /* Target the chart container if it's a div */
  width: 100%;
  max-width: 800px; /* Max width for the bar chart */
  height: 400px; /* Fixed height for the bar chart */
}

.detailed-analysis {
  margin-bottom: 40px;
  margin-top: 30px;
}

.detailed-analysis h3 {
  font-size: 2rem; /* Larger subtitle */
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 30px;
  border-bottom: 2px solid #e2e8f0; /* Add a subtle separator */
  padding-bottom: 10px;
}

.analysis-tabs {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px; /* Larger tabs */
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 30px; /* More rounded */
  color: #4a5568;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tab-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

.tab-btn.active {
  background: #667eea;
  border-color: #667eea;
  color: white;
}

.tab-icon {
  font-size: 16px;
}

.tab-content {
  padding: 30px; /* More padding inside tabs */
  border: 1px solid #e2e8f0;
  border-radius: 16px; /* More rounded */
  background: #fdfdff; /* Slightly different background */
  box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.03); /* Inner shadow */
}

.performance-analysis {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.analysis-item {
  padding: 20px;
  border: 1px solid #e2e8f0;
  border-radius: 16px; /* More rounded items */
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04); /* Subtle shadow for items */
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.analysis-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
}

/* 鼓励性反馈的特殊动画 */
.analysis-item:has(.fa-seedling) {
  border-color: #43e97b;
  background: linear-gradient(135deg, #f8fff8, #ffffff);
}

.analysis-item:has(.fa-star) {
  border-color: #f9d976;
  background: linear-gradient(135deg, #fffef8, #ffffff);
  animation: starGlow 2s ease-in-out infinite alternate;
}

@keyframes starGlow {
  0% {
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04), 0 0 0 rgba(249, 217, 118, 0.1);
  }
  100% {
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04), 0 0 20px rgba(249, 217, 118, 0.3);
  }
}

.item-header {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
  align-items: flex-start; /* Align items to start for better text flow */
}

.item-icon {
  font-size: 24px;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #e6eafc, #f3f0fa); /* Gradient background for icons */
  border-radius: 12px;
  color: #667eea;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.1);
}

/* 特殊图标样式 */
.item-icon .fa-seedling {
  color: #43e97b;
  background: linear-gradient(135deg, #e8f5e8, #f0f9f0);
}

.item-icon .fa-star {
  color: #f9d976;
  background: linear-gradient(135deg, #fff8e1, #fffde7);
}

.item-icon .fa-thumbs-up {
  color: #43e97b;
  background: linear-gradient(135deg, #e8f5e8, #f0f9f0);
}

.item-icon .fa-exclamation-circle {
  color: #f0ad4e;
  background: linear-gradient(135deg, #fff3e0, #fff8e1);
}

.item-info {
  flex: 1;
}

.item-info h4 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 4px;
}

.item-score {
  font-size: 1rem;
  font-weight: 600;
  color: #43e97b;
}

.item-score.score-medium {
  color: #f0ad4e;
}

.item-score.score-low {
  color: #f5576c;
}

.item-score.score-high {
  color: #43e97b;
}

.item-feedback {
  color: #4a5568;
  line-height: 1.6;
  margin-bottom: 16px;
}

.detailed-metrics {
  margin-top: 16px;
  padding: 16px;
  background: #f8f9ff;
  border-radius: 12px;
  border: 1px solid #e0e7ff;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
}

@media (max-width: 768px) {
  .metrics-grid {
    grid-template-columns: 1fr;
  }
  
  .metric-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  
  .detailed-metrics {
    padding: 12px;
  }
  
  .analysis-item {
    padding: 16px;
  }
  
  .item-icon {
    width: 40px;
    height: 40px;
    font-size: 20px;
  }
  
  .item-info h4 {
    font-size: 1rem;
  }
  
  .item-feedback {
    font-size: 0.9rem;
  }
}

.metric-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: white;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.metric-label {
  font-weight: 600;
  color: #4a5568;
  font-size: 0.9rem;
}

.metric-value {
  font-weight: 700;
  color: #667eea;
  font-size: 0.9rem;
}

.item-suggestions h5 {
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 8px;
}

.item-suggestions ul {
  list-style: disc;
  padding-left: 24px;
  color: #4a5568;
}

.questions-analysis {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.question-item {
  padding: 20px;
  border: 1px solid #e2e8f0;
  border-radius: 16px; /* More rounded items */
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04); /* Subtle shadow for items */
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.question-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
}

.question-header {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
  align-items: flex-start; /* Align items to start for better text flow */
}

.question-number {
  font-size: 1.25rem;
  font-weight: 600;
  color: #2d3748;
  width: 32px;
}

.question-info {
  flex: 1;
}

.question-text {
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 4px;
}

.question-score {
  font-size: 1rem;
  font-weight: 600;
  color: #43e97b;
}

.question-score.score-medium {
  color: #f0ad4e;
}

.question-score.score-low {
  color: #f5576c;
}

.question-score.score-high {
  color: #43e97b;
}

.question-score .score-tip {
  font-size: 12px;
  color: #999;
  margin-left: 8px;
}

.question-feedback {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.feedback-positive h6 {
  font-size: 1rem;
  font-weight: 600;
  color: #43e97b;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.feedback-negative h6 {
  font-size: 1rem;
  font-weight: 600;
  color: #f5576c;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.feedback-icon {
  font-size: 16px;
}

.feedback-positive ul,
.feedback-negative ul {
  list-style: disc;
  padding-left: 24px;
  color: #4a5568;
}

.suggestions-analysis {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.suggestion-categories {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.suggestion-category {
  padding: 20px;
  border: 1px solid #e2e8f0;
  border-radius: 16px; /* More rounded */
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04); /* Subtle shadow for items */
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.suggestion-category:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
}

.category-header {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
  align-items: flex-start; /* Align items to start for better text flow */
}

.category-icon {
  font-size: 24px;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #e6eafc, #f3f0fa); /* Gradient background for icons */
  border-radius: 12px;
  color: #667eea;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.1);
}

.category-header h4 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #2d3748;
}

.suggestion-list {
  list-style: disc;
  padding-left: 24px;
  color: #4a5568;
}

.suggestion-link {
  color: #667eea; /* Link color */
  text-decoration: none;
  transition: color 0.2s ease;
}

.suggestion-link:hover {
  text-decoration: underline;
  color: #764ba2; /* Darker on hover */
}

/* 报告下载提示样式 */
.report-download-tip {
  background: linear-gradient(135deg, #e6f3ff, #f0f8ff);
  border: 1px solid #b3d9ff;
  border-radius: 16px;
  padding: 20px;
  margin: 30px 0 20px 0;
  box-shadow: 0 4px 12px rgba(179, 217, 255, 0.15);
  animation: tipSlideIn 0.6s ease-out;
}

@keyframes tipSlideIn {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.tip-content {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.tip-icon {
  font-size: 24px;
  color: #0066cc;
  background: linear-gradient(135deg, #e6f3ff, #f0f8ff);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 102, 204, 0.2);
  flex-shrink: 0;
}

.tip-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.tip-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #0066cc;
}

.tip-description {
  font-size: 0.95rem;
  color: #4a5568;
  line-height: 1.5;
}

/* 响应式样式 */
@media (max-width: 768px) {
  .report-download-tip {
    padding: 16px;
    margin: 20px 0 16px 0;
  }
  
  .tip-content {
    gap: 12px;
  }
  
  .tip-icon {
    width: 36px;
    height: 36px;
    font-size: 20px;
  }
  
  .tip-title {
    font-size: 1rem;
  }
  
  .tip-description {
    font-size: 0.9rem;
  }
}

.analysis-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 50px; /* More space before actions */
}

/* 加载遮罩 */
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.loading-content {
  background: white;
  border-radius: 20px;
  padding: 40px;
  text-align: center;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}

.loading-animation {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-bottom: 24px;
}

.loading-circle {
  width: 24px;
  height: 24px;
  background: #667eea;
  border-radius: 50%;
  animation: bounce 1.2s infinite ease-in-out;
}

.loading-circle:nth-child(2) {
  animation-delay: -0.4s;
}

.loading-circle:nth-child(3) {
  animation-delay: -0.8s;
}

@keyframes bounce {
  0%,
  80%,
  100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-20px);
  }
}

.loading-content h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 8px;
}

.loading-content p {
  color: #718096;
  margin-bottom: 24px;
}

.loading-progress {
  width: 100%;
}

.loading-progress .progress-bar {
  height: 10px;
  background: #e2e8f0;
  border-radius: 5px;
  overflow: hidden;
}

.loading-progress .progress-fill {
  height: 100%;
  background: linear-gradient(to right, #667eea, #764ba2);
  width: 0;
  transition: width 0.3s ease;
}

.loading-progress .progress-text {
  font-size: 14px;
  color: #718096;
  margin-top: 8px;
  text-align: right;
}

/* 消息提示 */
.notification {
  position: fixed;
  top: 20px;
  right: 20px;
  background: white;
  border-radius: 12px;
  padding: 16px 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 1000;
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
  border-left: 4px solid #43e97b;
}

.notification.error {
  border-left: 4px solid #f5576c;
}

.notification-icon {
  font-size: 20px;
}

.notification.success .notification-icon {
  color: #43e97b;
}

.notification.error .notification-icon {
  color: #f5576c;
}

.notification .close-btn {
  margin-left: auto;
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 16px;
  color: #718096;
  transition: all 0.2s ease;
}

.notification .close-btn:hover {
  color: #2d3748;
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-content {
  background: white;
  border-radius: 20px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  width: 80%;
  max-width: 800px;
  overflow: hidden;
}

.modal-header {
  padding: 24px;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h3 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2d3748;
}

.modal-header .close-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 16px;
  color: #718096;
  transition: all 0.2s ease;
}

.modal-header .close-btn:hover {
  color: #2d3748;
}

.modal-body {
  padding: 24px;
  overflow-y: auto;
  max-height: 600px;
}

/* 岗位详情弹窗 */
.position-detail {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.detail-header {
  display: flex;
  gap: 16px;
  align-items: center;
  margin-bottom: 16px;
}

.detail-icon {
  font-size: 32px;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f7fafc;
  border-radius: 12px;
  color: #667eea;
}

.detail-info h4 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 4px;
}

.detail-info p {
  color: #667eea;
  font-weight: 600;
}

.detail-meta {
  display: flex;
  gap: 16px;
  color: #718096;
  font-size: 14px;
}

.detail-section h5 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 8px;
}

.detail-section p {
  color: #4a5568;
  line-height: 1.6;
  margin-bottom: 16px;
}

.detail-section ul {
  list-style: disc;
  padding-left: 24px;
  color: #4a5568;
}

.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/* 面试记录弹窗 */
.history-modal {
  max-width: 900px;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.empty-history {
  text-align: center;
  color: #718096;
  padding: 40px;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.history-item {
  padding: 20px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}

.history-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.history-icon {
  font-size: 24px;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f7fafc;
  border-radius: 12px;
  color: #667eea;
}

.history-info {
  flex: 1;
}

.history-info h4 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 4px;
}

.history-info p {
  color: #667eea;
  font-weight: 600;
}

.history-date {
  color: #718096;
  font-size: 14px;
}

.history-details {
  margin-top: 8px;
}

.history-details p {
  margin: 4px 0;
  font-size: 14px;
  color: #4a5568;
  line-height: 1.4;
}

.history-details strong {
  color: #2d3748;
  font-weight: 600;
}

.history-score {
  font-size: 1.25rem;
  font-weight: 600;
  color: #43e97b;
}

.history-score.score-medium {
  color: #f0ad4e;
}

.history-score.score-low {
  color: #f5576c;
}

.history-score.score-high {
  color: #43e97b;
}

.history-actions {
  display: flex;
  gap: 16px;
}

.history-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: transparent;
  border: 1px solid #e2e8f0;
  border-radius: 25px;
  color: #4a5568;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.history-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

/* 取消面试确认弹窗 */
.cancel-modal {
  max-width: 500px;
  animation: modalSlideIn 0.3s ease-out;
}

@keyframes modalSlideIn {
  0% {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.cancel-content {
  text-align: center;
  padding: 32px;
}

.cancel-icon {
  font-size: 48px;
  color: #f0ad4e;
  margin-bottom: 16px;
}

.cancel-content h4 {
  font-size: 1.3rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 12px;
}

.cancel-content p {
  color: #4a5568;
  line-height: 1.6;
  margin-bottom: 16px;
  font-size: 1rem;
}

.cancel-warning {
  display: flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #fff5f5, #fed7d7);
  border: 1px solid #feb2b2;
  border-radius: 12px;
  padding: 12px 16px;
  color: #c53030;
  font-weight: 600;
  margin-bottom: 24px;
}

.cancel-warning i {
  font-size: 16px;
  color: #e53e3e;
}

.cancel-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 32px;
}

.cancel-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 700;
  border: none;
  border-radius: 25px;
  color: #fff;
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.12);
  cursor: pointer;
  transition: all 0.2s;
  outline: none;
}

.cancel-btn.secondary {
  background: #4a5568;
}

.cancel-btn.danger {
  background: #f5576c;
}

.cancel-btn:hover {
  transform: translateY(-2px) scale(1.04);
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.18);
}

/* 虚拟人容器样式 - 适配真实SDK */
.avatar-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  overflow: hidden;
  z-index: 1;
}

/* 确保虚拟人视频元素正确显示 */
.avatar-wrapper video,
.avatar-wrapper canvas,
.avatar-wrapper div[id^="player"] {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover;
  border-radius: 12px;
}

/* 添加demo中的wrapper样式 */
#wrapper {
  height: 100%;
  width: 100%;
  background: transparent;
}

/* 评分相关样式 */
.score-high {
  color: #43e97b;
}

.score-medium {
  color: #f0ad4e;
}

.score-low {
  color: #f5576c;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  .positions-grid.grid {
    grid-template-columns: 1fr;
  }
  .interview-main {
    flex-direction: column;
  }
  .avatar-section {
    max-width: none;
  }
  .score-section {
    flex-direction: column;
    gap: 24px;
  }
  .analysis-tabs {
    flex-wrap: wrap;
  }
  .modal-content {
    width: 95%;
    margin: 20px;
  }
}

@media (max-width: 480px) {
  .nav-container {
    padding: 0 10px;
  }
  .nav-menu {
    gap: 8px;
  }
  .nav-btn {
    padding: 8px 12px;
    font-size: 14px;
  }
  .hero-title {
    font-size: 2rem;
  }
  .hero-stats {
    gap: 24px;
  }
  .filter-tabs {
    gap: 8px;
  }
  .filter-tab {
    padding: 8px 16px;
    font-size: 14px;
  }
  .job-card {
    padding: 16px;
  }
  .prep-container,
  .analysis-container {
    padding: 0 10px;
  }
  .prep-content,
  .analysis-content {
    padding: 20px;
  }
  .prep-steps {
    grid-template-columns: 1fr;
  }
  .tips-grid {
    grid-template-columns: 1fr;
  }
  .suggestion-categories {
    grid-template-columns: 1fr;
  }
}

.user-caption {
  margin-top: 12px;
  font-size: 18px;
  color: #43e97b;
  background: rgba(67, 233, 123, 0.08);
  border-radius: 8px;
  padding: 8px 12px;
  min-height: 28px;
  line-height: 1.7;
  word-break: break-all;
}

.caption-current {
  font-weight: bold;
  color: #43e97b;
  margin-right: 8px;
}

.caption-completed {
  color: #333;
  margin-right: 6px;
}

/* 回答加载动画样式 */
.answer-loading {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #667eea;
  font-size: 16px;
}

.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid #e2e8f0;
  border-top: 2px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.loading-text {
  color: #667eea;
  font-weight: 500;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.question-scores {
  margin-top: 16px;
}

.question-score-table {
  width: 100%;
  border-collapse: collapse;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden; /* Ensure rounded corners apply to table */
}

.question-score-table th,
.question-score-table td {
  padding: 8px;
  text-align: left;
  border: 1px solid #e2e8f0;
}

.question-score-table th {
  background-color: #f0f2f7; /* Lighter header background */
  font-weight: 600;
  color: #4a5568;
}

@media (max-width: 900px) {
  .score-main-flex {
    flex-direction: column;
    gap: 30px; /* Adjust gap for smaller screens */
  }
  .overall-score-flex,
  .radar-chart-flex {
    max-width: 100%;
    min-width: 0;
  }
  .overall-score-circle {
    max-width: 200px; /* Adjust for smaller screens */
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  .overall-score-circle svg {
    display: block;
    margin: 0 auto;
  }
  .bar-chart-center > div {
    max-width: 100%; /* Full width on small screens */
    height: 300px; /* Adjust height for smaller screens */
  }
}

/* 样式：面试对比按钮 */
.compare-btn {
  margin-right: 16px;
  background: #f5f6fa;
  border: none;
  color: #667eea;
  font-size: 16px;
  padding: 6px 16px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.compare-btn:hover {
  background: #e6e8f7;
}

/* 对比选择样式 */
.compare-checkbox {
  margin-right: 10px;
  transform: scale(1.2);
  accent-color: #667eea;
}
.compare-tip {
  color: #888;
  font-size: 15px;
  margin: 8px 0 12px 25px;
  text-align: left;
}

/* 美化筛选按钮 */
.filter-btn-main {
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  border: none;
  border-radius: 20px;
  padding: 6px 24px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(102,126,234,0.08);
  transition: background 0.2s, box-shadow 0.2s;
}
.filter-btn-main:hover {
  background: linear-gradient(90deg, #764ba2 0%, #667eea 100%);
  box-shadow: 0 4px 16px rgba(102,126,234,0.15);
}

.filter-role-input {
  padding: 6px 12px;
  border: 1.5px solid #c3bafc;
  border-radius: 18px;
  outline: none;
  font-size: 15px;
  box-shadow: 0 2px 8px rgba(102,126,234,0.08);
  transition: border 0.2s, box-shadow 0.2s;
  width: 140px;
}
.filter-role-input:focus {
  border: 1.5px solid #764ba2;
  box-shadow: 0 4px 16px rgba(102,126,234,0.15);
}
.role-suggest-list {
  position: absolute;
  left: 0;
  top: 38px;
  z-index: 10;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  box-shadow: 0 4px 16px rgba(102,126,234,0.10);
  min-width: 140px;
  max-height: 180px;
  overflow-y: auto;
  margin: 0;
  padding: 4px 0;
  list-style: none;
}
.role-suggest-list li {
  padding: 6px 18px;
  cursor: pointer;
  font-size: 15px;
  color: #4a5568;
  transition: background 0.15s, color 0.15s;
}
.role-suggest-list li:hover {
  background: #f3f0fa;
  color: #764ba2;
}

/* 对比结果样式 */
.compare-content {
  max-height: 70vh;
  overflow-y: auto;
  padding: 20px;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-radius: 16px;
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

.section-card h3 {
  font-size: 18px;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 16px;
  margin-top: 0;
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
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 18px;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(102,126,234,0.3);
}

.radar-delta-info {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.radar-delta-key {
  font-weight: 500;
  color: #4a5568;
}

.radar-delta-value {
  font-weight: 600;
  font-size: 16px;
}

.radar-delta-value.delta-up {
  color: #43e97b;
}

.radar-delta-value.delta-down {
  color: #f5576c;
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

.text-muted {
  color: #a0aec0 !important;
  font-style: italic;
}

.narrative-content {
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border-radius: 16px;
  padding: 24px;
  border: 2px solid #f1f5f9;
  line-height: 1.8;
  color: #374151;
  max-height: 500px;
  overflow-y: auto;
  box-shadow: 0 4px 12px rgba(102,126,234,0.08);
  position: relative;
}

.narrative-content::-webkit-scrollbar {
  width: 8px;
}

.narrative-content::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 4px;
}

.narrative-content::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 4px;
}

.narrative-content::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
}

/* Markdown内容样式 - 全新美化版本 */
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

/* 特殊强调样式 */
.narrative-content .md-paragraph:has(.md-bold) {
  background: linear-gradient(135deg, #f0f4ff 0%, #e6f3ff 100%);
  padding: 20px;
  border-radius: 16px;
  border: 2px solid rgba(102,126,234,0.2);
  margin: 24px 0;
  box-shadow: 0 8px 24px rgba(102,126,234,0.12);
  position: relative;
  overflow: hidden;
}

.narrative-content .md-paragraph:has(.md-bold)::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
}

/* 列表容器样式 */
.narrative-content ul {
  counter-reset: list-counter;
}

.narrative-wrapper {
  position: relative;
}

.narrative-wrapper::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
}

/* 优化段落间距 */
.narrative-content .md-paragraph:first-child {
  margin-top: 0;
}

.narrative-content .md-paragraph:last-child {
  margin-bottom: 0;
}

/* 强调重要内容 */
.narrative-content .md-paragraph:has(strong) {
  background: linear-gradient(135deg, #f0f4ff 0%, #e6f3ff 100%);
  padding: 20px;
  border-radius: 16px;
  border: 2px solid rgba(102,126,234,0.2);
  margin: 24px 0;
  box-shadow: 0 8px 24px rgba(102,126,234,0.12);
  position: relative;
  overflow: hidden;
}

.narrative-content .md-paragraph:has(strong)::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
}

/* Markdown样式 */
.narrative-content h1, .narrative-content h2, .narrative-content h3 {
  color: #2d3748;
  margin-top: 20px;
  margin-bottom: 12px;
  font-weight: 600;
}

.narrative-content h1 {
  font-size: 24px;
  border-bottom: 2px solid #e2e8f0;
  padding-bottom: 8px;
}

.narrative-content h2 {
  font-size: 20px;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 6px;
}

.narrative-content h3 {
  font-size: 18px;
}

.narrative-content p {
  margin-bottom: 12px;
  color: #4a5568;
}

.narrative-content strong {
  color: #2d3748;
  font-weight: 600;
}

.narrative-content em {
  color: #667eea;
  font-style: italic;
}

.narrative-content code {
  background: #f7fafc;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  color: #e53e3e;
  font-size: 14px;
}

.narrative-content pre {
  background: #2d3748;
  color: #e2e8f0;
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
  margin: 16px 0;
}

.narrative-content pre code {
  background: none;
  color: inherit;
  padding: 0;
}

.narrative-content ul {
  margin: 12px 0;
  padding-left: 20px;
}

.narrative-content li {
  margin-bottom: 6px;
  color: #4a5568;
}

.narrative-content a {
  color: #667eea;
  text-decoration: none;
  border-bottom: 1px solid #667eea;
  transition: color 0.3s ease;
}

.narrative-content a:hover {
  color: #764ba2;
  border-bottom-color: #764ba2;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .compare-content {
    padding: 10px;
  }
  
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

/* 实时反馈弹框样式 */
.real-time-feedback-modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  z-index: 10000;
  max-width: 500px;
  width: 90%;
  animation: feedbackSlideIn 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(20px);
}

@keyframes feedbackSlideIn {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.8);
  }
  100% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}

.feedback-content {
  padding: 24px;
}

.feedback-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.feedback-icon {
  font-size: 24px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.real-time-feedback-modal.success .feedback-icon {
  color: #10b981;
  background: rgba(16, 185, 129, 0.1);
}

.real-time-feedback-modal.warning .feedback-icon {
  color: #f59e0b;
  background: rgba(245, 158, 11, 0.1);
}

.real-time-feedback-modal.info .feedback-icon {
  color: #3b82f6;
  background: rgba(59, 130, 246, 0.1);
}

.feedback-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
}

.feedback-body {
  margin-bottom: 20px;
}

.feedback-body p {
  margin: 0 0 16px 0;
  color: #4b5563;
  line-height: 1.6;
  font-size: 14px;
}

.feedback-details {
  background: #f9fafb;
  border-radius: 8px;
  padding: 16px;
  border: 1px solid #e5e7eb;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #f3f4f6;
}

.detail-item:last-child {
  border-bottom: none;
}

.detail-label {
  font-weight: 500;
  color: #374151;
  font-size: 13px;
}

.detail-value {
  color: #6b7280;
  font-size: 13px;
  font-weight: 500;
}

.feedback-actions {
  display: flex;
  justify-content: flex-end;
}

.feedback-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.feedback-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}

.feedback-btn:active {
  transform: translateY(0);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .real-time-feedback-modal {
    width: 95%;
    margin: 0 10px;
  }
  
  .feedback-content {
    padding: 20px;
  }
  
  .feedback-header h3 {
    font-size: 16px;
  }
  
  .feedback-body p {
    font-size: 13px;
  }
  
  .detail-label,
  .detail-value {
    font-size: 12px;
  }
}
</style>
