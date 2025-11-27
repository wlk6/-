<template>
  <div class="profile-container">
    <!-- 背景装饰 -->
    <div class="background-decoration">
      <div class="floating-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
        <div class="shape shape-4"></div>
        <div class="shape shape-5"></div>
        <div class="shape shape-6"></div>
      </div>
      <div class="gradient-overlay"></div>
    </div>
    <!-- 顶部导航栏 -->
    <div class="top-navigation">
      <div class="nav-container">
        <!-- 左侧logo和标题 -->
        <div class="nav-brand">
          <div class="brand-icon">
            <i class="fas fa-user-circle"></i>
          </div>
          <h1 class="brand-title">个人中心</h1>
        </div>
        <!-- 中间导航菜单 -->
        <div class="nav-tabs">
          <div class="tabs-wrapper">
            <div
              class="tab-indicator"
              :style="{ transform: `translateX(${indicatorPosition}px)`, width: `${indicatorWidth}px` }"
            ></div>
            <button
              ref="profileTab"
              class="nav-tab"
              :class="{ active: activeTab === 'profile' }"
              @click="switchTab('profile')"
            >
              <div class="tab-icon">
                <i class="fas fa-user"></i>
              </div>
              <div class="tab-content">
                <h3>个人信息</h3>
                <p>PROFILE</p>
              </div>
            </button>
            <button
              ref="resumeTab"
              class="nav-tab"
              :class="{ active: activeTab === 'resume' }"
              @click="switchTab('resume')"
            >
              <div class="tab-icon">
                <i class="fas fa-file-alt"></i>
              </div>
              <div class="tab-content">
                <h3>简历管理</h3>
                <p>RESUME</p>
              </div>
            </button>
            <button
              ref="securityTab"
              class="nav-tab"
              :class="{ active: activeTab === 'security' }"
              @click="switchTab('security')"
            >
              <div class="tab-icon">
                <i class="fas fa-shield-alt"></i>
              </div>
              <div class="tab-content">
                <h3>账户安全</h3>
                <p>SECURITY</p>
              </div>
            </button>
          </div>
        </div>
        <!-- 右侧操作按钮 -->
        <div class="nav-actions">
          <!-- 智能岗位推荐 -->
          <div v-if="recommendedPosition && !recommendationDismissed" class="job-recommendation" @mouseenter="resetAutoHideTimer">
            <div class="recommendation-content">
              <div class="recommendation-icon">
                <i class="fas fa-lightbulb"></i>
                <div class="icon-sparkle sparkle-1"></div>
                <div class="icon-sparkle sparkle-2"></div>
                <div class="icon-sparkle sparkle-3"></div>
              </div>
              <div class="recommendation-text">
                <span class="recommendation-title">
                  <span class="title-highlight">猜您想面试</span>
                </span>
                <span class="recommendation-position">
                  <span class="position-highlight">{{ recommendedPosition.title }}</span>
                  <span class="confidence-badge">匹配度 {{ Math.round(recommendedPosition.confidence) }}%</span>
                </span>
              </div>
              <div class="recommendation-actions">
                <button class="recommendation-btn primary" @click="startRecommendedInterview">
                  <i class="fas fa-play"></i>
                  <span>前往面试</span>
                  <div class="btn-ripple"></div>
                </button>
                <button class="recommendation-btn refresh" @click="refreshRecommendation" title="换一个推荐">
                  <i class="fas fa-sync-alt"></i>
                </button>
                <button class="recommendation-btn dismiss" @click="dismissRecommendation">
                  <i class="fas fa-times"></i>
                </button>
              </div>
            </div>
            <!-- <div class="recommendation-arrow">
              <i class="fas fa-arrow-right"></i>
            </div> -->
            <div class="recommendation-particles">
              <div class="particle particle-1"></div>
              <div class="particle particle-2"></div>
              <div class="particle particle-3"></div>
              <div class="particle particle-4"></div>
              <div class="particle particle-5"></div>
            </div>
          </div>
          
          <button
            class="action-btn refresh-btn"
            @click="refreshAllData"
            :disabled="isLoading"
            title="刷新信息"
          >
            <i class="fas fa-sync-alt" style="font-size: 20px;" :class="{ 'fa-spin': isLoading }"></i>
          </button>
          <button
            class="action-btn home-btn"
            @click="goToHome"
            title="回到主页"
          >
            <i class="fas fa-home"></i>
            <span class="btn-text">主页</span>
          </button>
        </div>
      </div>
    </div>
    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 用户头部信息卡片 -->
      <div v-if="activeTab === 'profile'" class="user-header-card">
        <div class="header-background">
          <div class="header-pattern"></div>
        </div>
        <div class="header-content">
          <div class="avatar-section">
            <div class="avatar-container" @click="triggerAvatarUpload">
              <img 
                :src="userInfo.avatar || '/placeholder.svg?height=120&width=120'" 
                :alt="userInfo.username"
                class="avatar-image"
              >
              <div class="avatar-overlay">
                <i class="fas fa-camera"></i>
                <span>更换头像</span>
              </div>
              <input 
                ref="avatarInput" 
                type="file" 
                accept="image/*" 
                @change="handleAvatarChange"
                style="display: none"
              >
            </div>
            <div class="user-basic-info">
              <h1 class="username">{{ userInfo.username || '未设置用户名' }}</h1>
              <p class="user-intro">{{ userInfo.introduce || '这个人很懒，什么都没有留下...' }}</p>
              <div class="user-stats">
                <div class="stat-item">
                  <i class="fas fa-map-marker-alt"></i>
                  <span>{{ userInfo.city || '未设置城市' }}</span>
                </div>
                <div class="stat-item">
                  <i class="fas fa-envelope"></i>
                  <span>{{ userInfo.email || '未设置邮箱' }}</span>
                </div>
                
              </div>
            </div>
          </div>
          <div class="header-actions">
          <button 
            class="edit-profile-btn"
            @click="toggleEditMode"
            :class="{ active: isEditing }"
          >
            <i :class="isEditing ? 'fas fa-times' : 'fas fa-edit'"></i>
            {{ isEditing ? '取消编辑' : '编辑资料' }}
          </button>
        </div>
      </div>
      </div>
      <!-- 内容区域 -->
      <div class="tab-content-area">
        <!-- 个人信息标签页 -->
        <transition name="fade-slide" mode="out-in">
          <div v-if="activeTab === 'profile'" key="profile" class="tab-pane">
        <div class="info-card" :class="{ editing: isEditing }">
          <div class="card-header">
            <h3>
                  <i class="fas fa-user-circle"></i>
              基本信息
                  <span v-if="isEditing" class="edit-badge">编辑模式</span>
            </h3>
          </div>
          <div class="card-content">
            <form @submit.prevent="saveProfile" class="profile-form">
              <div class="form-grid">
                <div class="form-group">
                  <label>用户名</label>
                  <div class="input-wrapper">
                    <input 
                      v-model="editForm.username"
                      :readonly="!isEditing"
                      type="text"
                      placeholder="请输入用户名"
                      class="form-input"
                          :class="{ 'editing': isEditing }"
                    >
                    <i class="fas fa-user input-icon"></i>
                  </div>
                </div>
                <div class="form-group">
                  <label>性别</label>
                  <div class="input-wrapper">
                    <select 
                      v-model="editForm.gender"
                      :disabled="!isEditing"
                      class="form-input"
                          :class="{ 'editing': isEditing }"
                    >
                      <option value="">请选择性别</option>
                      <option value="male">男</option>
                      <option value="female">女</option>
                      <option value="other">其他</option>
                    </select>
                    <i class="fas fa-venus-mars input-icon"></i>
                  </div>
                </div>
                <div class="form-group">
                  <label>手机号码</label>
                  <div class="input-wrapper">
                    <input 
                      v-model="editForm.phone"
                      type="tel"
                      placeholder="请输入手机号码"
                      class="form-input"
                          :disabled="true"
                    >
                    <i class="fas fa-phone input-icon"></i>
                  </div>
                </div>
                <div class="form-group">
                  <label>邮箱地址</label>
                      <div class="input-wrapper email-wrapper">
                    <input 
                      v-model="editForm.email"
                      type="email"
                      placeholder="请输入邮箱地址"
                      class="form-input"
                          :disabled="true"
                    >
                    <i class="fas fa-envelope input-icon"></i>
                        <button type="button" class="btn btn-outline btn-sm" @click="openChangeEmailModal">
                          更换邮箱
                        </button>
                  </div>
                </div>
                <div class="form-group">
                  <label>生日</label>
                  <div class="input-wrapper">
                    <input 
                      v-model="editForm.birthday"
                      :readonly="!isEditing"
                      type="date"
                      class="form-input"
                          :class="{ 'editing': isEditing }"
                    >
                    <i class="fas fa-birthday-cake input-icon"></i>
                  </div>
                </div>
                <div class="form-group">
                      <label>省份</label>
                  <div class="input-wrapper">
                        <select
                          v-model="editForm.province"
                          :disabled="!isEditing"
                          class="form-input"
                          :class="{ 'editing': isEditing }"
                        >
                          <option value="">请选择省份</option>
                          <option v-for="prov in provinceOptions" :key="prov" :value="prov">{{ prov }}</option>
                        </select>
                        <i class="fas fa-map-marker-alt input-icon"></i>
                      </div>
                    </div>
                    <div class="form-group">
                      <label>城市</label>
                      <div class="input-wrapper">
                        <select
                      v-model="editForm.city"
                          :disabled="!isEditing || !editForm.province"
                      class="form-input"
                          :class="{ 'editing': isEditing }"
                    >
                          <option value="">请选择城市</option>
                          <option v-for="city in cityOptions" :key="city" :value="city">{{ city }}</option>
                        </select>
                    <i class="fas fa-map-marker-alt input-icon"></i>
                  </div>
                </div>
                    <div class="form-group">
                      <label>县/区</label>
                      <div class="input-wrapper">
                        <select
                          v-model="editForm.country"
                          :disabled="!isEditing || !editForm.city"
                          class="form-input"
                          :class="{ 'editing': isEditing }"
                        >
                          <option value="">请选择县/区</option>
                          <option v-for="c in countryOptions" :key="c" :value="c">{{ c }}</option>
                        </select>
                        <i class="fas fa-map-marker-alt input-icon"></i>
              </div>
                    </div>
                  </div>
              <div class="form-group full-width">
                <label>个人简介</label>
                <div class="input-wrapper">
                  <textarea 
                    v-model="editForm.introduce"
                    :readonly="!isEditing"
                    placeholder="请输入个人简介..."
                    class="form-textarea"
                        :class="{ 'editing': isEditing }"
                    rows="4"
                  ></textarea>
                  <i class="fas fa-quote-left input-icon"></i>
                </div>
              </div>
              <div v-if="isEditing" class="form-actions">
                <button 
                  type="button" 
                  @click="cancelEdit"
                  class="btn btn-secondary"
                  :disabled="isSaving"
                >
                  <i class="fas fa-times"></i>
                  取消
                </button>
                <button 
                  type="submit" 
                  class="btn btn-primary"
                  :disabled="isSaving"
                >
                  <i class="fas fa-save"></i>
                  <span v-if="isSaving">保存中...</span>
                  <span v-else>保存修改</span>
                </button>
              </div>
            </form>
          </div>
        </div>
          </div>
        </transition>
        <!-- 简历管理标签页 -->
        <transition name="fade-slide" mode="out-in">
          <div v-if="activeTab === 'resume'" key="resume" class="tab-pane">
            <!-- 简历竞争力三维图 -->
            <div class="resume-competency-card">
              <div class="card-header">
                <h3>
                  <i class="fas fa-chart-pie"></i>
                  简历竞争力三维图
                  <span class="competency-subtitle">基于您的简历信息分析</span>
                </h3>
              </div>
              <div class="competency-content">
                <div class="competency-chart-container">
                  <div class="competency-chart" ref="competencyChart">
                    <canvas id="radarCanvas" ref="radarCanvas" width="300" height="300"></canvas>
                  </div>
                  <div class="chart-legend">
                    <div class="legend-item">
                      <div class="legend-color match-color"></div>
                      <span>匹配度</span>
                    </div>
                    <div class="legend-item">
                      <div class="legend-color data-color"></div>
                      <span>数据化</span>
                    </div>
                    <div class="legend-item">
                      <div class="legend-color professional-color"></div>
                      <span>专业性</span>
                    </div>
                  </div>
                </div>
                <div class="competency-details">
                  <div class="competency-metrics">
                    <div class="metric-card" v-for="metric in competencyMetrics" :key="metric.name">
                      <div class="metric-header">
                        <i :class="metric.icon" class="metric-icon"></i>
                        <h4>{{ metric.name }}</h4>
                        <div class="metric-score">{{ metric.score }}%</div>
                      </div>
                      <div class="metric-progress">
                        <div class="progress-bar">
                          <div class="progress-fill" :style="{ width: metric.score + '%', backgroundColor: metric.color }"></div>
                        </div>
                      </div>
                      <div class="metric-description">{{ metric.description }}</div>
                      <div class="metric-suggestions" v-if="metric.suggestions.length">
                        <h5>改进建议：</h5>
                        <ul>
                          <li v-for="suggestion in metric.suggestions" :key="suggestion">{{ suggestion }}</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- 原有的简历管理内容 -->
            <div class="resume-management-card">
              <!-- 流程提示卡片 -->
              <div class="info-card process-guide-card">
                <div class="card-header">
                  <h3>
                    <i class="fas fa-lightbulb"></i>
                    简历管理流程
                  </h3>
                </div>
                <div class="card-content">
                  <div class="process-steps">
                    <div class="process-step">
                      <div class="step-number">1</div>
                      <div class="step-content">
                        <h4>新增编辑</h4>
                        <p>使用模板创建简历或编辑现有简历</p>
                      </div>
                    </div>
                    <div class="process-arrow">
                      <i class="fas fa-arrow-right"></i>
                    </div>
                    <div class="process-step">
                      <div class="step-number">2</div>
                      <div class="step-content">
                        <h4>导出下载</h4>
                        <p>将编辑好的简历导出为DOCX格式</p>
                      </div>
                    </div>
                    <div class="process-arrow">
                      <i class="fas fa-arrow-right"></i>
                    </div>
                    <div class="process-step">
                      <div class="step-number">3</div>
                      <div class="step-content">
                        <h4>拖拽上传</h4>
                        <p>将导出的文件拖拽到上传区域</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <!-- 简历上传区域 -->
              <div class="info-card upload-card">
                <div class="card-header">
                  <h3>
                    <i class="fas fa-cloud-upload-alt"></i>
                    上传简历
                  </h3>
                </div>
                <div class="card-content">
                  <div class="upload-area">
                    <input
                      ref="resumeFileInput"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      @change="handleResumeUpload"
                      style="display: none"
                    >
                    <div
                      class="upload-zone"
                      @click="$refs.resumeFileInput?.click()"
                      @dragover.prevent="isDragging = true"
                      @dragleave.prevent="isDragging = false"
                      @drop.prevent="handleResumeDrop"
                      :class="{ dragging: isDragging }"
                    >
                      <div class="upload-content">
                        <i class="fas fa-file-upload upload-icon"></i>
                        <h4>点击上传或拖拽简历文件</h4>
                        <p>支持 PDF、DOC、DOCX 格式，最大 10MB</p>
                      </div>
                    </div>
                    <div v-if="selectedResumeFile" class="selected-file">
                      <div class="file-info">
                        <i class="fas fa-file-alt"></i>
                        <div class="file-details">
                          <span class="file-name">{{ selectedResumeFile.name }}</span>
                          <span class="file-size">{{ formatFileSize(selectedResumeFile.size) }}</span>
                        </div>
                      </div>
                      <button class="remove-btn" @click="removeSelectedFile">
                        <i class="fas fa-times"></i>
                      </button>
                    </div>
                    <button
                      v-if="selectedResumeFile"
                      class="btn btn-primary upload-btn"
                      @click="uploadResume"
                      :disabled="isUploading"
                    >
                      <span v-if="isUploading" class="loading-spinner"></span>
                      <i v-else class="fas fa-upload"></i>
                      {{ isUploading ? '上传中...' : '确认上传' }}
                    </button>
                  </div>
                </div>
              </div>
              <!-- 简历列表 -->
              <div class="info-card resume-list-card">
                <div class="card-header">
                  <h3>
                    <i class="fas fa-list-alt"></i>
                    我的简历
                    <!-- <span class="resume-count">{{ resumeList.length }}</span> -->
                  </h3>
                  <div class="header-actions">
                    <button
                      v-if="resumeList.length === 0"
                      class="btn btn-primary btn-sm"
                      @click="createNewResume"
                    >
                      <i class="fas fa-plus"></i>
                      新增简历
                    </button>
                    <button class="btn btn-outline btn-sm" @click="getResumeList">
                      <i class="fas fa-sync-alt" :class="{ 'fa-spin': isLoadingResumes }"></i>
                      刷新
                    </button>
                  </div>
                </div>
                <div class="card-content">
                  <div v-if="isLoadingResumes" class="loading-state">
                    <div class="loading-spinner-large"></div>
                    <p>加载简历列表中...</p>
                  </div>
                  <div v-else-if="resumeList.length === 0" class="empty-state">
                    <div class="empty-icon">📄</div>
                    <h4>暂无简历</h4>
                    <p>创建您的第一份简历开始管理</p>
                    <button class="btn btn-primary" @click="createNewResume">
                      <i class="fas fa-plus"></i>
                      新增简历
                    </button>
                  </div>
                  <div v-else class="resume-list">
                    <div v-if="latestResume" class="resume-item-card latest-resume">
                      <div class="resume-item-header">
                        <span class="resume-filename">{{ 王小明 }}</span>
                        <span class="resume-uploadtime">{{ formatDate(latestResume.upload_time) }}</span>
                        <span class="latest-badge">最新</span>
                      </div>
                      <!-- 内容渲染兜底逻辑 -->
                      <div class="resume-content-preview">
                        <template v-if="latestResume && latestResume.parsed_data && Object.keys(latestResume.parsed_data).length > 0">
                          <ResumeDataRenderer :data="latestResume.parsed_data" />
                        </template>
                        <template v-else-if="latestResume && (latestResume.content || latestResume.resume_content || latestResume.raw_content || latestResume.text)">
                          <div class="resume-raw-content">
                            <h4>简历原文</h4>
                            <pre>{{ latestResume.content || latestResume.resume_content || latestResume.raw_content || latestResume.text }}</pre>
                          </div>
                        </template>
                        <template v-else>
                          <p>暂无简历内容</p>
                        </template>
                      </div>
                      <div class="resume-actions">
                        <button class="action-btn edit-btn" @click="openDocxEditor(latestResume)">编辑</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </transition>
        <!-- 账户安全标签页 -->
        <transition name="fade-slide" mode="out-in">
          <div v-if="activeTab === 'security'" key="security" class="tab-pane">
        <div class="info-card">
          <div class="card-header">
            <h3>
              <i class="fas fa-shield-alt"></i>
              账户安全
            </h3>
          </div>
          <div class="card-content">
            <div class="security-items">
              <div class="security-item">
                <div class="security-info">
                      <div class="security-icon">
                  <i class="fas fa-lock"></i>
                      </div>
                      <div class="security-details">
                    <h4>登录密码</h4>
                        <p>定期更换密码，保障账户安全</p>
                  </div>
                </div>
                    <button class="btn btn-outline" @click="openChangePasswordModal">
                      <i class="fas fa-key"></i>
                      修改密码
                </button>
              </div>
              <div class="security-item">
                <div class="security-info">
                      <div class="security-icon">
                  <i class="fas fa-envelope"></i>
                      </div>
                      <div class="security-details">
                    <h4>邮箱绑定</h4>
                    <p>{{ userInfo.email ? '已绑定' : '未绑定' }}</p>
                  </div>
                </div>
                    <button class="btn btn-outline" @click="openChangeEmailModal">
                      <i class="fas fa-envelope"></i>
                  {{ userInfo.email ? '更换邮箱' : '绑定邮箱' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
        </transition>
    </div>
    </div>
    <!-- 简历编辑器 -->
    <transition name="modal">
    <div v-if="showResumeEditor" class="resume-editor-overlay">
      <div class="resume-editor-container">
        <div class="editor-header">
          <h3>
            <i class="fas fa-edit"></i>
            {{ currentEditingResume ? '编辑简历' : '新增简历' }}
          </h3>
          <div class="editor-actions">
            <button class="btn btn-secondary" @click="closeResumeEditor">
              <i class="fas fa-times"></i>
              关闭
            </button>
            <button class="btn btn-primary" @click="saveEditedResume" :disabled="isSavingResume">
              <i class="fas fa-save"></i>
              {{ isSavingResume ? '保存中...' : '保存简历' }}
            </button>
          </div>
        </div>
        <div class="editor-content">
          <ResumeEditor v-model="editingResumeData" />
        </div>
      </div>
    </div>
    </transition>
    <!-- 取消编辑确认弹窗 -->
    <transition name="modal">
      <div v-if="showCancelConfirmModal" class="modal-overlay" @click="closeCancelConfirmModal">
        <div class="modal-content cancel-confirm-modal" @click.stop>
          <div class="modal-header">
            <div class="warning-icon">
              <i class="fas fa-exclamation-triangle"></i>
            </div>
            <h3>确认取消编辑</h3>
          </div>
          <div class="modal-body">
            <p class="confirm-message">您的编辑内容尚未保存，确定要取消编辑吗？</p>
            <div class="confirm-actions">
              <button class="btn btn-secondary" @click="closeCancelConfirmModal">
                <i class="fas fa-arrow-left"></i>
                继续编辑
              </button>
              <button class="btn btn-danger" @click="confirmCancelEdit">
                <i class="fas fa-times"></i>
                确认取消
              </button>
            </div>
          </div>
        </div>
      </div>
    </transition>
    <!-- 加载遮罩 -->
    <div v-if="isLoading" class="loading-overlay">
      <div class="loading-spinner">
        <div class="spinner"></div>
        <p>{{ loadingText }}</p>
      </div>
    </div>
    <!-- 消息提示 -->
    <transition name="notification">
    <div v-if="notification.show" class="notification" :class="notification.type">
      <i :class="notification.icon"></i>
      <span>{{ notification.message }}</span>
      <button @click="hideNotification" class="notification-close">
        <i class="fas fa-times"></i>
      </button>
    </div>
    </transition>
    <!-- 修改密码模态框 -->
    <transition name="modal">
      <div v-if="showChangePasswordModal" class="modal-overlay" @click="closeChangePasswordModal">
        <div class="modal-content" @click.stop>
          <div class="modal-header">
            <h3>修改密码</h3>
            <button @click="closeChangePasswordModal" class="modal-close">
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="changePassword" class="password-form">
              <div class="form-group">
                <label>新密码</label>
                <div class="input-wrapper">
                  <input
                    v-model="passwordForm.newPassword"
                    type="password"
                    placeholder="请输入新密码"
                    class="form-input"
                    required
                  >
                  <i class="fas fa-key input-icon"></i>
                </div>
              </div>
              <div class="form-group">
                <label>确认新密码</label>
                <div class="input-wrapper">
                  <input
                    v-model="passwordForm.confirmPassword"
                    type="password"
                    placeholder="请再次输入新密码"
                    class="form-input"
                    required
                  >
                  <i class="fas fa-key input-icon"></i>
                </div>
              </div>
              <div class="form-group">
                <label>邮箱验证码</label>
                <div class="input-wrapper code-wrapper">
                  <input
                    v-model="passwordForm.code"
                    type="text"
                    maxlength="6"
                    placeholder="请输入验证码"
                    class="form-input"
                    required
                  >
                  <i class="fas fa-shield-alt input-icon"></i>
                  <button type="button" class="btn btn-outline btn-sm" @click="sendPasswordCode" :disabled="codeCountdown>0">
                    {{ codeCountdown > 0 ? `${codeCountdown}s` : '发送验证码' }}
                  </button>
                </div>
              </div>
              <div class="form-actions">
                <button
                  type="button"
                  @click="closeChangePasswordModal"
                  class="btn btn-secondary"
                  :disabled="isChangingPassword"
                >
                  取消
                </button>
                <button
                  type="submit"
                  class="btn btn-primary"
                  :disabled="isChangingPassword"
                >
                  <span v-if="isChangingPassword">修改中...</span>
                  <span v-else>确认修改</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </transition>
    <!-- 更换邮箱弹窗 -->
    <transition name="modal">
      <div v-if="showChangeEmailModal" class="modal-overlay" @click="closeChangeEmailModal">
        <div class="modal-content" @click.stop>
          <div class="modal-header">
            <h3>更换邮箱</h3>
            <button @click="closeChangeEmailModal" class="modal-close">
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="changeEmail" class="email-form">
              <div class="form-group">
                <label>新邮箱</label>
                <div class="input-wrapper">
                  <input
                    v-model="changeEmailForm.email"
                    type="email"
                    placeholder="请输入新邮箱"
                    class="form-input"
                    required
                  >
                  <i class="fas fa-envelope input-icon"></i>
                </div>
              </div>
              <div class="form-group">
                <label>验证码</label>
                <div class="input-wrapper code-wrapper">
                  <input
                    v-model="changeEmailForm.code"
                    type="text"
                    maxlength="6"
                    placeholder="请输入验证码"
                    class="form-input"
                    required
                  >
                  <i class="fas fa-shield-alt input-icon"></i>
                  <button type="button" class="btn btn-outline btn-sm" @click="sendChangeEmailCode" :disabled="changeEmailCodeCountdown>0">
                    {{ changeEmailCodeCountdown > 0 ? `${changeEmailCodeCountdown}s` : '发送验证码' }}
                  </button>
                </div>
              </div>
              <div class="form-actions">
                <button
                  type="button"
                  @click="closeChangeEmailModal"
                  class="btn btn-secondary"
                  :disabled="isChangingEmail"
                >
                  取消
                </button>
                <button
                  type="submit"
                  class="btn btn-primary"
                  :disabled="isChangingEmail"
                >
                  <span v-if="isChangingEmail">提交中...</span>
                  <span v-else>确认更换</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </transition>
    <!-- 详情弹窗 -->
    <transition name="modal">
      <div v-if="showResumeDetailModal" class="modal-overlay" @click="showResumeDetailModal = false">
        <div class="modal-content resume-detail-modal" @click.stop>
          <div class="modal-header">
            <h3>{{ getResumeName(selectedResume) }}</h3>
            <div class="header-actions">
              <button class="btn btn-primary btn-sm" @click="editResumeFromDetail">
                <i class="fas fa-edit"></i>
                编辑
              </button>
              <button @click="showResumeDetailModal = false" class="modal-close">
                <i class="fas fa-times"></i>
              </button>
            </div>
          </div>
          <div class="modal-body">
            <p class="resume-detail-upload">创建时间：{{ formatDate(selectedResume?.upload_time) }}</p>
            <div class="resume-detail-section">
              <h4>简历信息</h4>
              <div class="resume-detail-content">
                <template v-if="selectedResume && selectedResume.parsed_data && Object.keys(selectedResume.parsed_data).length > 0">
                  <ResumeDataRenderer :data="selectedResume.parsed_data" />
                </template>
                <template v-else-if="selectedResume && (selectedResume.content || selectedResume.resume_content || selectedResume.raw_content || selectedResume.text)">
                  <div class="resume-raw-content">
                    <h4>简历原文</h4>
                    <pre>{{ selectedResume.content || selectedResume.resume_content || selectedResume.raw_content || selectedResume.text }}</pre>
                  </div>
                </template>
                <template v-else>
                  <p>暂无简历内容或解析数据</p>
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick, watch, onBeforeUnmount, computed } from 'vue'
import userApi from '@/assets/api/user'
import resumeApi from '@/assets/api/resume'
import ResumeDataRenderer from '../components/ResumeDataRenderer.vue' // 导入新的组件
import ResumeEditor from '../components/ResumeEditor.vue' // 导入新的组件
import { getDefaultResumeSchema, deepMerge } from '../assets/utils/resumeUtils' // 导入工具函数
import chinaDivision from '../assets/pcas.json'
import html2pdf from 'html2pdf.js';
import { normalizeResumeData } from '../assets/utils/normalizeResumeData'
import { QuillEditor } from '@vueup/vue-quill'
import mammoth from 'mammoth'

    // 响应式数据
const activeTab = ref('profile')
    const isLoading = ref(false)
    const loadingText = ref('加载中...')
    const isEditing = ref(false)
    const isSaving = ref(false)
const isChangingPassword = ref(false)
const isChangingEmail = ref(false)
const isUploading = ref(false)
const isLoadingResumes = ref(false)
const isSavingResume = ref(false)
const isDragging = ref(false)
    const avatarInput = ref(null)
const resumeFileInput = ref(null)
const showChangePasswordModal = ref(false)
const showChangeEmailModal = ref(false)
const showResumeEditor = ref(false)
const showResumeDetailModal = ref(false)
const showCancelConfirmModal = ref(false)

// 导航指示器相关
const indicatorPosition = ref(0)
const indicatorWidth = ref(0)
const profileTab = ref(null)
const resumeTab = ref(null)
const securityTab = ref(null)

// 简历相关
const selectedResumeFile = ref(null)
const resumeList = ref([])
const currentEditingResume = ref(null)
const editingResumeData = ref(getDefaultResumeSchema()) // 初始化为模板
const selectedResume = ref(null)

// 简历竞争力分析相关
const competencyChart = ref(null)

// 不同岗位的模拟竞争力数据
const competencyDataByPosition = {
  'Python工程师': {
    '匹配度': {
      score: 85,
      description: '简历与Python开发工程师岗位的匹配程度',
      suggestions: [
        'Python技能匹配度较高，建议突出Django/Flask框架经验',
        '数据库技能符合要求，可增加MongoDB/Redis经验',
        '建议补充Docker容器化部署经验',
        '可增加微服务架构相关项目经验'
      ]
    },
    '数据化': {
      score: 72,
      description: '简历中量化数据和成果的体现',
      suggestions: [
        '建议量化项目成果，如"提升系统性能30%"',
        '可增加用户量、并发量等具体数据',
        '建议添加代码量、项目规模等量化指标',
        '可突出解决的技术难题和业务价值'
      ]
    },
    '专业性': {
      score: 78,
      description: '简历的专业程度和行业认知',
      suggestions: [
        '技术栈描述较为专业，建议增加技术深度',
        '可补充Python生态相关技术经验',
        '建议增加代码质量、测试覆盖率等专业指标',
        '可突出技术选型和架构设计能力'
      ]
    }
  },
  // '前端工程师': {
  //   '匹配度': {
  //     score: 88,
  //     description: '简历与前端开发工程师岗位的匹配程度',
  //     suggestions: [
  //       '前端技能匹配度优秀，建议突出React/Vue框架经验',
  //       '可增加TypeScript和现代前端工具链经验',
  //       '建议补充移动端适配和性能优化经验',
  //       '可增加前端工程化和自动化部署经验'
  //     ]
  //   },
  //   '数据化': {
  //     score: 75,
  //     description: '简历中量化数据和成果的体现',
  //     suggestions: [
  //       '建议量化页面性能提升数据',
  //       '可增加用户交互体验改善指标',
  //       '建议添加代码覆盖率、构建时间等指标',
  //       '可突出解决的前端技术难题'
  //     ]
  //   },
  //   '专业性': {
  //     score: 82,
  //     description: '简历的专业程度和行业认知',
  //     suggestions: [
  //       '前端技术栈描述专业，建议增加技术深度',
  //       '可补充现代前端生态相关技术经验',
  //       '建议增加代码质量、测试覆盖率等专业指标',
  //       '可突出前端架构设计和技术选型能力'
  //     ]
  //   }
  // },
  // 'Java工程师': {
  //   '匹配度': {
  //     score: 90,
  //     description: '简历与Java开发工程师岗位的匹配程度',
  //     suggestions: [
  //       'Java技能匹配度优秀，建议突出Spring生态经验',
  //       '可增加微服务架构和分布式系统经验',
  //       '建议补充高并发和性能优化经验',
  //       '可增加DevOps和CI/CD经验'
  //     ]
  //   },
  //   '数据化': {
  //     score: 80,
  //     description: '简历中量化数据和成果的体现',
  //     suggestions: [
  //       '建议量化系统性能提升数据',
  //       '可增加并发量和吞吐量指标',
  //       '建议添加代码质量和测试覆盖率指标',
  //       '可突出解决的系统架构难题'
  //     ]
  //   },
  //   '专业性': {
  //     score: 85,
  //     description: '简历的专业程度和行业认知',
  //     suggestions: [
  //       'Java技术栈描述专业，建议增加技术深度',
  //       '可补充企业级开发相关技术经验',
  //       '建议增加架构设计和技术选型能力',
  //       '可突出解决复杂业务问题的能力'
  //     ]
  //   }
  // },
  // '产品经理': {
  //   '匹配度': {
  //     score: 75,
  //     description: '简历与产品经理岗位的匹配程度',
  //     suggestions: [
  //       '产品思维匹配度良好，建议突出用户研究经验',
  //       '可增加数据分析能力，如SQL、Excel等',
  //       '建议补充产品规划和项目管理经验',
  //       '可增加竞品分析和市场调研能力'
  //     ]
  //   },
  //   '数据化': {
  //     score: 68,
  //     description: '简历中量化数据和成果的体现',
  //     suggestions: [
  //       '建议量化产品成果，如用户增长、转化率等',
  //       '可增加产品指标和KPI达成情况',
  //       '建议添加项目规模和影响范围数据',
  //       '可突出解决的产品难题和业务价值'
  //     ]
  //   },
  //   '专业性': {
  //     score: 72,
  //     description: '简历的专业程度和行业认知',
  //     suggestions: [
  //       '产品描述较为专业，建议增加行业深度',
  //       '可补充产品方法论和工具使用经验',
  //       '建议增加跨部门协作和沟通能力',
  //       '可突出产品战略思维和创新能力'
  //     ]
  //   }
  // },
  // '测试工程师': {
  //   '匹配度': {
  //     score: 82,
  //     description: '简历与测试工程师岗位的匹配程度',
  //     suggestions: [
  //       '测试技能匹配度良好，建议突出自动化测试经验',
  //       '可增加性能测试和安全测试能力',
  //       '建议补充测试工具和框架使用经验',
  //       '可增加测试流程优化和质量保障经验'
  //     ]
  //   },
  //   '数据化': {
  //     score: 70,
  //     description: '简历中量化数据和成果的体现',
  //     suggestions: [
  //       '建议量化测试成果，如缺陷发现率、测试覆盖率等',
  //       '可增加测试效率提升数据',
  //       '建议添加测试用例数量和执行情况',
  //       '可突出质量改进和风险控制成果'
  //     ]
  //   },
  //   '专业性': {
  //     score: 76,
  //     description: '简历的专业程度和行业认知',
  //     suggestions: [
  //       '测试技术描述专业，建议增加技术深度',
  //       '可补充测试理论和最佳实践',
  //       '建议增加测试策略和方案设计能力',
  //       '可突出质量意识和风险识别能力'
  //     ]
  //   }
  // }
}

// 默认使用Python工程师的数据
const pythonCompetencyData = competencyDataByPosition['Python工程师']

const competencyMetrics = ref([
  {
    name: '匹配度',
    icon: 'fas fa-bullseye',
    color: '#667eea',
    score: pythonCompetencyData['匹配度'].score,
    description: pythonCompetencyData['匹配度'].description,
    suggestions: pythonCompetencyData['匹配度'].suggestions
  },
  {
    name: '数据化',
    icon: 'fas fa-chart-line',
    color: '#43e97b',
    score: pythonCompetencyData['数据化'].score,
    description: pythonCompetencyData['数据化'].description,
    suggestions: pythonCompetencyData['数据化'].suggestions
  },
  {
    name: '专业性',
    icon: 'fas fa-user-tie',
    color: '#f093fb',
    score: pythonCompetencyData['专业性'].score,
    description: pythonCompetencyData['专业性'].description,
    suggestions: pythonCompetencyData['专业性'].suggestions
  }
])

// 智能岗位推荐相关
const recommendedPosition = ref(null)
const recommendationDismissed = ref(false)

// 模拟推荐岗位数据
const mockPositions = [
  // { title: '前端工程师', score: 8, confidence: 85 },
  { title: 'Python工程师', score: 7, confidence: 78 },
  { title: 'Java工程师', score: 9, confidence: 92 },
  // { title: '产品经理', score: 6, confidence: 72 },
  // { title: '测试工程师', score: 7, confidence: 75 },
  // { title: '运维工程师', score: 8, confidence: 82 },
  // { title: '数据分析师', score: 7, confidence: 79 },
  // { title: 'AI算法工程师', score: 8, confidence: 86 }
]

const getRandomMockPosition = () => {
  const randomIndex = Math.floor(Math.random() * mockPositions.length)
  return mockPositions[randomIndex]
}

const mockRecommendedPosition = getRandomMockPosition()

    // 用户信息
    const userInfo = reactive({
      username: '',
      avatar: '',
      phone: '',
      email: '',
      birthday: null,
      gender: '',
  province: '',
      city: '',
  country: '',
      introduce: ''
    })
    const editForm = reactive({
      username: '',
      phone: '',
      email: '',
      birthday: '',
      gender: '',
  province: '',
      city: '',
  country: '',
      introduce: ''
    })

// 省市区数据
const provinceCityCountryMap = Object.entries(chinaDivision).map(([provinceName, provinceData]) => {
  const cities = Object.entries(provinceData).map(([cityName, cityData]) => {
    const countries = Object.entries(cityData).map(([countryName, countryData]) => {

      return countryName
    })
    return {
      city: cityName,
      countries: countries
    }
  })
  
  return {
    province: provinceName,
    cities: cities
  }
})
const provinceOptions = computed(() => provinceCityCountryMap.map(item => item.province))
const cityOptions = ref([])
const countryOptions = ref([])

// 密码表单
const passwordForm = reactive({
  newPassword: '',
  confirmPassword: '',
  code: ''
})
// 更换邮箱表单
const changeEmailForm = reactive({
  email: '',
  code: ''
})
    // 通知消息
    const notification = reactive({
      show: false,
      type: 'success',
      message: '',
      icon: 'fas fa-check-circle'
    })
// 验证码倒计时
const codeCountdown = ref(0)
const changeEmailCodeCountdown = ref(0)
let codeTimer = null
let changeEmailCodeTimer = null

// 计算属性：获取时间最近的一个简历
const latestResume = computed(() => {
  if (resumeList.value.length === 0) return null
  // 按时间排序，获取最新的一个
  const sorted = [...resumeList.value].sort((a, b) => {
    const timeA = new Date(a.upload_time || a.created_at || 0)
    const timeB = new Date(b.upload_time || b.created_at || 0)
    return timeB - timeA
  })
  const latest = sorted[0]
  return latest
})

// 监听省市区联动
watch(() => editForm.province, (newProvince) => {
  const found = provinceCityCountryMap.find(item => item.province === newProvince)
  cityOptions.value = found ? found.cities.map(c => c.city) : []
  if (!cityOptions.value.includes(editForm.city)) {
    editForm.city = ''
  }
})
watch(() => editForm.city, (newCity) => {
  const provinceObj = provinceCityCountryMap.find(item => item.province === editForm.province)
  const found = provinceObj?.cities.find(c => c.city === newCity)
  countryOptions.value = found ? found.countries : []
  if (!countryOptions.value.includes(editForm.country)) {
    editForm.country = ''
  }
})

// 导航切换方法
const switchTab = async (tab) => {
  activeTab.value = tab
  await nextTick()
  updateIndicator()
}

// 更新指示器位置
const updateIndicator = () => {
  const tabs = {
    profile: profileTab.value,
    resume: resumeTab.value,
    security: securityTab.value
  }

  const currentTab = tabs[activeTab.value]
  if (currentTab) {
    indicatorPosition.value = currentTab.offsetLeft
    indicatorWidth.value = currentTab.offsetWidth
  }
}

// 返回主页
const goToHome = () => {
  window.location.href = '/'
}

// 工具函数
const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]}
const formatDate = (dateString) => {
  if (!dateString) return '未知时间'
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}
const getResumeName = (resume) => {
  if (!resume) return '简历'
  if (resume.parsed_data?.姓名) {
    return `${resume.parsed_data.姓名}的简历`
  }
  if (resume.resume_path) {
    return resume.resume_path.split('/').pop()
  }
  return '简历文件'
}
const API_BASE_URL = 'http://192.168.1.142:8000' // 请替换为你的实际后端API地址
const getResumeDownloadUrl = (path) => {
  return path && path.startsWith('http') ? path : (path ? API_BASE_URL + path : '#')
}

// 用户信息相关方法
    const getUserInfo = async () => {
      try {
        isLoading.value = true
        loadingText.value = '获取用户信息中...'
    const response = await userApi.getUserInfo()

    if (response.code === 200 && response.data) {
      const userData = response.data
      Object.assign(userInfo, {
        username: userData.username || '',
        avatar: userData.avatar || '/placeholder.svg?height=120&width=120',
        phone: userData.phone || '',
        email: userData.email || '',
        birthday: userData.birthday || null,
        gender: userData.gender || '',
        province: userData.province || '',
        city: userData.city || '',
        country: userData.country || '',
        introduce: userData.introduce || ''
      })

          copyToEditForm()
          showNotification('用户信息获取成功', 'success')
        } else {
      throw new Error(response.message || '获取用户信息失败')
        }
      } catch (error) {
        console.error('获取用户信息失败:', error)
    showNotification(error.message || '获取用户信息失败，请稍后重试', 'error')
      } finally {
        isLoading.value = false
      }
    }
    const copyToEditForm = () => {
  Object.assign(editForm, {
    username: userInfo.username || '',
    phone: userInfo.phone || '',
    email: userInfo.email || '',
    birthday: userInfo.birthday || '',
    gender: userInfo.gender || '',
    province: userInfo.province || '',
    city: userInfo.city || '',
    country: userInfo.country || '',
    introduce: userInfo.introduce || ''
  })
}
    const toggleEditMode = () => {
      if (isEditing.value) {
        cancelEdit()
      } else {
        isEditing.value = true
        copyToEditForm()
      }
    }
    const cancelEdit = () => {
      isEditing.value = false
      copyToEditForm()
    }
    const saveProfile = async () => {
      try {
        isSaving.value = true

    if (!editForm.username.trim()) {
      showNotification('用户名不能为空', 'error')
      return
    }

    const updateData = {}
    for (const key in editForm) {
      if (editForm[key] !== userInfo[key]) {
        updateData[key] = editForm[key]
      }
    }

    if (Object.keys(updateData).length === 0) {
      showNotification('未修改任何信息', 'info')
      isEditing.value = false
      return
    }

    const response = await userApi.updateUserInfo(updateData)
    if (response.code === 200) {
          Object.assign(userInfo, editForm)
          isEditing.value = false
          showNotification('个人信息保存成功', 'success')
        } else {
      throw new Error(response.message || '保存失败')
        }
      } catch (error) {
    showNotification(error.message || '保存失败，请稍后重试', 'error')
      } finally {
        isSaving.value = false
      }
    }

// 头像上传
    const triggerAvatarUpload = () => {
      if (avatarInput.value) {
        avatarInput.value.click()
      }
    }
const handleAvatarChange = async (event) => {
      const file = event.target.files[0]
      if (file) {
    try {
      if (!file.type.startsWith('image/')) {
        showNotification('请选择图片文件', 'error')
        return
      }

      if (file.size > 5 * 1024 * 1024) {
        showNotification('图片大小不能超过5MB', 'error')
        return
      }

      isLoading.value = true
      loadingText.value = '上传头像中...'

      const formData = new FormData()
      formData.append('avatar', file)
      formData.append('file', file)

      const response = await userApi.uploadAvatar(formData)

      if (response.code === 200 && response.data) {
        userInfo.avatar = response.data.avatar || response.data
          showNotification('头像更新成功', 'success')
      } else {
        throw new Error(response.message || '头像上传失败')
      }
    } catch (error) {
      console.error('头像上传失败:', error)
      showNotification(error.message || '头像上传失败，请稍后重试', 'error')
    } finally {
      isLoading.value = false
      event.target.value = ''
    }
  }
}

// 简历竞争力分析相关方法
const calculateCompetencyScore = (resumeData) => {
  if (!resumeData || Object.keys(resumeData).length === 0) {
    return {
      matchScore: 0,
      dataScore: 0,
      professionalScore: 0
    }
  }

  // 匹配度计算 (基于技能、经验、教育背景)
  let matchScore = 0
  let matchFactors = 0
  
  // 技能匹配度
  if (resumeData.技能 && Array.isArray(resumeData.技能) && resumeData.技能.length > 0) {
    matchScore += Math.min(resumeData.技能.length * 10, 30)
    matchFactors++
  }
  
  // 编程语言匹配度
  if (resumeData.编程语言 && Array.isArray(resumeData.编程语言) && resumeData.编程语言.length > 0) {
    matchScore += Math.min(resumeData.编程语言.length * 8, 25)
    matchFactors++
  }
  
  // 工作经验匹配度
  if (resumeData.工作经历 && Array.isArray(resumeData.工作经历) && resumeData.工作经历.length > 0) {
    matchScore += Math.min(resumeData.工作经历.length * 5, 20)
    matchFactors++
  }
  
  // 教育背景匹配度
  if (resumeData.学历 && resumeData.学历.专业) {
    matchScore += 15
    matchFactors++
  }
  
  // 项目经历匹配度
  if (resumeData.项目经历 && Array.isArray(resumeData.项目经历) && resumeData.项目经历.length > 0) {
    matchScore += Math.min(resumeData.项目经历.length * 5, 15)
    matchFactors++
  }
  
  // 计算平均匹配度
  matchScore = matchFactors > 0 ? Math.min(matchScore / matchFactors * 2, 100) : 0

  // 数据化程度计算 (基于量化成果、具体数据)
  let dataScore = 0
  let dataFactors = 0
  
  // 工作成果数据化
  if (resumeData.工作经历 && Array.isArray(resumeData.工作经历)) {
    resumeData.工作经历.forEach(work => {
      if (work.成果 && Array.isArray(work.成果)) {
        const quantifiedResults = work.成果.filter(result => 
          /\d+%|\d+万|\d+元|\d+人|\d+个|\d+次/.test(result)
        )
        dataScore += quantifiedResults.length * 8
        dataFactors++
      }
    })
  }
  
  // 项目成果数据化
  if (resumeData.项目经历 && Array.isArray(resumeData.项目经历)) {
    resumeData.项目经历.forEach(project => {
      if (project.职责与业绩 && Array.isArray(project.职责与业绩)) {
        const quantifiedResults = project.职责与业绩.filter(result => 
          /\d+%|\d+万|\d+元|\d+人|\d+个|\d+次/.test(result)
        )
        dataScore += quantifiedResults.length * 6
        dataFactors++
      }
    })
  }
  
  // 技能熟练度数据化
  if (resumeData.技能 && Array.isArray(resumeData.技能)) {
    const quantifiedSkills = resumeData.技能.filter(skill => 
      /精通|熟练|掌握|了解|熟悉/.test(skill)
    )
    dataScore += quantifiedSkills.length * 5
    dataFactors++
  }
  
  // 计算平均数据化程度
  dataScore = dataFactors > 0 ? Math.min(dataScore / dataFactors * 2, 100) : 0

  // 专业性计算 (基于行业术语、专业描述、证书)
  let professionalScore = 0
  let professionalFactors = 0
  
  // 专业术语使用
  const professionalTerms = [
    '架构', '框架', '算法', '数据库', 'API', '微服务', '容器化', 'DevOps',
    '敏捷开发', '持续集成', '版本控制', '性能优化', '安全', '测试',
    '数据分析', '机器学习', '人工智能', '云计算', '大数据'
  ]
  
  let termCount = 0
  const resumeText = JSON.stringify(resumeData).toLowerCase()
  professionalTerms.forEach(term => {
    if (resumeText.includes(term.toLowerCase())) {
      termCount++
    }
  })
  
  professionalScore += Math.min(termCount * 5, 30)
  professionalFactors++
  
  // 证书专业性
  if (resumeData.证书 && Array.isArray(resumeData.证书) && resumeData.证书.length > 0) {
    professionalScore += Math.min(resumeData.证书.length * 8, 25)
    professionalFactors++
  }
  
  // 工作职责专业性
  if (resumeData.工作经历 && Array.isArray(resumeData.工作经历)) {
    const professionalDuties = resumeData.工作经历.filter(work => 
      work.职责及业绩 && Array.isArray(work.职责及业绩) && work.职责及业绩.length > 0
    )
    professionalScore += Math.min(professionalDuties.length * 10, 30)
    professionalFactors++
  }
  
  // 教育背景专业性
  if (resumeData.学历 && resumeData.学历.专业) {
    const techMajors = ['计算机', '软件', '信息', '数据', '人工智能', '网络', '通信']
    if (techMajors.some(major => resumeData.学历.专业.includes(major))) {
      professionalScore += 15
      professionalFactors++
    }
  }
  
  // 计算平均专业性
  professionalScore = professionalFactors > 0 ? Math.min(professionalScore / professionalFactors * 2, 100) : 0

  return {
    matchScore: Math.round(matchScore),
    dataScore: Math.round(dataScore),
    professionalScore: Math.round(professionalScore)
  }
}

const updateCompetencyMetrics = (resumeData) => {
  // 如果没有简历数据，使用推荐岗位的模拟数据
  if (!resumeData || Object.keys(resumeData).length === 0) {
    const currentPosition = recommendedPosition.value?.title || 'Python工程师'
    updateCompetencyMetricsByPosition(currentPosition)
    return
  }
  
  const scores = calculateCompetencyScore(resumeData)
  
  // 更新匹配度
  competencyMetrics.value[0].score = scores.matchScore
  competencyMetrics.value[0].suggestions = generateMatchSuggestions(resumeData, scores.matchScore)
  
  // 更新数据化
  competencyMetrics.value[1].score = scores.dataScore
  competencyMetrics.value[1].suggestions = generateDataSuggestions(resumeData, scores.dataScore)
  
  // 更新专业性
  competencyMetrics.value[2].score = scores.professionalScore
  competencyMetrics.value[2].suggestions = generateProfessionalSuggestions(resumeData, scores.professionalScore)
  
  // 更新雷达图
  setTimeout(() => {
    console.log('Updating radar chart in updateCompetencyMetrics')
    drawRadarChart()
  }, 100)
}

const generateMatchSuggestions = (resumeData, score) => {
  const suggestions = []
  
  if (score < 30) {
    suggestions.push('建议添加更多相关技能描述')
    suggestions.push('可以增加项目经历来提升匹配度')
  } else if (score < 60) {
    suggestions.push('可以优化技能描述，突出核心能力')
    suggestions.push('建议添加更多相关工作经验')
  } else if (score < 80) {
    suggestions.push('技能匹配度良好，可以进一步细化描述')
            } else {
    suggestions.push('技能匹配度优秀，继续保持')
  }
  
  if (!resumeData.技能 || resumeData.技能.length === 0) {
    suggestions.push('建议添加专业技能列表')
  }
  
  if (!resumeData.项目经历 || resumeData.项目经历.length === 0) {
    suggestions.push('建议添加相关项目经历')
  }
  
  return suggestions
}

const generateDataSuggestions = (resumeData, score) => {
  const suggestions = []
  
  if (score < 30) {
    suggestions.push('建议在成果描述中添加具体数据')
    suggestions.push('可以使用百分比、数量等量化指标')
  } else if (score < 60) {
    suggestions.push('可以增加更多量化成果描述')
    suggestions.push('建议添加项目规模和影响范围数据')
  } else if (score < 80) {
    suggestions.push('数据化程度良好，可以进一步优化')
            } else {
    suggestions.push('数据化程度优秀，继续保持')
  }
  
  if (resumeData.工作经历) {
    const hasQuantifiedResults = resumeData.工作经历.some(work => 
      work.成果 && Array.isArray(work.成果) && work.成果.some(result => /\d+/.test(result))
    )
    if (!hasQuantifiedResults) {
      suggestions.push('建议在工作经历中添加量化成果')
    }
  }
  
  return suggestions
}

const generateProfessionalSuggestions = (resumeData, score) => {
  const suggestions = []
  
  if (score < 30) {
    suggestions.push('建议使用更多行业专业术语')
    suggestions.push('可以添加相关技术证书')
  } else if (score < 60) {
    suggestions.push('可以增加更多专业描述')
    suggestions.push('建议添加技术栈和工具使用经验')
  } else if (score < 80) {
    suggestions.push('专业性良好，可以进一步优化')
  } else {
    suggestions.push('专业性优秀，继续保持')
  }
  
  if (!resumeData.证书 || resumeData.证书.length === 0) {
    suggestions.push('建议添加相关技术证书')
  }
  
  return suggestions
}

// 智能岗位推荐相关方法
const analyzeResumeForJobRecommendation = (resumeData) => {
  if (!resumeData || Object.keys(resumeData).length === 0) {
    return null
  }

  // 岗位映射表
  const jobMapping = {
    // 前端相关
    '前端': ['前端工程师', 'Web前端工程师', '前端开发工程师'],
    'javascript': ['前端工程师', 'Web前端工程师', '前端开发工程师'],
    'vue': ['前端工程师', 'Web前端工程师', '前端开发工程师'],
    'react': ['前端工程师', 'Web前端工程师', '前端开发工程师'],
    'html': ['前端工程师', 'Web前端工程师', '前端开发工程师'],
    'css': ['前端工程师', 'Web前端工程师', '前端开发工程师'],
    
    // Python相关
    'python': ['Python工程师', 'Python开发工程师'],
    'django': ['Python工程师', 'Python开发工程师'],
    'flask': ['Python工程师', 'Python开发工程师'],
    '爬虫': ['Python工程师', 'Python开发工程师'],
    
    // Java相关
    'java': ['Java工程师', 'Java开发工程师'],
    'spring': ['Java工程师', 'Java开发工程师'],
    'maven': ['Java工程师', 'Java开发工程师'],
    
    // 运维相关
    '运维': ['运维', 'DevOps工程师'],
    'docker': ['运维', 'DevOps工程师'],
    'kubernetes': ['运维', 'DevOps工程师'],
    'linux': ['运维', 'DevOps工程师'],
    'nginx': ['运维', 'DevOps工程师'],
    
    // 测试相关
    '测试': ['测试', '测试工程师'],
    'selenium': ['测试', '测试工程师'],
    'jmeter': ['测试', '测试工程师'],
    '自动化测试': ['测试', '测试工程师'],
    
    // 产品相关
    '产品': ['产品', '产品经理'],
    '产品经理': ['产品', '产品经理'],
    '需求分析': ['产品', '产品经理'],
    '原型设计': ['产品', '产品经理'],
    
    // 大数据相关
    '大数据': ['大数据开发工程师', '大数据运维工程师', '大数据产品经理'],
    'hadoop': ['大数据开发工程师', '大数据运维工程师'],
    'spark': ['大数据开发工程师', '大数据运维工程师'],
    'hive': ['大数据开发工程师', '大数据运维工程师'],
    
    // 物联网相关
    '物联网': ['物联网开发工程师', '物联网测试工程师', '物联网产品经理'],
    'iot': ['物联网开发工程师', '物联网测试工程师', '物联网产品经理'],
    '嵌入式': ['嵌入式系统工程师'],
    
    // AI相关
    '人工智能': ['深度学习工程师', 'AI产品经理'],
    '机器学习': ['深度学习工程师', 'NLP算法工程师'],
    '深度学习': ['深度学习工程师'],
    'nlp': ['NLP算法工程师'],
    '自然语言处理': ['NLP算法工程师'],
    
    // 移动端相关
    'android': ['Android开发工程师'],
    'ios': ['iOS开发工程师'],
    '移动端': ['Android开发工程师', 'iOS开发工程师', '移动端测试工程师'],
    
    // 硬件相关
    '硬件': ['智能硬件测试工程师'],
    '智能硬件': ['智能硬件测试工程师'],
    '智能系统': ['智能系统产品经理']
  }

  // 分析简历内容
  const resumeText = JSON.stringify(resumeData).toLowerCase()
  const jobScores = {}
  
  // 计算各岗位的匹配分数
  Object.entries(jobMapping).forEach(([keyword, jobs]) => {
    if (resumeText.includes(keyword.toLowerCase())) {
      jobs.forEach(job => {
        jobScores[job] = (jobScores[job] || 0) + 1
      })
    }
  })
  
  // 分析技能匹配
  if (resumeData.技能 && Array.isArray(resumeData.技能)) {
    resumeData.技能.forEach(skill => {
      const skillLower = skill.toLowerCase()
      Object.entries(jobMapping).forEach(([keyword, jobs]) => {
        if (skillLower.includes(keyword.toLowerCase())) {
          jobs.forEach(job => {
            jobScores[job] = (jobScores[job] || 0) + 2 // 技能匹配权重更高
          })
        }
      })
    })
  }
  
  // 分析编程语言匹配
  if (resumeData.编程语言 && Array.isArray(resumeData.编程语言)) {
    resumeData.编程语言.forEach(lang => {
      const langLower = lang.toLowerCase()
      Object.entries(jobMapping).forEach(([keyword, jobs]) => {
        if (langLower.includes(keyword.toLowerCase())) {
          jobs.forEach(job => {
            jobScores[job] = (jobScores[job] || 0) + 3 // 编程语言匹配权重最高
          })
        }
      })
    })
  }
  
  // 分析工作经验匹配
  if (resumeData.工作经历 && Array.isArray(resumeData.工作经历)) {
    resumeData.工作经历.forEach(work => {
      const workText = JSON.stringify(work).toLowerCase()
      Object.entries(jobMapping).forEach(([keyword, jobs]) => {
        if (workText.includes(keyword.toLowerCase())) {
          jobs.forEach(job => {
            jobScores[job] = (jobScores[job] || 0) + 2
          })
        }
      })
    })
  }
  
  // 分析项目经历匹配
  if (resumeData.项目经历 && Array.isArray(resumeData.项目经历)) {
    resumeData.项目经历.forEach(project => {
      const projectText = JSON.stringify(project).toLowerCase()
      Object.entries(jobMapping).forEach(([keyword, jobs]) => {
        if (projectText.includes(keyword.toLowerCase())) {
          jobs.forEach(job => {
            jobScores[job] = (jobScores[job] || 0) + 2
          })
        }
      })
    })
  }
  
  // 分析教育背景匹配
  if (resumeData.学历 && resumeData.学历.专业) {
    const majorText = resumeData.学历.专业.toLowerCase()
    Object.entries(jobMapping).forEach(([keyword, jobs]) => {
      if (majorText.includes(keyword.toLowerCase())) {
        jobs.forEach(job => {
          jobScores[job] = (jobScores[job] || 0) + 1
        })
      }
    })
  }
  
  // 找出得分最高的岗位
  let bestJob = null
  let maxScore = 0
  
  Object.entries(jobScores).forEach(([job, score]) => {
    if (score > maxScore) {
      maxScore = score
      bestJob = job
    }
  })
  
  // 如果匹配度太低，返回null
  if (maxScore < 2) {
    return null
  }
  
  // 返回推荐岗位信息
  return {
    title: bestJob,
    score: maxScore,
    confidence: Math.min(maxScore / 5 * 100, 100) // 置信度百分比
  }
}

const updateJobRecommendation = (resumeData) => {
  const recommendation = analyzeResumeForJobRecommendation(resumeData)
  if (recommendation) {
    recommendedPosition.value = recommendation
    recommendationDismissed.value = false
  } else {
    // 如果没有分析出推荐岗位，显示模拟推荐
    recommendedPosition.value = getRandomMockPosition()
    recommendationDismissed.value = false
  }
}

const dismissRecommendation = () => {
  // 添加关闭动画
  const recommendationElement = document.querySelector('.job-recommendation')
  if (recommendationElement) {
    recommendationElement.classList.add('fade-out')
    setTimeout(() => {
      recommendationDismissed.value = true
    }, 500) // 等待动画完成
  } else {
    recommendationDismissed.value = true
  }
}

// 显示模拟推荐
const showMockRecommendation = () => {
  // 延迟显示推荐，增加用户体验
  setTimeout(() => {
    recommendedPosition.value = getRandomMockPosition()
    recommendationDismissed.value = false
    // 启动自动隐藏定时器
    resetAutoHideTimer()
    // 更新竞争力分析数据
    updateCompetencyMetricsByPosition(recommendedPosition.value.title)
  }, 2000) // 2秒后显示
}

// 刷新推荐
const refreshRecommendation = () => {
  recommendedPosition.value = getRandomMockPosition()
  showNotification('已为您推荐新的岗位', 'success')
  // 重置自动隐藏定时器
  resetAutoHideTimer()
  // 更新竞争力分析数据
  updateCompetencyMetricsByPosition(recommendedPosition.value.title)
}

// 根据岗位更新竞争力分析数据
const updateCompetencyMetricsByPosition = (positionTitle) => {
  const positionData = competencyDataByPosition[positionTitle] || competencyDataByPosition['Python工程师']
  
  competencyMetrics.value[0].score = positionData['匹配度'].score
  competencyMetrics.value[0].description = positionData['匹配度'].description
  competencyMetrics.value[0].suggestions = positionData['匹配度'].suggestions
  
  competencyMetrics.value[1].score = positionData['数据化'].score
  competencyMetrics.value[1].description = positionData['数据化'].description
  competencyMetrics.value[1].suggestions = positionData['数据化'].suggestions
  
  competencyMetrics.value[2].score = positionData['专业性'].score
  competencyMetrics.value[2].description = positionData['专业性'].description
  competencyMetrics.value[2].suggestions = positionData['专业性'].suggestions
  
  // 更新雷达图
  setTimeout(() => {
    console.log('Updating radar chart for position:', positionTitle)
    drawRadarChart()
  }, 100)
}

// 绘制雷达图
const drawRadarChart = () => {
  console.log('Drawing radar chart...')
  
  // 等待DOM更新
  setTimeout(() => {
    const canvas = document.getElementById('radarCanvas')
    if (!canvas) {
      console.log('Canvas not found, trying again...')
      setTimeout(drawRadarChart, 100)
      return
    }
    
    console.log('Canvas found, dimensions:', canvas.width, 'x', canvas.height)
    const ctx = canvas.getContext('2d')
    
    // 先绘制一个简单的测试
    ctx.fillStyle = '#667eea'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = '#ffffff'
    ctx.font = '16px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('雷达图加载中...', canvas.width/2, canvas.height/2)
    
    // 延迟绘制真正的雷达图
    setTimeout(() => {
      const centerX = canvas.width / 2
      const centerY = canvas.height / 2
      const radius = Math.min(centerX, centerY) - 40
      
      console.log('Drawing with center:', centerX, centerY, 'radius:', radius)
      
      // 清空画布
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // 绘制背景网格
      drawRadarGrid(ctx, centerX, centerY, radius)
      
      // 绘制数据区域
      drawRadarData(ctx, centerX, centerY, radius)
      
      // 绘制标签
      drawRadarLabels(ctx, centerX, centerY, radius)
      
      console.log('Radar chart drawn successfully')
    }, 500)
  }, 50)
}

// 绘制雷达图网格
const drawRadarGrid = (ctx, centerX, centerY, radius) => {
  const levels = 5
  const angles = [0, 120, 240] // 三个维度的角度
  
  ctx.strokeStyle = '#e2e8f0'
  ctx.lineWidth = 1
  
  // 绘制同心圆
  for (let i = 1; i <= levels; i++) {
    const currentRadius = (radius * i) / levels
    ctx.beginPath()
    ctx.arc(centerX, centerY, currentRadius, 0, 2 * Math.PI)
    ctx.stroke()
  }
  
  // 绘制径向线
  angles.forEach(angle => {
    const radian = (angle * Math.PI) / 180
    const x = centerX + radius * Math.cos(radian)
    const y = centerY + radius * Math.sin(radian)
    
    ctx.beginPath()
    ctx.moveTo(centerX, centerY)
    ctx.lineTo(x, y)
    ctx.stroke()
  })
}

// 绘制雷达图数据
const drawRadarData = (ctx, centerX, centerY, radius) => {
  const angles = [0, 120, 240] // 匹配度、数据化、专业性
  const data = competencyMetrics.value.map(metric => metric.score / 100)
  
  // 绘制填充区域
  const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius)
  gradient.addColorStop(0, 'rgba(102, 126, 234, 0.3)')
  gradient.addColorStop(1, 'rgba(102, 126, 234, 0.1)')
  ctx.fillStyle = gradient
  ctx.beginPath()
  
  angles.forEach((angle, index) => {
    const radian = (angle * Math.PI) / 180
    const value = data[index]
    const x = centerX + radius * value * Math.cos(radian)
    const y = centerY + radius * value * Math.sin(radian)
    
    if (index === 0) {
      ctx.moveTo(x, y)
    } else {
      ctx.lineTo(x, y)
    }
  })
  
  ctx.closePath()
  ctx.fill()
  
  // 绘制边框
  ctx.strokeStyle = '#667eea'
  ctx.lineWidth = 3
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.stroke()
  
  // 绘制数据点
  angles.forEach((angle, index) => {
    const radian = (angle * Math.PI) / 180
    const value = data[index]
    const x = centerX + radius * value * Math.cos(radian)
    const y = centerY + radius * value * Math.sin(radian)
    
    // 绘制数据点阴影
    ctx.shadowColor = 'rgba(102, 126, 234, 0.3)'
    ctx.shadowBlur = 8
    ctx.shadowOffsetX = 0
    ctx.shadowOffsetY = 2
    
    ctx.fillStyle = '#667eea'
    ctx.beginPath()
    ctx.arc(x, y, 6, 0, 2 * Math.PI)
    ctx.fill()
    
    // 重置阴影
    ctx.shadowColor = 'transparent'
    ctx.shadowBlur = 0
    ctx.shadowOffsetX = 0
    ctx.shadowOffsetY = 0
    
    // 绘制数据点中心
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.arc(x, y, 2, 0, 2 * Math.PI)
    ctx.fill()
  })
}

// 绘制雷达图标签
const drawRadarLabels = (ctx, centerX, centerY, radius) => {
  const angles = [0, 120, 240]
  const labels = ['匹配度', '数据化', '专业性']
  const labelRadius = radius + 25
  
  ctx.fillStyle = '#374151'
  ctx.font = '14px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  
  angles.forEach((angle, index) => {
    const radian = (angle * Math.PI) / 180
    const x = centerX + labelRadius * Math.cos(radian)
    const y = centerY + labelRadius * Math.sin(radian)
    
    ctx.fillText(labels[index], x, y)
  })
}

// 滚动时隐藏推荐
const handleScroll = () => {
  if (recommendedPosition.value && !recommendationDismissed.value) {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop
    if (scrollTop > 100) {
      dismissRecommendation()
    }
  }
}

// 点击页面其他区域时隐藏推荐
const handleClickOutside = (event) => {
  if (recommendedPosition.value && !recommendationDismissed.value) {
    const recommendationElement = document.querySelector('.job-recommendation')
    if (recommendationElement && !recommendationElement.contains(event.target)) {
      dismissRecommendation()
    }
  }
}

// 自动隐藏推荐定时器
let autoHideTimer = null

// 重置自动隐藏定时器
const resetAutoHideTimer = () => {
  if (autoHideTimer) {
    clearTimeout(autoHideTimer)
  }
  if (recommendedPosition.value && !recommendationDismissed.value) {
    autoHideTimer = setTimeout(() => {
      dismissRecommendation()
    }, 10000) // 10秒后自动隐藏
  }
}

const startRecommendedInterview = () => {
  if (recommendedPosition.value) {
    // 跳转到面试页面并自动选择推荐岗位
    const positionMap = {
      '前端工程师': '前端工程师',
      'Web前端工程师': '前端工程师',
      '前端开发工程师': '前端工程师',
      'Python工程师': 'Python工程师',
      'Python开发工程师': 'Python工程师',
      'Java工程师': 'Java工程师',
      'Java开发工程师': 'Java工程师',
      '运维': '运维',
      'DevOps工程师': '运维',
      '测试': '测试',
      '测试工程师': '测试',
      '产品': '产品',
      '产品经理': '产品',
      '大数据开发工程师': '大数据开发工程师',
      '大数据运维工程师': '大数据运维工程师',
      '大数据产品经理': '大数据产品经理',
      '物联网开发工程师': '物联网开发工程师',
      '物联网测试工程师': '物联网测试工程师',
      '物联网产品经理': '物联网产品经理',
      '深度学习工程师': '深度学习工程师',
      'AI产品经理': 'AI产品经理',
      'NLP算法工程师': 'NLP算法工程师',
      '嵌入式系统工程师': '嵌入式系统工程师',
      '智能硬件测试工程师': '智能硬件测试工程师',
      '智能系统产品经理': '智能系统产品经理',
      'Android开发工程师': 'Android开发工程师',
      'iOS开发工程师': 'iOS开发工程师',
      '移动端测试工程师': '移动端测试工程师'
    }
    
    const positionTitle = positionMap[recommendedPosition.value.title] || recommendedPosition.value.title
    
    // 存储推荐岗位信息到localStorage，供面试页面使用
    localStorage.setItem('recommended_position', JSON.stringify({
      title: positionTitle,
      original: recommendedPosition.value.title,
      confidence: recommendedPosition.value.confidence
    }))
    
    // 直接跳转到面试页面
    window.location.href = '/#/interview'
  }
}

// 简历管理相关方法
const getResumeList = async () => {
  // 优先本地
  const local = localStorage.getItem('local_resume_data');
  if (local) {
    try {
      const localResume = JSON.parse(local);
      resumeList.value = [localResume];
      // 更新竞争力分析
      if (localResume.parsed_data) {
        updateCompetencyMetrics(localResume.parsed_data);
        // 更新岗位推荐
        updateJobRecommendation(localResume.parsed_data);
      }
      return;
    } catch {}
  }
  // 没有本地再查后端
  const token = localStorage.getItem('token');
  const result = await resumeApi.getResumeView(token);
  if (result.code === 200 && Array.isArray(result.data)) {
    resumeList.value = result.data;
    // 更新竞争力分析（使用第一个简历的数据）
    if (result.data.length > 0 && result.data[0].parsed_data) {
      updateCompetencyMetrics(result.data[0].parsed_data);
      // 更新岗位推荐
      updateJobRecommendation(result.data[0].parsed_data);
    }
  }
  
  // 如果没有简历数据，显示模拟推荐和竞争力分析
  if (resumeList.value.length === 0) {
    showMockRecommendation();
    updateCompetencyMetrics({}); // 传入空对象触发模拟数据
  } else {
    // 如果有简历数据但没有推荐岗位，也显示模拟推荐
    if (!recommendedPosition.value) {
      showMockRecommendation();
    }
  }
  
  // 更新雷达图
  setTimeout(() => {
    console.log('Updating radar chart in getResumeList')
    drawRadarChart()
  }, 100)
};
const handleResumeUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    if (file.size > 10 * 1024 * 1024) {
      showNotification('文件大小不能超过10MB', 'error')
      return
    }

    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    if (!allowedTypes.includes(file.type)) {
      showNotification('只支持PDF、DOC、DOCX格式', 'error')
      return
    }

    selectedResumeFile.value = file
  }
}
const handleResumeDrop = (event) => {
  isDragging.value = false
  const file = event.dataTransfer.files[0]
  if (file) {
    handleResumeUpload({ target: { files: [file] } })
  }
}
const removeSelectedFile = () => {
  selectedResumeFile.value = null
  if (resumeFileInput.value) {
    resumeFileInput.value.value = ''
  }
}
const uploadResume = async () => {
  if (!selectedResumeFile.value) {
    showNotification('请选择简历文件', 'error')
    return
  }
  isUploading.value = true
  try {
    const formData = new FormData()
    formData.append('resume', selectedResumeFile.value)
    const token = localStorage.getItem('token')
    const result = await resumeApi.uploadResumeView(formData, token)
    if (result.code === 200) {
      showNotification('简历上传成功', 'success')
      selectedResumeFile.value = null
      if (resumeFileInput.value) resumeFileInput.value.value = ''
      await getResumeList()
    } else {
      showNotification(result.message || '上传失败', 'error')
    }
  } catch (error) {
    showNotification(error.message || '简历上传失败', 'error')
  } finally {
    isUploading.value = false
  }
}

// 新增简历
const createNewResume = () => {
  currentEditingResume.value = null
  editingResumeData.value = getDefaultResumeSchema() // 使用统一模板初始化
  showResumeEditor.value = true
  showNotification('简历编辑器已打开，请填写信息', 'success')
}

// 编辑简历
const editResume = async (resume) => {
  try {
    currentEditingResume.value = resume
    const normalized = typeof resume.parsed_data === 'object' && resume.parsed_data
      ? normalizeResumeData(resume.parsed_data)
      : {};
    editingResumeData.value = deepMerge(getDefaultResumeSchema(), normalized)
    showResumeEditor.value = true
    showNotification('简历编辑器已打开，可以开始编辑', 'success')
  } catch (error) {
    console.error('加载简历失败:', error)
    showNotification('加载简历失败，请重试', 'error')
  }
}

// 从详情页编辑简历
const editResumeFromDetail = () => {
  showResumeDetailModal.value = false
  editResume(selectedResume.value)
}

// 显示简历详情
const showResumeDetail = (resume) => {
  selectedResume.value = resume
  showResumeDetailModal.value = true
}

// 下载简历
const downloadResume = (resume) => {
  const url = getResumeDownloadUrl(resume.resume_path)
  if (url && url !== '#') {
    window.open(url, '_blank')
  } else {
    showNotification('下载链接不可用', 'error')
  }
}

// 删除简历
const deleteResume = async (resume) => {
  try {
    const token = localStorage.getItem('token')
    const result = await resumeApi.deleteResumeView(resume.id, token)
    if (result.code === 200) {
      showNotification('记录已删除')
      await getResumeList()
    } else {
      showNotification(result.message || '删除失败', 'error')
    }
  } catch (error) {
    showNotification(error.message || '删除失败', 'error')
  }
}

// 查看简历详情
const viewResumeDetail = (resume) => {
  selectedResume.value = resume
  showResumeDetailModal.value = true
}

// 保存简历
const saveResume = async () => {
  try {
    isSavingResume.value = true
    const content = generateResumeContent(editingResumeData.value)
    const resumeToSave = {
      resume_id: currentEditingResume.value?.id || Date.now(),
      content,
      parsed_data: editingResumeData.value
    }
    localStorage.setItem('local_resume_data', JSON.stringify(resumeToSave))
    showNotification('简历已保存到本地', 'success')
    showResumeEditor.value = false
    currentEditingResume.value = null
    editingResumeData.value = getDefaultResumeSchema()
    await getResumeList()
  } catch (error) {
    showNotification(error.message || '保存失败，请重试', 'error')
  } finally {
    isSavingResume.value = false
  }
}

// 取消编辑简历
const cancelEditResume = () => {
  closeResumeEditor()
}

// 导出简历
const exportResume = (resume) => {
  try {
    const content = resume.parsed_data ? generateResumeContent(resume.parsed_data) : resume.content || ''
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${getResumeName(resume)}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    showNotification('简历导出成功', 'success')
  } catch (error) {
    showNotification('导出失败，请重试', 'error')
  }
}

// 导入简历
const importResume = (event) => {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const content = e.target.result
        // 这里可以添加简历内容解析逻辑
        showNotification('简历导入成功', 'success')
      } catch (error) {
        showNotification('导入失败，请检查文件格式', 'error')
      }
    }
    reader.readAsText(file)
  }
}

// 简历编辑器相关方法
const closeResumeEditor = () => {
  // 检查是否有未保存的更改
  // 比较当前编辑数据与原始数据（如果存在）或默认模板
  let hasChanges = false;
  if (currentEditingResume.value) {
    hasChanges = JSON.stringify(editingResumeData.value) !== JSON.stringify(currentEditingResume.value.parsed_data);
  } else {
    hasChanges = JSON.stringify(editingResumeData.value) !== JSON.stringify(getDefaultResumeSchema());
  }

  if (hasChanges) {
    showCancelConfirmModal.value = true;
  } else {
    confirmCancelEdit();
  }
}
const closeCancelConfirmModal = () => {
  showCancelConfirmModal.value = false
}
const confirmCancelEdit = () => {
  showResumeEditor.value = false
  showCancelConfirmModal.value = false
  currentEditingResume.value = null
  editingResumeData.value = getDefaultResumeSchema() // 重置为默认模板
}
const saveEditedResume = async () => {
  try {
    isSavingResume.value = true;
    const content = generateResumeContent(editingResumeData.value);
    const resumeToSave = {
      resume_id: currentEditingResume.value?.id || Date.now(),
      content,
      parsed_data: editingResumeData.value
    };
    localStorage.setItem('local_resume_data', JSON.stringify(resumeToSave));
    showNotification('简历已保存到本地', 'success');
    showResumeEditor.value = false;
    currentEditingResume.value = null;
    editingResumeData.value = getDefaultResumeSchema();
    await getResumeList();
  } catch (error) {
    showNotification(error.message || '保存失败，请重试', 'error');
  } finally {
    isSavingResume.value = false;
  }
};

// 密码和邮箱相关方法
const openChangePasswordModal = () => {
  showChangePasswordModal.value = true
  passwordForm.newPassword = ''
  passwordForm.confirmPassword = ''
  passwordForm.code = ''
}
const closeChangePasswordModal = () => {
  showChangePasswordModal.value = false
  passwordForm.newPassword = ''
  passwordForm.confirmPassword = ''
  passwordForm.code = ''
}
const changePassword = async () => {
  try {
    if (!passwordForm.newPassword.trim()) {
      showNotification('请输入新密码', 'error')
      return
    }
    if (passwordForm.newPassword.length < 6) {
      showNotification('新密码长度不能少于6位', 'error')
      return
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showNotification('两次输入的新密码不一致', 'error')
      return
    }
    if (!passwordForm.code || passwordForm.code.length !== 6) {
      showNotification('请输入6位验证码', 'error')
      return
    }

    isChangingPassword.value = true
    const changeData = {
      password: passwordForm.newPassword,
      password_confirm: passwordForm.confirmPassword,
      code: passwordForm.code
    }

    const response = await userApi.changePassword(changeData)
    if (response.code === 200) {
      showNotification('密码修改成功', 'success')
      closeChangePasswordModal()
    } else {
      throw new Error(response.message || '密码修改失败')
    }
  } catch (error) {
    showNotification(error.message || '密码修改失败，请稍后重试', 'error')
  } finally {
    isChangingPassword.value = false
  }
}
const openChangeEmailModal = () => {
  showChangeEmailModal.value = true
  changeEmailForm.email = ''
  changeEmailForm.code = ''
}
const closeChangeEmailModal = () => {
  showChangeEmailModal.value = false
  changeEmailForm.email = ''
  changeEmailForm.code = ''
  if (changeEmailCodeTimer) {
    clearInterval(changeEmailCodeTimer)
    changeEmailCodeTimer = null
    changeEmailCodeCountdown.value = 0
  }
}
const changeEmail = async () => {
  if (!changeEmailForm.email) {
    showNotification('请输入新邮箱', 'error')
    return
  }
  if (!changeEmailForm.code || changeEmailForm.code.length !== 6) {
    showNotification('请输入6位验证码', 'error')
    return
  }

  try {
    isChangingEmail.value = true
    const result = await userApi.alterInformationView({
      email: changeEmailForm.email,
      code: changeEmailForm.code
    })

    if (result.code === 200) {
      showNotification('邮箱更换成功', 'success')
      closeChangeEmailModal()
      await getUserInfo()
    } else {
      showNotification(result.message || '验证码发送失败', 'error')
    }
  } catch (error) {
    showNotification(error.message || '邮箱更换失败', 'error')
  } finally {
    isChangingEmail.value = false
  }
}
const sendPasswordCode = async () => {
  if (codeCountdown.value > 0) return
  try {
    await userApi.sendCode({ email: userInfo.email })
    showNotification('验证码已发送到您的邮箱', 'success')
    startCodeCountdown()
  } catch (error) {
    showNotification(error.message || '验证码发送失败', 'error')
  }
}
const sendChangeEmailCode = async () => {
  if (changeEmailCodeCountdown.value > 0) return
  try {
    const result = await userApi.sendCode({ email: changeEmailForm.email })
    if (result.code === 200) {
      showNotification('验证码已发送到新邮箱', 'success')
      startChangeEmailCodeCountdown()
    } else {
      showNotification(result.message || '验证码发送失败', 'error')
    }
  } catch (error) {
    showNotification(error.message || '验证码发送失败', 'error')
  }
}
const startCodeCountdown = () => {
  codeCountdown.value = 60
  if (codeTimer) clearInterval(codeTimer)
  codeTimer = setInterval(() => {
    codeCountdown.value--
    if (codeCountdown.value <= 0) clearInterval(codeTimer)
  }, 1000)
}
const startChangeEmailCodeCountdown = () => {
  changeEmailCodeCountdown.value = 60
  if (changeEmailCodeTimer) clearInterval(changeEmailCodeTimer)
  changeEmailCodeTimer = setInterval(() => {
    changeEmailCodeCountdown.value--
    if (changeEmailCodeCountdown.value <= 0) clearInterval(changeEmailCodeTimer)
  }, 1000)
}

// 通知相关方法
    const showNotification = (message, type = 'success') => {
      notification.message = message
      notification.type = type
      notification.icon = type === 'success' ? 'fas fa-check-circle' : 
                         type === 'error' ? 'fas fa-exclamation-circle' : 
                         'fas fa-info-circle'
      notification.show = true
      setTimeout(() => {
        notification.show = false
      }, 3000)
    }
    const hideNotification = () => {
      notification.show = false
    }

// 刷新所有数据
const refreshAllData = async () => {
  await Promise.all([
    getUserInfo(),
    getResumeList()
  ])
}

    // 生命周期
onMounted(async () => {
  await refreshAllData()
  await nextTick()
  updateIndicator()
  
  // 如果没有简历数据，显示模拟推荐和竞争力分析
  if (resumeList.value.length === 0) {
    showMockRecommendation();
    updateCompetencyMetrics({}); // 传入空对象触发模拟数据
  } else {
    // 如果有简历数据但没有推荐岗位，也显示模拟推荐
    if (!recommendedPosition.value) {
      showMockRecommendation();
    }
  }
  
  // 初始化雷达图
  setTimeout(() => {
    console.log('Initializing radar chart...')
    drawRadarChart()
  }, 2000)
  
  // 监听窗口大小变化，更新指示器位置
  window.addEventListener('resize', updateIndicator)
  // 监听滚动事件，自动隐藏推荐
  window.addEventListener('scroll', handleScroll)
  // 监听点击事件，点击外部区域时隐藏推荐
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  if (codeTimer) clearInterval(codeTimer)
  if (changeEmailCodeTimer) clearInterval(changeEmailCodeTimer)
  if (autoHideTimer) clearTimeout(autoHideTimer)
  window.removeEventListener('resize', updateIndicator)
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('click', handleClickOutside)
})

const showDocxInput = ref(false)
const docxUrl = ref('')
const quillHtml = ref('')

async function importDocx() {
  if (!docxUrl.value) return
  try {
    const response = await fetch(docxUrl.value)
    const arrayBuffer = await response.arrayBuffer()
    const { value: html } = await mammoth.convertToHtml({ arrayBuffer })
    quillHtml.value = html
  } catch (e) {
    showNotification('导入失败，请检查地址或文件格式', 'error')
  }
}
function applyQuillToIntro() {
  editForm.introduce = quillHtml.value
  showNotification('已应用到个人简介，可保存后生效', 'success')
}

// 编辑按钮事件直接调用editResume
const openDocxEditor = (resume) => {
  editResume(resume)
}

// 新增格式化函数
function generateResumeContent(data) {
  let str = `${data.姓名 || ''}\n年龄：${data.年龄 || ''}\t经验：${data.经验 || ''}\t手机：${data.手机 || ''}\t邮箱：${data.邮箱 || ''}\n性别：${data.性别 || ''}\n意向岗位：${data.意向岗位 || ''} 薪资要求：${data.薪资要求 || ''}\t期望行业：${data.期望行业 || ''}\n`;
  if (data.专业能力 && Array.isArray(data.专业能力)) str += `专业能力：${data.专业能力.join('，')}\n`;
  if (data.核心优势 && Array.isArray(data.核心优势)) str += `核心优势：${data.核心优势.join('，')}\n`;
  if (data.综合素质 && Array.isArray(data.综合素质)) str += `综合素质：${data.综合素质.join('，')}\n`;
  if (data.教育经历 && Array.isArray(data.教育经历)) {
    data.教育经历.forEach(edu => {
      str += `${edu.时间 || ''}\n学分绩点：${edu.学分绩点 || ''}\n${edu.学校 || ''}\t${edu.学历 || ''}\t${edu.专业 || ''}\n核心课程：${(edu.核心课程 || []).join(',')}\n`;
    });
  }
  if (data.工作经历 && Array.isArray(data.工作经历)) {
    data.工作经历.forEach(exp => {
      str += `${exp.时间 || ''}\n${exp.公司 || ''}\t${exp.职位 || ''}\n`;
      if (exp.职责及业绩) str += `工作职责及业绩：\n${(exp.职责及业绩 || []).join('\n')}\n`;
      if (exp.业绩) str += `业绩：\n${(exp.业绩 || []).join('\n')}\n`;
    });
  }
  if (data.项目经历 && Array.isArray(data.项目经历)) {
    data.项目经历.forEach(proj => {
      str += `${proj.时间 || ''}\t${proj.项目 || proj.项目名称 || ''}\t${proj.角色 || ''}\n`;
      if (proj.项目描述) str += `项目描述：${proj.项目描述}\n`;
      if (proj.个人职责) str += `个人职责：${proj.个人职责}\n`;
      if (proj.业绩) str += `项目业绩：${(proj.业绩 || []).join(',')}\n`;
    });
  }
  if (data.证书 && Array.isArray(data.证书)) str += `证书：${data.证书.map(c => typeof c === 'string' ? c : c.证书名称).join('，')}\n`;
  if (data.技能 && Array.isArray(data.技能)) str += `技能：${data.技能.join('，')}\n`;
  return str;
}
</script>

<style scoped>
/* 引入FontAwesome图标库 */
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css');

/* 全局样式 */
* {
  box-sizing: border-box;
}
.profile-container {
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #ffffff; /* 改为白色背景 */
}

/* 背景装饰 */
.background-decoration {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.gradient-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg,
    rgba(102, 126, 234, 0.08) 0%,
    rgba(118, 75, 162, 0.08) 50%,
    rgba(255, 154, 158, 0.08) 100%);
}
.floating-shapes {
  position: relative;
  width: 100%;
  height: 100%;
}
.shape {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  animation: float 12s ease-in-out infinite;
  backdrop-filter: blur(10px);
}
.shape-1 {
  width: 80px;
  height: 80px;
  top: 10%;
  left: 10%;
  animation-delay: 0s;
}
.shape-2 {
  width: 120px;
  height: 120px;
  top: 20%;
  right: 10%;
  animation-delay: 2s;
}
.shape-3 {
  width: 60px;
  height: 60px;
  bottom: 20%;
  left: 20%;
  animation-delay: 4s;
}
.shape-4 {
  width: 100px;
  height: 100px;
  bottom: 10%;
  right: 20%;
  animation-delay: 1s;
}
.shape-5 {
  width: 90px;
  height: 90px;
  top: 50%;
  left: 5%;
  animation-delay: 3s;
}
.shape-6 {
  width: 70px;
  height: 70px;
  top: 60%;
  right: 5%;
  animation-delay: 5s;
}
@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.6;
  }
  33% {
    transform: translateY(-20px) rotate(120deg);
    opacity: 0.8;
  }
  66% {
    transform: translateY(10px) rotate(240deg);
    opacity: 0.4;
  }
}

/* 顶部导航栏 */
.top-navigation {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(226, 232, 240, 0.8);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}
.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
  gap: 32px;
}
.nav-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}
.brand-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
}
.brand-title {
  font-size: 24px;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.nav-tabs {
  display: flex;
  align-items: center;
  flex: 1;
  justify-content: center;
  background: rgba(248, 250, 252, 0.8);
  border-radius: 16px;
  padding: 10px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(226, 232, 240, 0.5);
  height: 56px;
  min-height: 0;
}
.tabs-wrapper {
  position: relative;
  display: flex;
  gap: 0;
  width: 100%;
  height: 48px;
}
.tab-indicator {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 1;
}
.nav-tab {
  flex: 1;
  position: relative;
  z-index: 2;
  padding: 14px 24px;
  border: none;
  background: transparent;
  color: #64748b;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 17px;
  min-height: 48px;
  height: 48px;
}
.nav-tab:hover:not(.active) {
  color: #667eea;
  background: rgba(102, 126, 234, 0.05);
}
.nav-tab.active {
  color: white;
}
.tab-icon {
  width: 36px;
  height: 36px;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: rgba(102, 126, 234, 0.1);
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  flex-shrink: 0;
}
.nav-tab.active .tab-icon {
  background: rgba(255, 255, 255, 0.2);
}
.tab-icon i {
  font-size: 18px;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.nav-tab:hover:not(.active) .tab-icon {
  background: rgba(102, 126, 234, 0.15);
  transform: scale(1.05);
}
.nav-tab.active .tab-icon i {
  color: white;
}
.tab-content {
  text-align: left;
  flex: 1;
}
.tab-content h3 {
  margin: 0 0 4px 0;
  font-size: 14px;
  font-weight: 700;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.tab-content p {
  margin: 0;
  font-size: 11px;
  opacity: 0.7;
  font-weight: 500;
  letter-spacing: 0.5px;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.nav-tab.active .tab-content h3,
.nav-tab.active .tab-content p {
  color: white;
}
.nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}
.action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border: 2px solid #e2e8f0;
  background: white;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  color: #475569;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
}
.action-btn:hover:not(:disabled) {
  border-color: #667eea;
  color: #667eea;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.2);
}
.action-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
}
.home-btn {
  width: 90px;
  height: 47px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border-color: transparent;
}
.home-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, #5a67d8, #6b46c1);
  border-color: transparent;
  color: white;
}
.btn-text {
  font-size: 14px;
}

/* 主要内容区域 */
.main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 24px;
  position: relative;
  z-index: 1;
}
.tab-content-area {
  min-height: 400px;
}
.tab-pane {
  animation: fadeInUp 0.5s ease;
}

/* 过渡动画 */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.4s ease;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
.notification-enter-active,
.notification-leave-active {
  transition: all 0.3s ease;
}
.notification-enter-from {
  opacity: 0;
  transform: translateX(100%);
}
.notification-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 用户头部信息卡片 */
.user-header-card {
  position: relative;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 24px;
  margin-bottom: 32px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1), 0 8px 16px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(20px);
}
.header-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 120px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  opacity: 1;
}
.header-pattern {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image:
    radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 40% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
}
.header-content {
  position: relative;
  padding: 40px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
}
.avatar-section {
  display: flex;
  align-items: flex-end;
  gap: 24px;
}
.avatar-container {
  position: relative;
  cursor: pointer;
  transition: transform 0.3s ease;
}
.avatar-container:hover {
  transform: scale(1.05);
}
.avatar-image {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 4px solid white;
  object-fit: cover;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}
.avatar-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  opacity: 0;
  transition: opacity 0.3s ease;
  font-size: 14px;
}
.avatar-container:hover .avatar-overlay {
  opacity: 1;
}
.avatar-overlay i {
  font-size: 24px;
  margin-bottom: 4px;
}
.user-basic-info {
  color: white;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}
.username {
  font-size: 2rem;
  font-weight: 700;
  margin: 0 0 8px 0;
  color: white;
  background: linear-gradient(45deg, #fff, #f0f0f0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.user-intro {
  font-size: 1rem;
  opacity: 0.9;
  margin: 0 0 16px 0;
  max-width: 400px;
  line-height: 1.5;
  color: white;
}
.user-stats {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}
.stat-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  opacity: 0.9;
  color: black;
  background: rgba(255, 255, 255, 0.1);
  padding: 8px 12px;
  border-radius: 20px;
  backdrop-filter: blur(10px);
}
.stat-item i {
  font-size: 16px;
}
.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 24px;
  justify-content: flex-end;
}
.edit-profile-btn {
  margin-top: 12px;
  background: rgba(255, 255, 255, 0.9);
  color: #667eea;
  border: 2px solid rgba(255, 255, 255, 0.3);
  padding: 12px 24px;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  backdrop-filter: blur(10px);
}
.edit-profile-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}
.edit-profile-btn.active {
  background: #ef4444;
  color: white;
  border-color: #ef4444;
}

/* 信息卡片 */
.info-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08), 0 8px 16px rgba(0, 0, 0, 0.04);
  overflow: hidden;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(20px);
  margin-bottom: 24px;
}
.info-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.12), 0 12px 24px rgba(0, 0, 0, 0.08);
}
.info-card.editing {
  border: 2px solid #667eea;
  box-shadow: 0 20px 40px rgba(102, 126, 234, 0.2), 0 8px 16px rgba(102, 126, 234, 0.1);
}
.card-header {
  padding: 24px 24px 0;
  border-bottom: 1px solid rgba(241, 245, 249, 0.8);
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.card-header h3 {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.25rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
}
.card-header i {
  color: #667eea;
  font-size: 20px;
}
.edit-badge {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  font-size: 12px;
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: 500;
  margin-left: 12px;
}
.resume-count {
  background: #667eea;
  color: white;
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 12px;
  font-weight: 500;
  margin-left: 8px;
}
.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
.card-content {
  padding: 0 24px 24px;
}

/* 流程提示卡片 */
.process-guide-card {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.05));
  border: 1px solid rgba(102, 126, 234, 0.1);
}
.process-steps {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}
.process-step {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
  min-width: 200px;
}
.step-number {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 18px;
  flex-shrink: 0;
}
.step-content h4 {
  margin: 0 0 4px 0;
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}
.step-content p {
  margin: 0;
  font-size: 14px;
  color: #64748b;
  line-height: 1.4;
}
.process-arrow {
  color: #667eea;
  font-size: 20px;
  flex-shrink: 0;
}

/* 表单样式 */
.profile-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.form-group.full-width {
  grid-column: 1 / -1;
}
.form-group label {
  font-weight: 600;
  color: #374151;
  font-size: 14px;
}
.input-wrapper {
  position: relative;
}
.email-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}
.email-wrapper .form-input {
  flex: 1;
}
.code-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
}
.code-wrapper .form-input {
  flex: 1;
  padding-left: 44px;
}
.form-input,
.form-textarea {
  width: 100%;
  padding: 12px 16px 12px 44px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-size: 14px;
  transition: all 0.3s ease;
  background: white;
  color: #374151;
}
.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  transform: translateY(-1px);
}
.form-input:read-only,
.form-textarea:read-only {
  background: #f8fafc;
  color: #6b7280;
  cursor: default;
}
.form-input:disabled,
.form-textarea:disabled {
  background: #f3f4f6;
  color: #9ca3af;
  cursor: not-allowed;
}
.form-input.editing,
.form-textarea.editing,
select.form-input.editing {
  background: #fff !important;
  color: #374151 !important;
  cursor: text !important;
  border-color: #667eea !important;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.form-textarea {
  resize: vertical;
  min-height: 100px;
}
.input-icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  font-size: 16px;
  pointer-events: none;
}

/* 按钮样式 */
.btn {
  padding: 12px 24px;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  border: none;
  font-size: 14px;
  text-decoration: none;
  justify-content: center;
}
.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
}
.btn-primary {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}
.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}
.btn-secondary {
  background: #f1f5f9;
  color: #374151;
  border: 1px solid #e2e8f0;
}
.btn-secondary:hover:not(:disabled) {
  background: #e2e8f0;
  transform: translateY(-1px);
}
.btn-outline {
  background: transparent;
  border: 2px solid #e5e7eb;
  color: #374151;
}
.btn-outline:hover:not(:disabled) {
  border-color: #667eea;
  color: #667eea;
  background: rgba(102, 126, 234, 0.05);
}
.btn-danger {
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: white;
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
}
.btn-danger:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(239, 68, 68, 0.4);
}
.btn-sm {
  padding: 8px 16px;
  font-size: 12px;
  margin-top: 3px;
}
.form-actions {
  display: flex;
  gap: 16px;
  justify-content: flex-end;
  padding-top: 24px;
  border-top: 1px solid rgba(241, 245, 249, 0.8);
}

/* 简历管理样式 */
.resume-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.upload-card {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.05));
}
.upload-area {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.upload-zone {
  border: 2px dashed #cbd5e0;
  border-radius: 16px;
  padding: 48px 24px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: rgba(248, 250, 252, 0.8);
  backdrop-filter: blur(10px);
}
.upload-zone:hover,
.upload-zone.dragging {
  border-color: #667eea;
  background: rgba(102, 126, 234, 0.05);
  transform: translateY(-2px);
}
.upload-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.upload-icon {
  font-size: 48px;
  color: #667eea;
  margin-bottom: 8px;
}
.upload-content h4 {
  font-size: 18px;
  font-weight: 600;
  color: #2d3748;
  margin: 0;
}
.upload-content p {
  font-size: 14px;
  color: #718096;
  margin: 0;
}
.selected-file {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background: rgba(102, 126, 234, 0.05);
  border-radius: 12px;
  border: 1px solid rgba(102, 126, 234, 0.2);
}
.file-info {
  display: flex;
  align-items: center;
  gap: 12px;
}
.file-info i {
  color: #667eea;
  font-size: 20px;
}
.file-details {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.file-name {
  font-weight: 600;
  color: #2d3748;
  font-size: 14px;
}
.file-size {
  font-size: 12px;
  color: #718096;
}
.remove-btn {
  background: none;
  border: none;
  color: #e53e3e;
  cursor: pointer;
  padding: 8px;
  border-radius: 6px;
  transition: all 0.2s ease;
}
.remove-btn:hover {
  background: rgba(229, 62, 62, 0.1);
}
.upload-btn {
  align-self: flex-start;
}

/* 简历列表 */
.resume-list-card {
  flex: 1;
}
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  color: #64748b;
}
.loading-spinner-large {
  width: 40px;
  height: 40px;
  border: 4px solid #f1f5f9;
  border-top: 4px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 16px;
}
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  color: #64748b;
}
.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
  opacity: 0.6;
}
.empty-state h4 {
  font-size: 18px;
  font-weight: 600;
  color: #475569;
  margin: 0 0 8px 0;
}
.empty-state p {
  color: #64748b;
  font-size: 14px;
  margin: 0 0 20px 0;
}
.resume-list {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin-top: 16px;
}
.resume-item-card {
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 8px rgba(102,126,234,0.08);
  padding: 20px 24px;
  width: 100%;
  max-width: 800px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: box-shadow 0.2s, transform 0.2s; /* Added transform for hover */
}
.resume-item-card:hover {
  box-shadow: 0 8px 24px rgba(102,126,234,0.18);
  transform: translateY(-3px); /* Subtle lift effect */
}
.latest-resume {
  border: 2px solid #667eea;
  position: relative;
}
.latest-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 12px;
  font-weight: 600;
}
.resume-item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  font-size: 16px;
  color: #333;
}
.resume-uploadtime {
  font-size: 13px;
  color: #888;
}
.resume-raw-content {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border-radius: 16px;
  padding: 24px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 10px 30px rgba(240, 147, 251, 0.15);
  position: relative;
  overflow: hidden;
}

.resume-raw-content::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);
  pointer-events: none;
}

.resume-raw-content h4 {
  margin: 0 0 20px 0;
  color: #ffffff;
  font-size: 18px;
  font-weight: 700;
  text-shadow: 0 2px 4px rgba(0,0,0,0.1);
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 10px;
}

.resume-raw-content h4::before {
  content: '📝';
  font-size: 20px;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));
}

.resume-raw-content pre {
  margin: 0;
  white-space: pre-wrap;
  word-wrap: break-word;
  font-size: 14px;
  line-height: 1.7;
  color: #2d3748;
  max-height: 300px;
  overflow-y: auto;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 1;
}

.resume-raw-content pre::-webkit-scrollbar {
  width: 8px;
}

.resume-raw-content pre::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 4px;
}

.resume-raw-content pre::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, #f093fb, #f5576c);
  border-radius: 4px;
}

.resume-raw-content pre::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(135deg, #e685f0, #e54b5f);
}
/* .resume-actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
} */
.download-btn {
  background: #48bb78;
  color: #fff;
  padding: 8px 16px;
  border-radius: 8px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.2s ease;
}
.download-btn:hover {
  background: #38a169;
}
.detail-btn {
  background: #3182ce;
  color: #fff;
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.detail-btn:hover {
  background: #2c5aa0;
}
.edit-btn {
  background: #667eea;
  color: #fff;
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.edit-btn:hover {
  background: #5a67d8;
}

/* 简历数据渲染样式 */
.resume-data-renderer {
  font-size: 14px;
  line-height: 1.6;
}
.data-section {
  margin-bottom: 20px;
  padding: 16px;
  background: #f8fafc;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05); /* Subtle shadow */
}
.section-title {
  margin: 0 0 12px 0;
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
  border-bottom: 2px solid #667eea;
  padding-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.section-title::before {
  content: ''; /* Placeholder for potential icon */
}
.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
}
.info-item {
  display: flex;
  gap: 8px;
  align-items: baseline; /* Align text baselines */
}
.info-item.full-width {
  grid-column: 1 / -1;
}
.label {
  font-weight: 600;
  color: #374151;
  min-width: 80px;
  flex-shrink: 0;
}
.value {
  color: #6b7280;
  word-break: break-all; /* Allow long words to break */
}
.list-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.list-item {
  padding: 8px 12px;
  background: white;
  border-radius: 8px;
  border-left: 3px solid #667eea;
  box-shadow: 0 1px 3px rgba(0,0,0,0.03);
}
.text-content {
  padding: 12px;
  background: white;
  border-radius: 8px;
  color: #374151;
}
.skill-tags, .certificate-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  flex: 1; /* Allow tags to take available space */
}
.skill-tag, .certificate-tag {
  background: #667eea;
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}
.certificate-tag {
  background: #10b981;
}
.experience-item {
  margin-bottom: 16px;
  padding: 16px;
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 6px rgba(0,0,0,0.04);
}
.exp-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  flex-wrap: wrap;
  gap: 8px;
}
.company {
  font-weight: 600;
  color: #1e293b;
  font-size: 16px;
}
.position {
  color: #667eea;
  font-weight: 500;
}
.time {
  color: #6b7280;
  font-size: 14px;
}
.exp-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 12px;
}
.duty-item {
  padding: 8px 12px;
  background: #f8fafc;
  border-radius: 8px;
  border-left: 3px solid #667eea;
  color: #374151;
}
.education-item {
  padding: 16px;
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 6px rgba(0,0,0,0.04);
}
.edu-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  flex-wrap: wrap;
  gap: 8px;
}
.school {
  font-weight: 600;
  color: #1e293b;
  font-size: 16px;
}
.degree {
  color: #667eea;
  font-weight: 500;
}
.major {
  color: #6b7280;
}
.courses {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin-top: 12px;
}
.course-tag {
  background: #e5e7eb;
  color: #374151;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
}

/* 安全设置 */
.security-items {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.security-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px;
  background: rgba(248, 250, 252, 0.8);
  border-radius: 16px;
  transition: all 0.3s ease;
  border: 1px solid rgba(241, 245, 249, 0.8);
  backdrop-filter: blur(10px);
}
.security-item:hover {
  background: rgba(241, 245, 249, 0.9);
  transform: translateX(4px);
  border-color: #667eea;
}
.security-info {
  display: flex;
  align-items: center;
  gap: 20px;
}
.security-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
}
.security-details h4 {
  margin: 0 0 4px 0;
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}
.security-details p {
  margin: 0;
  font-size: 14px;
  color: #64748b;
}

/* 简历编辑器 */
.resume-editor-overlay {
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
  padding: 20px;
  backdrop-filter: blur(4px);
}
.resume-editor-container {
  background: white;
  border-radius: 20px;
  width: 90%;
  max-width: 1000px;
  height: 80vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}
.editor-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid #e2e8f0;
  background: #f8fafc;
}
.editor-header h3 {
  margin: 0;
  color: #1e293b;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 12px;
}
.editor-actions {
  display: flex;
  gap: 12px;
}
.editor-content {
  flex: 1;
  overflow-y: auto;
}
.resume-editor {
  padding: 20px;
}
.editor-form {
  max-width: 800px;
  margin: 0 auto;
}
.form-section {
  margin-bottom: 32px;
  padding: 24px;
  background: #f8fafc;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
}
.form-section .section-title {
  margin: 0 0 20px 0;
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
  border-bottom: 2px solid #667eea;
  padding-bottom: 8px;
}
.array-editor {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.array-item {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}
.array-item .form-input,
.array-item .form-textarea {
  flex: 1;
  padding-left: 16px;
}
.array-item .remove-btn {
  background: #ef4444;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  transition: all 0.2s ease;
  flex-shrink: 0;
}
.array-item .remove-btn:hover {
  background: #dc2626;
}
.add-btn {
  background: #667eea;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;
  align-self: flex-start;
}
.add-btn:hover {
  background: #5a67d8;
}
.experience-editor {
  padding: 20px;
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  margin-bottom: 16px;
}
.exp-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}
.exp-header h4 {
  margin: 0;
  color: #1e293b;
  font-size: 16px;
  font-weight: 600;
}

/* 取消确认弹窗 */
.cancel-confirm-modal {
  max-width: 450px;
  text-align: center;
}
.cancel-confirm-modal .modal-header {
  flex-direction: column;
  gap: 16px;
  padding: 32px 32px 24px;
}
.warning-icon {
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  color: white;
  font-size: 28px;
  margin: 0 auto;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.cancel-confirm-modal h3 {
  margin: 0;
  color: #1e293b;
  font-size: 20px;
  font-weight: 600;
}
.confirm-message {
  font-size: 16px;
  color: #64748b;
  line-height: 1.5;
  margin: 0 0 24px 0;
}
.confirm-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
}

/* 加载遮罩 */
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
}
.loading-spinner {
  background: white;
  padding: 40px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
}
.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f1f5f9;
  border-top: 4px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 16px;
}
.loading-spinner-small {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 1s ease-in-out infinite;
}
.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(102, 126, 234, 0.3);
  border-radius: 50%;
  border-top-color: #667eea;
  animation: spin 1s ease-in-out infinite;
}
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
.loading-spinner p {
  margin: 0;
  color: #374151;
  font-weight: 600;
}

/* 通知消息 */
.notification {
  position: fixed;
  top: 100px;
  right: 24px;
  background: white;
  border-radius: 12px;
  padding: 16px 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 1001;
  border: 1px solid #f1f5f9;
  max-width: 400px;
  backdrop-filter: blur(20px);
}
.notification.success {
  border-left: 4px solid #10b981;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(255, 255, 255, 0.95));
}
.notification.error {
  border-left: 4px solid #ef4444;
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.05), rgba(255, 255, 255, 0.95));
}
.notification.info {
  border-left: 4px solid #3b82f6;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(255, 255, 255, 0.95));
}
.notification i {
  font-size: 20px;
}
.notification.success i {
  color: #10b981;
}
.notification.error i {
  color: #ef4444;
}
.notification.info i {
  color: #3b82f6;
}
.notification span {
  color: #374151;
  font-weight: 500;
}
.notification-close {
  margin-left: auto;
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 16px;
  color: #9ca3af;
  transition: all 0.2s ease;
  padding: 4px;
  border-radius: 4px;
}
.notification-close:hover {
  color: #374151;
  background: #f3f4f6;
}

/* 模态框样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1002;
  backdrop-filter: blur(4px);
}
.modal-content {
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 32px;
  border-bottom: 1px solid #f1f5f9;
}
.modal-header h3 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #1e293b;
}
.modal-close {
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 20px;
  color: #9ca3af;
  transition: all 0.2s ease;
  padding: 8px;
  border-radius: 8px;
}
.modal-close:hover {
  color: #374151;
  background: #f3f4f6;
}
.modal-body {
  padding: 32px;
}
.password-form,
.email-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* 简历详情弹窗 */
.resume-detail-modal {
  max-width: 800px;
  width: 95%;
}
.resume-detail-upload {
  color: #888;
  font-size: 14px;
  margin-bottom: 20px;
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
}
.resume-detail-section {
  margin-bottom: 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.15);
  position: relative;
  overflow: hidden;
}

.resume-detail-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);
  pointer-events: none;
}

.resume-detail-section h4 {
  margin: 0 0 20px 0;
  color: #ffffff;
  font-size: 20px;
  font-weight: 700;
  text-shadow: 0 2px 4px rgba(0,0,0,0.1);
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 12px;
}

.resume-detail-section h4::before {
  content: '📄';
  font-size: 24px;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));
}

.resume-detail-content {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 24px;
  font-size: 14px;
  line-height: 1.7;
  max-height: 500px;
  overflow-y: auto;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 1;
}

.resume-detail-content::-webkit-scrollbar {
  width: 8px;
}

.resume-detail-content::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 4px;
}

.resume-detail-content::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 4px;
}

.resume-detail-content::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(135deg, #5a6fd8, #6a4190);
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  .header-content {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 24px;
  }
  .avatar-section {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  .resume-list {
    grid-template-columns: 1fr;
  }
  .nav-tab {
    flex-direction: column;
    gap: 8px;
    min-height: 80px;
  }
  .tab-content {
    text-align: center;
  }
  .process-steps {
    flex-direction: column;
    align-items: stretch;
  }
  .process-arrow {
    transform: rotate(90deg);
    align-self: center;
  }
}
@media (max-width: 900px) {
  .nav-tabs {
    height: 44px;
    padding: 4px;
  }
  .tabs-wrapper {
    height: 36px;
  }
  .nav-tab {
    padding: 8px 10px;
    font-size: 14px;
    min-height: 36px;
    height: 36px;
    gap: 8px;
  }
  .tab-icon {
    width: 22px;
    height: 22px;
    font-size: 13px;
    border-radius: 7px;
  }
  .edit-profile-btn {
    margin-top: 8px;
  }
  .home-btn, .refresh-btn {
    width: 110px;
  }
  .process-step {
    min-width: auto;
  }
  .resume-list {
    justify-content: center;
  }
  .resume-item-card {
    width: 100%;
    max-width: 400px;
  }
}
@media (max-width: 600px) {
  .nav-tabs {
    height: 36px;
    padding: 2px;
  }
  .tabs-wrapper {
    height: 28px;
  }
  .nav-tab {
    padding: 4px 6px;
    font-size: 12px;
    min-height: 28px;
    height: 28px;
    gap: 6px;
  }
  .tab-icon {
    width: 16px;
    height: 16px;
    font-size: 10px;
    border-radius: 5px;
  }
  .process-steps {
    gap: 12px;
  }
  .step-number {
    width: 32px;
    height: 32px;
    font-size: 14px;
  }
  .step-content h4 {
    font-size: 14px;
  }
  .step-content p {
    font-size: 12px;
  }
}
@media (max-width: 480px) {
  .card-content,
  .card-header {
    padding-left: 16px;
    padding-right: 16px;
  }
  .notification {
    left: 16px;
    right: 16px;
    top: 90px;
  }
  .modal-content {
    width: 95%;
    margin: 20px;
  }
  .modal-header,
  .modal-body {
    padding: 20px;
  }
  .nav-container {
    padding: 12px;
  }
  .brand-icon {
    width: 40px;
    height: 40px;
    font-size: 20px;
  }
  .brand-title {
    font-size: 18px;
  }
  .action-btn {
    padding: 8px 12px;
    font-size: 12px;
  }
  .resume-editor-container {
    width: 95%;
    height: 90vh;
  }
  .process-steps {
    flex-direction: column;
    text-align: center;
  }
  .process-arrow {
    transform: rotate(90deg);
    margin: 8px 0;
  }
  .upload-zone {
    padding: 32px 16px;
  }
  .upload-icon {
    font-size: 36px;
  }
  .upload-content h4 {
    font-size: 16px;
  }
  .upload-content p {
    font-size: 13px;
  }
  .resume-item-card {
    padding: 16px 20px;
  }
  .resume-actions {
    flex-wrap: wrap;
    gap: 8px;
  }
  .action-btn {
    flex: 1;
    min-width: 80px;
    padding: 8px 12px;
    font-size: 12px;
    text-align: center;
  }
  .form-actions {
    flex-direction: column;
    gap: 12px;
  }
  .confirm-actions {
    flex-direction: column;
    gap: 12px;
  }
  .confirm-actions .btn {
    width: 100%;
  }
  .array-item {
    flex-direction: column;
    gap: 8px;
  }
  .array-item .remove-btn {
    align-self: flex-end;
  }
  .info-grid {
    grid-template-columns: 1fr;
  }
  .exp-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  .edu-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
}

/* 滚动条样式 */
.editor-content::-webkit-scrollbar,
.resume-detail-content::-webkit-scrollbar {
  width: 8px;
}
.editor-content::-webkit-scrollbar-track,
.resume-detail-content::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 4px;
}
.editor-content::-webkit-scrollbar-thumb,
.resume-detail-content::-webkit-scrollbar-thumb {
  background: #cbd5e0;
  border-radius: 4px;
}
.editor-content::-webkit-scrollbar-thumb:hover,
.resume-detail-content::-webkit-scrollbar-thumb:hover {
  background: #a0aec0;
}

/* 动画增强 */
.resume-item-card {
  animation: slideInUp 0.3s ease;
}
@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.process-step {
  animation: fadeInScale 0.5s ease;
}
@keyframes fadeInScale {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* 焦点可访问性 */
.btn:focus,
.form-input:focus,
.form-textarea:focus,
.nav-tab:focus {
  outline: 2px solid #667eea;
  outline-offset: 2px;
}

/* 高对比度模式支持 */
@media (prefers-contrast: high) {
  .info-card {
    border: 2px solid #000;
  }
  .btn-primary {
    background: #000;
    border: 2px solid #000;
  }
  .btn-outline {
    border: 2px solid #000;
    color: #000;
  }
}

/* 减少动画模式支持 */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .shape {
    animation: none;
  }
}

/* 深色模式支持 */
@media (prefers-color-scheme: dark) {
  .profile-container {
    background: #0f172a;
    color: #e2e8f0;
  }
  .info-card {
    background: rgba(30, 41, 59, 0.95);
    border-color: rgba(51, 65, 85, 0.3);
  }
  .form-input,
  .form-textarea {
    background: #1e293b;
    border-color: #334155;
    color: #e2e8f0;
  }
  .form-input:focus,
  .form-textarea:focus {
    border-color: #667eea;
    background: #1e293b;
  }
  .notification {
    background: #1e293b;
    color: #e2e8f0;
  }
  .modal-content {
    background: #1e293b;
    color: #e2e8f0;
  }
  .resume-detail-content {
    background: #0f172a;
    border-color: #334155;
    color: #e2e8f0;
  }
  .data-section {
    background: #1e293b;
    border-color: #334155;
  }
  .form-section {
    background: #1e293b;
    border-color: #334155;
  }
  .experience-item,
  .education-item {
    background: #0f172a;
    border-color: #334155;
  }
}

@import 'quill/dist/quill.snow.css';

/* 简历竞争力三维图样式 */
.resume-competency-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 24px;
  overflow: hidden;
  border: 1px solid rgba(102, 126, 234, 0.1);
}

.resume-competency-card .card-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.resume-competency-card .card-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
}

.competency-subtitle {
  font-size: 14px;
  opacity: 0.9;
  font-weight: 400;
  margin-left: 8px;
}

.competency-content {
  padding: 24px;
}

.competency-chart-container {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 32px;
}

.competency-chart {
  flex: 1;
  height: 300px;
  background: #f8faff;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  border: 2px dashed #e2e8f0;
}

.competency-chart {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  background: #f8faff;
  border: 2px dashed #e2e8f0;
  border-radius: 12px;
  min-height: 300px;
}

.competency-chart canvas {
  max-width: 100%;
  height: auto;
  display: block;
}

.chart-legend {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 120px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #374151;
}

.legend-color {
  width: 16px;
  height: 16px;
  border-radius: 4px;
}

.match-color {
  background: #667eea;
}

.data-color {
  background: #43e97b;
}

.professional-color {
  background: #f093fb;
}

.competency-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.metric-card {
  background: #f8faff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;
}

.metric-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.metric-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.metric-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: white;
}

.metric-card:nth-child(1) .metric-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.metric-card:nth-child(2) .metric-icon {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
}

.metric-card:nth-child(3) .metric-icon {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.metric-header h4 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  flex: 1;
}

.metric-score {
  font-size: 24px;
  font-weight: 700;
  color: #667eea;
}

.metric-progress {
  margin-bottom: 16px;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background: #e2e8f0;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 1s ease;
}

.metric-description {
  color: #6b7280;
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 16px;
}

.metric-suggestions h5 {
  margin: 0 0 8px 0;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
}

.metric-suggestions ul {
  margin: 0;
  padding-left: 20px;
  list-style: none;
}

.metric-suggestions li {
  color: #6b7280;
  font-size: 13px;
  line-height: 1.4;
  margin-bottom: 4px;
  position: relative;
}

.metric-suggestions li::before {
  content: '•';
  color: #667eea;
  font-weight: bold;
  position: absolute;
  left: -15px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .competency-chart-container {
    flex-direction: column;
    gap: 16px;
  }
  
  .competency-chart {
    height: 250px;
  }
  
  .competency-chart canvas {
    width: 250px;
    height: 250px;
  }
  
  .chart-legend {
    flex-direction: row;
    justify-content: center;
    min-width: auto;
  }
  
  .competency-metrics {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .metric-card {
    padding: 16px;
  }
  
  .metric-score {
    font-size: 20px;
  }
}

/* 深色模式支持 */
@media (prefers-color-scheme: dark) {
  .resume-competency-card {
    background: #1e293b;
    border-color: rgba(102, 126, 234, 0.2);
  }
  
  .competency-chart {
    background: #0f172a;
    border-color: #334155;
  }
  
  .metric-card {
    background: #0f172a;
    border-color: #334155;
  }
  
  .metric-header h4 {
    color: #e2e8f0;
  }
  
  .metric-description {
    color: #94a3b8;
  }
  
  .metric-suggestions h5 {
    color: #e2e8f0;
  }
  
  .metric-suggestions li {
    color: #94a3b8;
  }
  
  .legend-item {
    color: #e2e8f0;
  }
}

/* 智能岗位推荐 */
.job-recommendation {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  border: 1px solid rgba(102, 126, 234, 0.2);
  backdrop-filter: blur(15px);
  box-shadow: 0 8px 32px rgba(102, 126, 234, 0.2);
  animation: recommendationSlideIn 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  transform-origin: top right;
  overflow: hidden;
  max-width: 420px;
  min-width: 380px;
  min-height: 100px;
  transition: all 0.3s ease;
}

.job-recommendation.fade-out {
  animation: recommendationSlideOut 0.5s ease forwards;
}

@keyframes recommendationSlideIn {
  0% {
    opacity: 0;
    transform: translateX(100%) translateY(-20px) scale(0.8) rotate(5deg);
  }
  50% {
    opacity: 0.8;
    transform: translateX(-8%) translateY(10px) scale(1.08) rotate(-2deg);
  }
  100% {
    opacity: 1;
    transform: translateX(0) translateY(0) scale(1) rotate(0deg);
  }
}

@keyframes recommendationSlideOut {
  0% {
    opacity: 1;
    transform: translateX(0) translateY(0) scale(1) rotate(0deg);
  }
  100% {
    opacity: 0;
    transform: translateX(100%) translateY(-20px) scale(0.8) rotate(5deg);
  }
}

.job-recommendation::before {
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  background: linear-gradient(135deg, #667eea, #764ba2, #f093fb, #667eea);
  border-radius: 18px;
  z-index: -1;
  opacity: 0.4;
  animation: borderGlow 3s ease-in-out infinite;
  background-size: 400% 400%;
}

@keyframes borderGlow {
  0%, 100% {
    background-position: 0% 50%;
    opacity: 0.4;
  }
  50% {
    background-position: 100% 50%;
    opacity: 0.7;
  }
}

.recommendation-content {
  display: flex;
  align-items: center;
  gap: 20px;
  position: relative;
  z-index: 2;
  min-height: 80px;
}

.recommendation-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 28px;
  animation: iconPulse 2s ease-in-out infinite;
  position: relative;
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.3);
  flex-shrink: 0;
}

@keyframes iconPulse {
  0%, 100% {
    transform: scale(1) rotate(0deg);
  }
  25% {
    transform: scale(1.05) rotate(2deg);
  }
  50% {
    transform: scale(1.1) rotate(0deg);
  }
  75% {
    transform: scale(1.05) rotate(-2deg);
  }
}

.icon-sparkle {
  position: absolute;
  width: 4px;
  height: 4px;
  background: #ffd700;
  border-radius: 50%;
  animation: sparkleFloat 2s ease-in-out infinite;
}

.sparkle-1 {
  top: -8px;
  right: -8px;
  animation-delay: 0s;
}

.sparkle-2 {
  bottom: -8px;
  left: -8px;
  animation-delay: 0.5s;
}

.sparkle-3 {
  top: 50%;
  right: -12px;
  animation-delay: 1s;
}

@keyframes sparkleFloat {
  0%, 100% {
    opacity: 0;
    transform: scale(0) translateY(0);
  }
  50% {
    opacity: 1;
    transform: scale(1) translateY(-10px);
  }
}

.recommendation-text {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  min-width: 0;
}

.recommendation-title {
  font-size: 18px;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.2;
}

.title-highlight {
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: titleGlow 2s ease-in-out infinite;
}

@keyframes titleGlow {
  0%, 100% {
    filter: brightness(1);
  }
  50% {
    filter: brightness(1.2);
  }
}

.recommendation-position {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  color: #6b7280;
  line-height: 1.3;
  flex-wrap: wrap;
}

.position-highlight {
  font-weight: 600;
  color: #374151;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.confidence-badge {
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  animation: badgePulse 1.5s ease-in-out infinite;
}

@keyframes badgePulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.recommendation-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.recommendation-btn {
  padding: 12px 20px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  min-height: 44px;
}

.recommendation-btn.primary {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border: none;
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.3);
}

.recommendation-btn.dismiss {
  background: transparent;
  border: 2px solid #e2e8f0;
  color: #6b7280;
  padding: 10px;
  min-width: 40px;
}

.recommendation-btn.refresh {
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  border: none;
  padding: 10px;
  min-width: 40px;
  box-shadow: 0 4px 16px rgba(16, 185, 129, 0.3);
}

.recommendation-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
}

.recommendation-btn.primary:hover {
  background: linear-gradient(135deg, #5a67d8, #6b46c1);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
}

.recommendation-btn.dismiss:hover {
  background: #f3f4f6;
  border-color: #d1d5db;
  color: #374151;
}

.recommendation-btn.refresh:hover {
  background: linear-gradient(135deg, #059669, #047857);
  box-shadow: 0 8px 25px rgba(16, 185, 129, 0.4);
}

.recommendation-btn.refresh:hover i {
  animation: spin 0.6s ease-in-out;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.btn-ripple {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: translate(-50%, -50%);
  transition: all 0.6s ease;
}

.recommendation-btn.primary:active .btn-ripple {
  width: 300px;
  height: 300px;
}

.recommendation-arrow {
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 16px;
  animation: arrowBounce 2s ease-in-out infinite;
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.3);
}

@keyframes arrowBounce {
  0%, 100% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(5px);
  }
}

.recommendation-particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.particle {
  position: absolute;
  width: 6px;
  height: 6px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 50%;
  animation: particleFloat 4s ease-in-out infinite;
}

.particle-1 {
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.particle-2 {
  top: 60%;
  right: 15%;
  animation-delay: 1s;
}

.particle-3 {
  bottom: 30%;
  left: 20%;
  animation-delay: 2s;
}

.particle-4 {
  top: 40%;
  right: 25%;
  animation-delay: 3s;
}

.particle-5 {
  bottom: 20%;
  right: 10%;
  animation-delay: 1.5s;
}

@keyframes particleFloat {
  0%, 100% {
    opacity: 0;
    transform: translateY(0) scale(0);
  }
  25% {
    opacity: 0.7;
    transform: translateY(-20px) scale(1);
  }
  50% {
    opacity: 1;
    transform: translateY(-40px) scale(1.2);
  }
  75% {
    opacity: 0.7;
    transform: translateY(-60px) scale(1);
  }
}

/* 响应式设计 - 岗位推荐 */
@media (max-width: 768px) {
  .job-recommendation {
    top: 10px;
    right: 10px;
    left: 10px;
    max-width: none;
    min-width: auto;
    min-height: 90px;
    padding: 16px;
  }
  
  .recommendation-content {
    gap: 12px;
    min-height: 70px;
  }
  
  .recommendation-icon {
    width: 52px;
    height: 52px;
    font-size: 24px;
  }
  
  .recommendation-title {
    font-size: 16px;
  }
  
  .recommendation-position {
    font-size: 14px;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .recommendation-actions {
    gap: 8px;
  }
  
  .recommendation-btn {
    padding: 10px 16px;
    font-size: 13px;
    min-height: 40px;
  }
  
  .recommendation-btn.dismiss {
    padding: 8px;
    min-width: 36px;
  }
  
  .recommendation-btn.refresh {
    padding: 8px;
    min-width: 36px;
  }
  
  .recommendation-arrow {
    width: 28px;
    height: 28px;
    font-size: 14px;
  }
  
  .icon-sparkle {
    width: 3px;
    height: 3px;
  }
  
  .particle {
    width: 4px;
    height: 4px;
  }
}

@media (max-width: 480px) {
  .job-recommendation {
    top: 5px;
    right: 5px;
    left: 5px;
    min-height: 80px;
    padding: 12px;
    border-radius: 12px;
  }
  
  .recommendation-content {
    gap: 8px;
    min-height: 60px;
  }
  
  .recommendation-icon {
    width: 44px;
    height: 44px;
    font-size: 20px;
  }
  
  .recommendation-title {
    font-size: 14px;
  }
  
  .recommendation-position {
    font-size: 12px;
  }
  
  .confidence-badge {
    font-size: 10px;
    padding: 2px 6px;
  }
  
  .recommendation-btn {
    padding: 8px 12px;
    font-size: 12px;
    min-height: 36px;
  }
  
  .recommendation-btn.dismiss {
    padding: 6px;
    min-width: 32px;
  }
  
  .recommendation-btn.refresh {
    padding: 6px;
    min-width: 32px;
  }
  
  .recommendation-arrow {
    width: 24px;
    height: 24px;
    font-size: 12px;
  }
}

/* 深色模式支持 - 岗位推荐 */
@media (prefers-color-scheme: dark) {
  .job-recommendation {
    background: rgba(30, 41, 59, 0.95);
    border-color: rgba(102, 126, 234, 0.3);
    color: #e2e8f0;
  }
  
  .competency-chart {
    background: rgba(15, 23, 42, 0.3);
    border-color: #334155;
  }
  
  .recommendation-title {
    color: #e2e8f0;
  }
  
  .recommendation-position {
    color: #94a3b8;
  }
  
  .position-highlight {
    color: #e2e8f0;
  }
  
  .recommendation-btn.dismiss {
    border-color: #475569;
    color: #94a3b8;
  }
  
  .recommendation-btn.dismiss:hover {
    background: #334155;
    border-color: #64748b;
    color: #e2e8f0;
  }
  
  .recommendation-btn.refresh {
    background: linear-gradient(135deg, #10b981, #059669);
  }
  
  .recommendation-btn.refresh:hover {
    background: linear-gradient(135deg, #059669, #047857);
  }
  
  .icon-sparkle {
    background: #fbbf24;
  }
  
  .particle {
    background: linear-gradient(135deg, #667eea, #764ba2);
  }
}
</style>
