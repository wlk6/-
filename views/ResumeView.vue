<template>
  <div class="resume-container">
    <!-- 页面头部 -->
    <header class="page-header">
      <div class="container">
        <div class="header-content">
          <div class="logo-section">
            <div class="logo-icon">🤖</div>
            <h1 class="page-title">AI简历助手</h1>
          </div>
          <p class="page-subtitle">智能简历生成，让您的简历脱颖而出</p>
        </div>
      </div>
    </header>

    <!-- 功能选择区域 -->
    <section class="feature-selection" v-if="!editMode">
      <div class="container">
        <div class="feature-tabs">
          <button 
            class="tab-btn"
            :class="{ active: activeTab === 'generate' }"
            @click="activeTab = 'generate'"
          >
            <i class="fa fa-magic"></i>
            <span>生成简历</span>
          </button>
        </div>
      </div>
    </section>

    <!-- 可视化编辑模式头部 -->
    <section v-if="editMode" class="edit-header">
      <div class="container">
        <div class="edit-nav">
          <button class="back-btn" @click="handleBackToMain">
            <i class="fa fa-arrow-left"></i>
            <span>返回主页</span>
          </button>
          <div class="edit-title">
            <h3>可视化简历编辑</h3>
            <p>直接在简历模板上进行编辑修改</p>
          </div>
          <div class="edit-actions">
            <button class="cancel-btn" @click="handleCancelEdit">
              <i class="fa fa-times"></i>
              <span>取消</span>
            </button>
            <button class="export-btn" @click="handleExportDocx" :disabled="exporting">
              <span v-if="exporting" class="loading-spinner"></span>
              <i v-else class="fa fa-download"></i>
              <span>{{ exporting ? '导出中...' : '导出DOCX' }}</span>
            </button>
            <button class="save-btn" @click="handleSaveResume" :disabled="saving">
              <span v-if="saving" class="loading-spinner"></span>
              <i v-else class="fa fa-save"></i>
              <span>{{ saving ? '保存中...' : '保存到平台' }}</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 生成简历区域 -->
    <section v-if="activeTab === 'generate' && !editMode" class="generate-section">
      <div class="container">
        <div class="content-wrapper">
          <div class="input-area">
            <div class="section-header">
              <h3>输入您的信息</h3>
              <p>请详细描述您的个人信息、教育背景、工作经历、技能特长等</p>
            </div>
            
            <div class="form-group">
              <label>个人信息描述</label>
              <textarea 
                v-model="generateForm.text"
                placeholder="例如：姓名：王小明，年龄：28岁，教育经历：2020年硕士毕业于清华大学计算机系；工作经历：2020年至今在腾讯担任高级开发工程师，负责分布式系统开发。专业技能：Java/Python，熟悉Spring Cloud微服务架构..."
                rows="10"
                class="info-textarea"
              ></textarea>
              <div class="char-count">{{ generateForm.text.length }}/2000</div>
            </div>
            
            <button 
              class="generate-btn"
              @click="handleGenerateResume"
              :disabled="!generateForm.text.trim() || generating"
            >
              <span v-if="generating" class="loading-spinner"></span>
              <i v-else class="fa fa-magic"></i>
              {{ generating ? '生成中...' : '生成简历' }}
            </button>
          </div>
          
          <div class="preview-area">
            <div class="section-header">
              <h3>生成结果</h3>
              <p>AI为您生成的专业简历</p>
            </div>
            
            <div v-if="generatedResumes.length > 0" class="resume-preview">
              <div 
                v-for="(resume, index) in generatedResumes"
                :key="index"
                class="resume-item"
              >
                <div class="resume-image">
                  <img :src="resume.img_url" :alt="`简历预览 ${index + 1}`" />
                  <div class="image-overlay">
                    <button class="overlay-btn" @click="previewResume(resume.img_url)">
                      <i class="fa fa-eye"></i>
                    </button>
                  </div>
                </div>
                <div class="resume-actions">
                  <button class="action-btn download-btn" @click="downloadResume(resume.word_url)">
                    <i class="fa fa-download"></i>
                    下载Word
                  </button>
                  <button class="action-btn preview-btn" @click="previewResume(resume.img_url)">
                    <i class="fa fa-eye"></i>
                    预览
                  </button>
                  <button class="action-btn edit-btn" @click="startVisualEdit(resume)" :disabled="loadingDocx">
                    <span v-if="loadingDocx" class="loading-spinner-small"></span>
                    <i v-else class="fa fa-edit"></i>
                    <span>{{ loadingDocx ? '加载中...' : '可视化编辑' }}</span>
                  </button>
                </div>
              </div>
            </div>
            <div v-else class="empty-state">
              <div class="empty-icon">📄</div>
              <h4>等待生成</h4>
              <p>输入信息后点击生成按钮</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 可视化编辑区域 -->
    <section v-if="editMode" class="visual-edit-section">
      <div class="container">
        <div class="edit-wrapper">
          <!-- 编辑工具栏 -->
          <div class="edit-toolbar">
            <div class="toolbar-group">
              <button class="tool-btn" @click="execCommand('bold')" :class="{ active: isCommandActive('bold') }">
                <i class="fa fa-bold"></i>
              </button>
              <button class="tool-btn" @click="execCommand('italic')" :class="{ active: isCommandActive('italic') }">
                <i class="fa fa-italic"></i>
              </button>
              <button class="tool-btn" @click="execCommand('underline')" :class="{ active: isCommandActive('underline') }">
                <i class="fa fa-underline"></i>
              </button>
            </div>
            <div class="toolbar-group">
              <button class="tool-btn" @click="execCommand('justifyLeft')" :class="{ active: isCommandActive('justifyLeft') }">
                <i class="fa fa-align-left"></i>
              </button>
              <button class="tool-btn" @click="execCommand('justifyCenter')" :class="{ active: isCommandActive('justifyCenter') }">
                <i class="fa fa-align-center"></i>
              </button>
              <button class="tool-btn" @click="execCommand('justifyRight')" :class="{ active: isCommandActive('justifyRight') }">
                <i class="fa fa-align-right"></i>
              </button>
            </div>
            <div class="toolbar-group">
              <select class="font-size-select" @change="changeFontSize($event.target.value)">
                <option value="12px">12px</option>
                <option value="14px" selected>14px</option>
                <option value="16px">16px</option>
                <option value="18px">18px</option>
                <option value="20px">20px</option>
                <option value="24px">24px</option>
              </select>
            </div>
            <div class="toolbar-group">
              <button class="tool-btn" @click="insertTable">
                <i class="fa fa-table"></i>
                <span>插入表格</span>
              </button>
            </div>
          </div>

          <!-- 可视化编辑器 -->
          <div class="visual-editor-container">
            <div class="editor-wrapper">
              <div 
                ref="visualEditor"
                class="visual-editor"
                contenteditable="true"
                @input="handleEditorInput"
                @keydown="handleKeyDown"
                @paste="handlePaste"
                v-html="editorContent"
              ></div>
            </div>
          </div>

          <!-- 保存选项 -->
          <div class="save-options">
            <div class="save-option-card">
              <div class="option-header">
                <i class="fa fa-user-circle"></i>
                <h4>保存选项</h4>
              </div>
              <div class="option-content">
                <label class="checkbox-label">
                  <input 
                    type="checkbox" 
                    v-model="saveAsPersonalResume"
                    class="checkbox-input"
                  />
                  <span class="checkbox-custom"></span>
                  <span class="checkbox-text">保存为我的个人简历</span>
                </label>
                <p class="option-desc">勾选后，此简历将作为您在平台的默认个人简历</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 简历预览弹窗 -->
    <div v-if="showPreview" class="preview-modal" @click="showPreview = false">
      <div class="preview-content" @click.stop>
        <div class="preview-header">
          <h3>简历预览</h3>
          <button class="close-btn" @click="showPreview = false">
            <i class="fa fa-times"></i>
          </button>
        </div>
        <div class="preview-body">
          <img :src="previewImage" alt="简历预览" />
        </div>
      </div>
    </div>

    <!-- 确认对话框 -->
    <div v-if="showConfirmDialog" class="confirm-modal">
      <div class="confirm-content">
        <div class="confirm-header">
          <i class="fa fa-exclamation-triangle"></i>
          <h3>{{ confirmTitle }}</h3>
        </div>
        <div class="confirm-body">
          <p>{{ confirmMessage }}</p>
        </div>
        <div class="confirm-actions">
          <button class="confirm-cancel" @click="handleConfirmCancel">
            {{ confirmCancelText }}
          </button>
          <button class="confirm-ok" @click="handleConfirmOk">
            {{ confirmOkText }}
          </button>
        </div>
      </div>
    </div>

    <!-- 成功提示 -->
    <div v-if="showSuccess" class="success-toast">
      <i class="fa fa-check-circle"></i>
      <span>{{ successMessage }}</span>
    </div>
    
    <!-- 错误提示 -->
    <div v-if="showError" class="error-toast">
      <i class="fa fa-exclamation-circle"></i>
      <span>{{ errorMessage }}</span>
    </div>

    <!-- 加载遮罩 -->
    <div v-if="loadingDocx" class="loading-overlay">
      <div class="loading-content">
        <div class="loading-spinner-large"></div>
        <p>正在加载简历文档...</p>
      </div>
    </div>

    <button class="back-home-btn" @click="goHome" title="返回主页">
      <i class="fa fa-home"></i> 返回主页
    </button>
  </div>
</template>

<script>
import { ref, reactive, inject, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/assets/api'

// 动态加载必要的库
const loadScripts = () => {
  return new Promise((resolve) => {
    const scripts = [
      'https://cdn.jsdelivr.net/npm/jszip@3/dist/jszip.min.js',
      'https://cdn.jsdelivr.net/npm/mammoth/mammoth.browser.min.js',
      'https://cdn.jsdelivr.net/npm/html-docx-js/dist/html-docx.min.js',
      'https://cdn.jsdelivr.net/npm/file-saver@2/dist/FileSaver.min.js'
    ]
    
    let loadedCount = 0
    scripts.forEach(src => {
      const script = document.createElement('script')
      script.src = src
      script.onload = () => {
        loadedCount++
        if (loadedCount === scripts.length) {
          resolve()
        }
      }
      document.head.appendChild(script)
    })
  })
}

export default {
  name: 'VisualResumeEditor',
  setup() {
    const router = useRouter()
    
    // 注入全局loading对象
    const globalLoading = inject('globalLoading') || window.globalLoading
    
    // 状态管理
    const activeTab = ref('generate')
    const generating = ref(false)
    const saving = ref(false)
    const exporting = ref(false)
    const loadingDocx = ref(false)
    const showPreview = ref(false)
    const showSuccess = ref(false)
    const showError = ref(false)
    const showConfirmDialog = ref(false)
    const successMessage = ref('')
    const errorMessage = ref('')
    
    // 编辑模式相关状态
    const editMode = ref(false)
    const editorContent = ref('')
    const currentEditingResume = ref(null)
    const hasUnsavedChanges = ref(false)
    const saveAsPersonalResume = ref(false)
    const originalDocxData = ref(null)
    
    // 编辑器引用
    const visualEditor = ref(null)
    
    // 确认对话框状态
    const confirmTitle = ref('')
    const confirmMessage = ref('')
    const confirmOkText = ref('确定')
    const confirmCancelText = ref('取消')
    const confirmCallback = ref(null)
    
    // 表单数据
    const generateForm = reactive({
      text: ''
    })
    
    // 结果数据
    const generatedResumes = ref([])
    const previewImage = ref('')
    
    // 初始化加载必要的库
    onMounted(async () => {
      try {
        await loadScripts()
        console.log('所有必要的库已加载完成')
      } catch (error) {
        console.error('加载库失败:', error)
        showErrorMessage('初始化失败，请刷新页面重试')
      }
    })
    
    // 生成简历
    const handleGenerateResume = async () => {
      if (!generateForm.text.trim()) {
        showErrorMessage('请输入个人信息描述')
        return
      }
      
      if (globalLoading) {
        globalLoading.show = true
        globalLoading.text = '正在为您生成专业简历...'
      }
      
      generating.value = true
      
      try {
        const token = localStorage.getItem('token')
        const data = await api.resume.generateResume(generateForm.text, token)
        
        generatedResumes.value = data.links || []
        showSuccessMessage('简历生成成功！')
      } catch (error) {
        showErrorMessage(error.message || '简历生成失败')
      } finally {
        generating.value = false
        if (globalLoading) {
          globalLoading.show = false
        }
      }
    }
    
    // 开始可视化编辑
    const startVisualEdit = async (resume) => {
      if (!window.JSZip || !window.mammoth) {
        showErrorMessage('编辑器尚未准备就绪，请稍后再试')
        return
      }
      
      loadingDocx.value = true
      
      try {
        // 下载docx文件
        const response = await fetch(resume.word_url)
        const arrayBuffer = await response.arrayBuffer()
        
        // 保存原始数据用于后续处理
        originalDocxData.value = arrayBuffer
        
        // 使用mammoth将docx转换为HTML
        const result = await window.mammoth.convertToHtml({ arrayBuffer })
        
        // 设置编辑器内容
        editorContent.value = result.value
        currentEditingResume.value = resume
        editMode.value = true
        hasUnsavedChanges.value = false
        saveAsPersonalResume.value = false
        
        // 等待DOM更新后设置编辑器
        await nextTick()
        setupEditor()
        
        showSuccessMessage('简历加载成功，可以开始编辑了！')
      } catch (error) {
        console.error('加载简历失败:', error)
        showErrorMessage('加载简历失败，请重试')
      } finally {
        loadingDocx.value = false
      }
    }
    
    // 设置编辑器
    const setupEditor = () => {
      if (visualEditor.value) {
        // 设置编辑器样式
        visualEditor.value.style.minHeight = '600px'
        visualEditor.value.style.padding = '20px'
        visualEditor.value.style.border = '1px solid #e2e8f0'
        visualEditor.value.style.borderRadius = '8px'
        visualEditor.value.style.backgroundColor = '#ffffff'
        visualEditor.value.style.lineHeight = '1.6'
        visualEditor.value.style.fontSize = '14px'
        visualEditor.value.style.fontFamily = '"Microsoft YaHei", "SimSun", sans-serif'
        
        // 监听内容变化
        visualEditor.value.addEventListener('input', () => {
          hasUnsavedChanges.value = true
        })
      }
    }
    
    // 编辑器输入处理
    const handleEditorInput = () => {
      hasUnsavedChanges.value = true
    }
    
    // 键盘事件处理
    const handleKeyDown = (event) => {
      // Ctrl+S 保存
      if (event.ctrlKey && event.key === 's') {
        event.preventDefault()
        handleSaveResume()
      }
      
      // Ctrl+Z 撤销
      if (event.ctrlKey && event.key === 'z') {
        event.preventDefault()
        document.execCommand('undo')
      }
      
      // Ctrl+Y 重做
      if (event.ctrlKey && event.key === 'y') {
        event.preventDefault()
        document.execCommand('redo')
      }
    }
    
    // 粘贴处理
    const handlePaste = (event) => {
      // 允许粘贴，但清理格式
      setTimeout(() => {
        hasUnsavedChanges.value = true
      }, 0)
    }
    
    // 执行编辑命令
    const execCommand = (command, value = null) => {
      document.execCommand(command, false, value)
      visualEditor.value?.focus()
      hasUnsavedChanges.value = true
    }
    
    // 检查命令状态
    const isCommandActive = (command) => {
      return document.queryCommandState(command)
    }
    
    // 改变字体大小
    const changeFontSize = (size) => {
      execCommand('fontSize', '3') // 先设置一个临时值
      // 然后通过CSS修改
      const selection = window.getSelection()
      if (selection.rangeCount > 0) {
        const range = selection.getRangeAt(0)
        const span = document.createElement('span')
        span.style.fontSize = size
        try {
          range.surroundContents(span)
        } catch (e) {
          span.appendChild(range.extractContents())
          range.insertNode(span)
        }
        hasUnsavedChanges.value = true
      }
    }
    
    // 插入表格
    const insertTable = () => {
      const tableHtml = `
        <table border="1" style="border-collapse: collapse; width: 100%; margin: 10px 0;">
          <tr>
            <td style="padding: 8px; border: 1px solid #ccc;">单元格1</td>
            <td style="padding: 8px; border: 1px solid #ccc;">单元格2</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #ccc;">单元格3</td>
            <td style="padding: 8px; border: 1px solid #ccc;">单元格4</td>
          </tr>
        </table>
      `
      execCommand('insertHTML', tableHtml)
    }
    
    // 导出DOCX
    const handleExportDocx = async () => {
      if (!visualEditor.value || !window.htmlDocx) {
        showErrorMessage('导出功能尚未准备就绪')
        return
      }
      
      exporting.value = true
      
      try {
        // 获取编辑后的HTML内容
        const htmlContent = visualEditor.value.innerHTML
        
        // 转换为DOCX
        const docxBlob = window.htmlDocx.asBlob(htmlContent, {
          orientation: 'portrait',
          margins: { top: 720, right: 720, bottom: 720, left: 720 }
        })
        
        // 下载文件
        window.saveAs(docxBlob, '编辑后的简历.docx')
        
        showSuccessMessage('简历导出成功！')
      } catch (error) {
        console.error('导出失败:', error)
        showErrorMessage('导出失败，请重试')
      } finally {
        exporting.value = false
      }
    }
    
    // 保存到平台
    const handleSaveResume = async () => {
      if (!visualEditor.value) {
        showErrorMessage('没有可保存的内容')
        return
      }
      
      saving.value = true
      
      try {
        // 获取编辑后的HTML内容
        const htmlContent = visualEditor.value.innerHTML
        
        // 转换为DOCX Blob
        const docxBlob = window.htmlDocx.asBlob(htmlContent, {
          orientation: 'portrait',
          margins: { top: 720, right: 720, bottom: 720, left: 720 }
        })
        
        // 创建FormData
        const formData = new FormData()
        formData.append('resume', docxBlob, '简历.docx')
        
        // 上传到平台
        const token = localStorage.getItem('token')
        await api.resume.uploadResumeView(formData, token)
        
        hasUnsavedChanges.value = false
        showSuccessMessage('简历保存成功！')
        
        if (saveAsPersonalResume.value) {
          showSuccessMessage('已设置为您的个人简历')
        }
        
        // 询问是否继续编辑
        setTimeout(() => {
          showConfirmDialog.value = true
          confirmTitle.value = '保存成功'
          confirmMessage.value = '简历已成功保存到平台，是否继续编辑？'
          confirmOkText.value = '继续编辑'
          confirmCancelText.value = '返回主页'
          confirmCallback.value = (continueEdit) => {
            if (!continueEdit) {
              router.push('/')
            }
          }
        }, 1500)
        
      } catch (error) {
        console.error('保存失败:', error)
        showErrorMessage(error.message || '简历保存失败')
      } finally {
        saving.value = false
      }
    }
    
    // 返回主页
    const handleBackToMain = () => {
      if (hasUnsavedChanges.value) {
        showConfirmDialog.value = true
        confirmTitle.value = '未保存的更改'
        confirmMessage.value = '您有未保存的更改，是否要保存后再离开？'
        confirmOkText.value = '保存并离开'
        confirmCancelText.value = '直接离开'
        confirmCallback.value = (save) => {
          if (save) {
            handleSaveResume().then(() => {
              router.push('/')
            })
          } else {
            router.push('/')
          }
        }
      } else {
        router.push('/')
      }
    }
    
    // 取消编辑
    const handleCancelEdit = () => {
      if (hasUnsavedChanges.value) {
        showConfirmDialog.value = true
        confirmTitle.value = '取消编辑'
        confirmMessage.value = '您有未保存的更改，确定要取消编辑吗？'
        confirmOkText.value = '确定取消'
        confirmCancelText.value = '继续编辑'
        confirmCallback.value = (cancel) => {
          if (cancel) {
            exitEditMode()
          }
        }
      } else {
        exitEditMode()
      }
    }
    
    // 退出编辑模式
    const exitEditMode = () => {
      editMode.value = false
      currentEditingResume.value = null
      editorContent.value = ''
      hasUnsavedChanges.value = false
      saveAsPersonalResume.value = false
      originalDocxData.value = null
    }
    
    // 确认对话框处理
    const handleConfirmOk = () => {
      showConfirmDialog.value = false
      if (confirmCallback.value) {
        confirmCallback.value(true)
      }
    }
    
    const handleConfirmCancel = () => {
      showConfirmDialog.value = false
      if (confirmCallback.value) {
        confirmCallback.value(false)
      }
    }
    
    // 下载简历
    const downloadResume = async (url) => {
      try {
        const response = await api.resume.downloadResume(url)
        const blob = await response.blob()
        const downloadUrl = window.URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = downloadUrl
        link.download = '简历.docx'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        window.URL.revokeObjectURL(downloadUrl)
        
        showSuccessMessage('文件下载成功！')
      } catch (error) {
        showErrorMessage('文件下载失败')
      }
    }
    
    // 预览简历
    const previewResume = (imageUrl) => {
      previewImage.value = imageUrl
      showPreview.value = true
    }
    
    // 显示成功消息
    const showSuccessMessage = (message) => {
      successMessage.value = message
      showSuccess.value = true
      setTimeout(() => {
        showSuccess.value = false
      }, 3000)
    }
    
    // 显示错误消息
    const showErrorMessage = (message) => {
      errorMessage.value = message
      showError.value = true
      setTimeout(() => {
        showError.value = false
      }, 3000)
    }
    
    // 页面离开前确认
    const beforeUnloadHandler = (event) => {
      if (hasUnsavedChanges.value) {
        event.preventDefault()
        event.returnValue = '您有未保存的更改，确定要离开吗？'
        return '您有未保存的更改，确定要离开吗？'
      }
    }
    
    // 生命周期
    onMounted(() => {
      window.addEventListener('beforeunload', beforeUnloadHandler)
    })
    
    onBeforeUnmount(() => {
      window.removeEventListener('beforeunload', beforeUnloadHandler)
    })

    const goHome = () => {
      router.push('/')
    }
    
    return {
      activeTab,
      generating,
      saving,
      exporting,
      loadingDocx,
      showPreview,
      showSuccess,
      showError,
      showConfirmDialog,
      successMessage,
      errorMessage,
      editMode,
      editorContent,
      currentEditingResume,
      hasUnsavedChanges,
      saveAsPersonalResume,
      visualEditor,
      confirmTitle,
      confirmMessage,
      confirmOkText,
      confirmCancelText,
      generateForm,
      generatedResumes,
      previewImage,
      handleGenerateResume,
      startVisualEdit,
      handleEditorInput,
      handleKeyDown,
      handlePaste,
      execCommand,
      isCommandActive,
      changeFontSize,
      insertTable,
      handleExportDocx,
      handleSaveResume,
      handleBackToMain,
      handleCancelEdit,
      handleConfirmOk,
      handleConfirmCancel,
      downloadResume,
      previewResume,
      goHome
    }
  }
}
</script>

<style scoped>
.resume-container {
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* 页面头部样式保持不变 */
.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  color: white;
  padding: 80px 0;
  position: relative;
  overflow: hidden;
}

.page-header::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
    radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.2) 0%, transparent 50%);
  animation: float 6s ease-in-out infinite;
}

.page-header::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  animation: slide 20s linear infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(180deg); }
}

@keyframes slide {
  0% { transform: translateX(0); }
  100% { transform: translateX(-60px); }
}

.header-content {
  text-align: center;
  position: relative;
  z-index: 2;
}

.logo-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-bottom: 24px;
}

.logo-icon {
  font-size: 56px;
  background: rgba(255, 255, 255, 0.15);
  padding: 20px;
  border-radius: 24px;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.page-title {
  font-size: 56px;
  font-weight: 800;
  margin: 0;
  background: linear-gradient(45deg, #ffffff, #f0f8ff, #ffffff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: -2px;
  text-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  animation: shimmer 3s ease-in-out infinite;
}

@keyframes shimmer {
  0%, 100% { background-position: -200% center; }
  50% { background-position: 200% center; }
}

.page-subtitle {
  font-size: 22px;
  opacity: 0.95;
  max-width: 700px;
  margin: 0 auto;
  font-weight: 400;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* 功能选择 */
.feature-selection {
  padding: 50px 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  position: relative;
}

.feature-selection::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.3), transparent);
}

.feature-tabs {
  display: flex;
  justify-content: center;
  gap: 24px;
}

.tab-btn {
  padding: 18px 36px;
  border: 2px solid transparent;
  background: rgba(255, 255, 255, 0.9);
  color: #667eea;
  border-radius: 50px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  gap: 12px;
  backdrop-filter: blur(20px);
  box-shadow: 
    0 4px 20px rgba(0, 0, 0, 0.1),
    0 2px 8px rgba(102, 126, 234, 0.1);
  position: relative;
  overflow: hidden;
}

.tab-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  transition: left 0.5s;
}

.tab-btn:hover::before {
  left: 100%;
}

.tab-btn:hover {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  transform: translateY(-3px) scale(1.02);
  box-shadow: 
    0 12px 40px rgba(102, 126, 234, 0.4),
    0 4px 16px rgba(102, 126, 234, 0.2);
}

.tab-btn.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 
    0 12px 40px rgba(102, 126, 234, 0.4),
    0 4px 16px rgba(102, 126, 234, 0.2);
  transform: translateY(-2px);
}

.tab-btn i {
  font-size: 18px;
  transition: transform 0.3s ease;
}

.tab-btn:hover i {
  transform: scale(1.2);
}

/* 编辑模式头部 */
.edit-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 24px 0;
  position: relative;
  overflow: hidden;
}

.edit-header::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 30% 70%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 70% 30%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
}

.edit-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  position: relative;
  z-index: 1;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.15);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 12px 20px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
  backdrop-filter: blur(10px);
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.edit-title {
  flex: 1;
  text-align: center;
}

.edit-title h3 {
  margin: 0 0 4px 0;
  font-size: 26px;
  font-weight: 700;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.edit-title p {
  margin: 0;
  opacity: 0.9;
  font-size: 14px;
}

.edit-actions {
  display: flex;
  gap: 12px;
}

.cancel-btn, .export-btn, .save-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
  position: relative;
  overflow: hidden;
}

.cancel-btn {
  background: rgba(255, 255, 255, 0.15);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
}

.cancel-btn:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: translateY(-1px);
}

.export-btn {
  background: linear-gradient(135deg, #4299e1 0%, #3182ce 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(66, 153, 225, 0.3);
}

.export-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, #3182ce 0%, #2c5aa0 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(66, 153, 225, 0.4);
}

.save-btn {
  background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(72, 187, 120, 0.3);
}

.save-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, #38a169 0%, #2f855a 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(72, 187, 120, 0.4);
}

.save-btn:disabled, .export-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

/* 内容区域 */
.content-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  padding: 50px 0;
}

/* 卡片样式 */
.input-area, .preview-area {
  background: rgba(255, 255, 255, 0.95);
  padding: 40px;
  border-radius: 28px;
  box-shadow: 
    0 25px 50px rgba(0, 0, 0, 0.12),
    0 12px 24px rgba(0, 0, 0, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.input-area::before, .preview-area::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.3), transparent);
}

.input-area:hover, .preview-area:hover {
  transform: translateY(-5px);
  box-shadow: 
    0 35px 70px rgba(0, 0, 0, 0.15),
    0 20px 40px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

.section-header {
  margin-bottom: 32px;
  position: relative;
}

.section-header h3 {
  font-size: 28px;
  font-weight: 800;
  color: #1a202c;
  margin-bottom: 12px;
  letter-spacing: -0.5px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-header p {
  color: #718096;
  font-size: 16px;
  margin: 0;
  font-weight: 500;
}

/* 表单样式 */
.form-group {
  margin-bottom: 32px;
}

.form-group label {
  display: block;
  margin-bottom: 12px;
  font-weight: 600;
  color: #2d3748;
  font-size: 14px;
  letter-spacing: 0.025em;
  text-transform: uppercase;
  opacity: 0.8;
}

.info-textarea {
  width: 100%;
  padding: 24px;
  border: 2px solid #e2e8f0;
  border-radius: 20px;
  font-size: 16px;
  resize: vertical;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: rgba(255, 255, 255, 0.8);
  font-family: inherit;
  line-height: 1.6;
  backdrop-filter: blur(10px);
}

.info-textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 
    0 0 0 4px rgba(102, 126, 234, 0.1),
    0 8px 20px rgba(102, 126, 234, 0.1);
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.95);
}

.char-count {
  text-align: right;
  font-size: 12px;
  color: #a0aec0;
  margin-top: 8px;
  font-weight: 500;
}

/* 按钮样式 */
.generate-btn {
  width: 100%;
  padding: 20px 28px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  box-shadow: 
    0 12px 30px rgba(102, 126, 234, 0.4),
    0 4px 12px rgba(102, 126, 234, 0.2);
  letter-spacing: 0.025em;
  position: relative;
  overflow: hidden;
}

.generate-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  transition: left 0.6s;
}

.generate-btn:hover::before {
  left: 100%;
}

.generate-btn:hover:not(:disabled) {
  transform: translateY(-3px) scale(1.02);
  box-shadow: 
    0 20px 40px rgba(102, 126, 234, 0.5),
    0 8px 20px rgba(102, 126, 234, 0.3);
}

.generate-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.loading-spinner, .loading-spinner-small {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 1s ease-in-out infinite;
}

.loading-spinner-small {
  width: 16px;
  height: 16px;
}

.loading-spinner-large {
  width: 40px;
  height: 40px;
  border: 4px solid rgba(102, 126, 234, 0.3);
  border-radius: 50%;
  border-top-color: #667eea;
  animation: spin 1s ease-in-out infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* 简历预览 */
.resume-preview {
  display: grid;
  gap: 32px;
}

.resume-item {
  border: 1px solid rgba(226, 232, 240, 0.8);
  border-radius: 24px;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  box-shadow: 
    0 8px 25px rgba(0, 0, 0, 0.1),
    0 4px 12px rgba(0, 0, 0, 0.05);
}

.resume-item:hover {
  box-shadow: 
    0 20px 40px rgba(0, 0, 0, 0.15),
    0 12px 24px rgba(0, 0, 0, 0.1);
  transform: translateY(-6px) scale(1.02);
}

.resume-image {
  position: relative;
  overflow: hidden;
}

.resume-image img {
  width: 100%;
  height: 260px;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.resume-item:hover .resume-image img {
  transform: scale(1.08);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.8), rgba(118, 75, 162, 0.8));
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.4s ease;
}

.resume-item:hover .image-overlay {
  opacity: 1;
}

.overlay-btn {
  background: rgba(255, 255, 255, 0.95);
  border: none;
  border-radius: 50%;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.overlay-btn:hover {
  background: white;
  transform: scale(1.15) rotate(5deg);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
}

.resume-actions {
  display: flex;
  gap: 12px;
  padding: 24px;
}

.action-btn {
  flex: 1;
  padding: 14px 18px;
  border: none;
  border-radius: 16px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  position: relative;
  overflow: hidden;
}

.action-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  transition: left 0.5s;
}

.action-btn:hover::before {
  left: 100%;
}

.download-btn {
  background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(72, 187, 120, 0.3);
}

.download-btn:hover {
  background: linear-gradient(135deg, #38a169 0%, #2f855a 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(72, 187, 120, 0.4);
}

.preview-btn {
  background: linear-gradient(135deg, #4299e1 0%, #3182ce 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(66, 153, 225, 0.3);
}

.preview-btn:hover {
  background: linear-gradient(135deg, #3182ce 0%, #2c5aa0 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(66, 153, 225, 0.4);
}

.edit-btn {
  background: linear-gradient(135deg, #ed8936 0%, #dd6b20 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(237, 137, 54, 0.3);
}

.edit-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, #dd6b20 0%, #c05621 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(237, 137, 54, 0.4);
}

.edit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

/* 可视化编辑区域 */
.visual-edit-section {
  padding: 50px 0;
  background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
  position: relative;
}

.visual-edit-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.2), transparent);
}

.edit-wrapper {
  max-width: 1000px;
  margin: 0 auto;
}

/* 编辑工具栏 */
.edit-toolbar {
  background: rgba(255, 255, 255, 0.95);
  padding: 20px 24px;
  border-radius: 16px 16px 0 0;
  border: 1px solid rgba(226, 232, 240, 0.8);
  border-bottom: none;
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
  box-shadow: 
    0 4px 20px rgba(0, 0, 0, 0.08),
    0 2px 8px rgba(0, 0, 0, 0.04);
  backdrop-filter: blur(20px);
  position: relative;
}

.edit-toolbar::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.3), transparent);
}

.toolbar-group {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  border-right: 1px solid rgba(226, 232, 240, 0.6);
  position: relative;
}

.toolbar-group:last-child {
  border-right: none;
}

.tool-btn {
  padding: 10px 14px;
  border: 1px solid rgba(226, 232, 240, 0.8);
  background: rgba(255, 255, 255, 0.8);
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  backdrop-filter: blur(10px);
  position: relative;
  overflow: hidden;
}

.tool-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.1), transparent);
  transition: left 0.4s;
}

.tool-btn:hover::before {
  left: 100%;
}

.tool-btn:hover {
  background: rgba(247, 250, 252, 0.95);
  border-color: rgba(102, 126, 234, 0.3);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.1);
}

.tool-btn.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: #667eea;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
  transform: translateY(-1px);
}

.font-size-select {
  padding: 8px 12px;
  border: 1px solid rgba(226, 232, 240, 0.8);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.8);
  cursor: pointer;
  font-size: 14px;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.font-size-select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

/* 可视化编辑器 */
.visual-editor-container {
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(226, 232, 240, 0.8);
  border-radius: 0 0 16px 16px;
  overflow: hidden;
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.1),
    0 4px 16px rgba(0, 0, 0, 0.05);
  backdrop-filter: blur(20px);
  position: relative;
}

.visual-editor-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.2), transparent);
}

.editor-wrapper {
  padding: 24px;
}

.visual-editor {
  min-height: 600px;
  padding: 24px;
  border: 1px solid rgba(226, 232, 240, 0.6);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.9);
  line-height: 1.6;
  font-size: 14px;
  font-family: "Microsoft YaHei", "SimSun", sans-serif;
  outline: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(10px);
}

.visual-editor:focus {
  border-color: #667eea;
  box-shadow: 
    0 0 0 4px rgba(102, 126, 234, 0.1),
    0 8px 20px rgba(102, 126, 234, 0.1);
  background: rgba(255, 255, 255, 0.95);
}

/* 保存选项 */
.save-options {
  margin-top: 40px;
}

.save-option-card {
  background: rgba(255, 255, 255, 0.95);
  padding: 32px;
  border-radius: 20px;
  box-shadow: 
    0 12px 40px rgba(0, 0, 0, 0.12),
    0 6px 20px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.save-option-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.3), transparent);
}

.save-option-card:hover {
  transform: translateY(-3px);
  box-shadow: 
    0 20px 50px rgba(0, 0, 0, 0.15),
    0 10px 30px rgba(0, 0, 0, 0.1);
}

.option-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}

.option-header i {
  color: #667eea;
  font-size: 24px;
  background: rgba(102, 126, 234, 0.1);
  padding: 12px;
  border-radius: 12px;
}

.option-header h4 {
  margin: 0;
  color: #2d3748;
  font-weight: 700;
  font-size: 18px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  margin-bottom: 12px;
  padding: 12px;
  border-radius: 12px;
  transition: background 0.3s ease;
}

.checkbox-label:hover {
  background: rgba(102, 126, 234, 0.05);
}

.checkbox-input {
  display: none;
}

.checkbox-custom {
  width: 24px;
  height: 24px;
  border: 2px solid rgba(203, 213, 224, 0.8);
  border-radius: 6px;
  position: relative;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
}

.checkbox-input:checked + .checkbox-custom {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: #667eea;
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.checkbox-input:checked + .checkbox-custom::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 14px;
  font-weight: bold;
}

.checkbox-text {
  color: #2d3748;
  font-weight: 600;
  font-size: 16px;
}

.option-desc {
  color: #718096;
  font-size: 14px;
  margin: 0;
  margin-left: 40px;
  line-height: 1.6;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 120px 20px;
  color: #a0aec0;
  position: relative;
}

.empty-state::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(102, 126, 234, 0.05) 0%, transparent 70%);
  border-radius: 50%;
  z-index: -1;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: float 3s ease-in-out infinite;
}

.empty-state h4 {
  font-size: 20px;
  font-weight: 700;
  color: #4a5568;
  margin-bottom: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.empty-state p {
  color: #a0aec0;
  font-size: 16px;
  font-weight: 500;
}

/* 预览弹窗 */
.preview-modal {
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
  backdrop-filter: blur(8px);
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.preview-content {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 24px;
  max-width: 90%;
  max-height: 90%;
  overflow: hidden;
  box-shadow: 
    0 25px 50px rgba(0, 0, 0, 0.3),
    0 12px 24px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  animation: slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 28px;
  border-bottom: 1px solid rgba(226, 232, 240, 0.6);
  background: rgba(247, 250, 252, 0.8);
  backdrop-filter: blur(10px);
}

.preview-header h3 {
  margin: 0;
  color: #2d3748;
  font-weight: 700;
  font-size: 20px;
}

.close-btn {
  background: rgba(226, 232, 240, 0.6);
  border: none;
  font-size: 20px;
  color: #718096;
  cursor: pointer;
  padding: 10px;
  border-radius: 12px;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.close-btn:hover {
  color: #2d3748;
  background: rgba(226, 232, 240, 0.8);
  transform: scale(1.1);
}

.preview-body {
  padding: 28px;
  max-height: 70vh;
  overflow-y: auto;
}

.preview-body img {
  width: 100%;
  height: auto;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

/* 确认对话框 */
.confirm-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1001;
  backdrop-filter: blur(8px);
  animation: fadeIn 0.3s ease;
}

.confirm-content {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  max-width: 450px;
  width: 90%;
  overflow: hidden;
  box-shadow: 
    0 25px 50px rgba(0, 0, 0, 0.3),
    0 12px 24px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  animation: slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.confirm-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 28px;
  background: rgba(247, 250, 252, 0.8);
  border-bottom: 1px solid rgba(226, 232, 240, 0.6);
  backdrop-filter: blur(10px);
}

.confirm-header i {
  color: #f6ad55;
  font-size: 28px;
  background: rgba(246, 173, 85, 0.1);
  padding: 12px;
  border-radius: 12px;
}

.confirm-header h3 {
  margin: 0;
  color: #2d3748;
  font-weight: 700;
  font-size: 20px;
}

.confirm-body {
  padding: 28px;
}

.confirm-body p {
  margin: 0;
  color: #4a5568;
  line-height: 1.6;
  font-size: 16px;
}

.confirm-actions {
  display: flex;
  gap: 16px;
  padding: 28px;
  background: rgba(247, 250, 252, 0.8);
  backdrop-filter: blur(10px);
}

.confirm-cancel, .confirm-ok {
  flex: 1;
  padding: 14px 24px;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 16px;
  position: relative;
  overflow: hidden;
}

.confirm-cancel {
  background: rgba(226, 232, 240, 0.8);
  color: #4a5568;
  backdrop-filter: blur(10px);
}

.confirm-cancel:hover {
  background: rgba(203, 213, 224, 0.9);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.confirm-ok {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.confirm-ok:hover {
  background: linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%);
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

/* 提示消息 */
.success-toast,
.error-toast {
  position: fixed;
  top: 32px;
  right: 32px;
  padding: 20px 28px;
  border-radius: 16px;
  color: white;
  font-weight: 600;
  z-index: 1001;
  display: flex;
  align-items: center;
  gap: 16px;
  animation: slideInRight 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 
    0 12px 32px rgba(0, 0, 0, 0.2),
    0 6px 16px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  min-width: 300px;
}

@keyframes slideInRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.success-toast {
  background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
}

.error-toast {
  background: linear-gradient(135deg, #f56565 0%, #e53e3e 100%);
}

.success-toast i, .error-toast i {
  font-size: 20px;
  background: rgba(255, 255, 255, 0.2);
  padding: 8px;
  border-radius: 8px;
}

/* 加载遮罩 */
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1002;
  backdrop-filter: blur(8px);
  animation: fadeIn 0.3s ease;
}

.loading-content {
  background: rgba(255, 255, 255, 0.95);
  padding: 48px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 
    0 25px 50px rgba(0, 0, 0, 0.3),
    0 12px 24px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  animation: slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.loading-content p {
  margin: 24px 0 0 0;
  color: #4a5568;
  font-weight: 600;
  font-size: 16px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .content-wrapper {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  
  .feature-tabs {
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }
  
  .tab-btn {
    width: 100%;
    max-width: 300px;
  }
  
  .page-title {
    font-size: 36px;
  }
  
  .page-subtitle {
    font-size: 16px;
  }
  
  .logo-section {
    flex-direction: column;
    gap: 12px;
  }
  
  .logo-icon {
    font-size: 40px;
  }
  
  .input-area, .preview-area {
    padding: 24px 20px;
  }
  
  .resume-actions {
    flex-direction: column;
  }
  
  .edit-nav {
    flex-direction: column;
    gap: 16px;
  }
  
  .edit-actions {
    width: 100%;
    justify-content: center;
  }
  
  .edit-toolbar {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
  
  .toolbar-group {
    border-right: none;
    border-bottom: 1px solid #e2e8f0;
    padding-bottom: 12px;
  }
  
  .toolbar-group:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 16px;
  }
  
  .page-header {
    padding: 40px 0;
  }
  
  .feature-selection {
    padding: 24px 0;
  }
  
  .content-wrapper {
    padding: 24px 0;
  }
  
  .visual-editor {
    min-height: 400px;
    padding: 16px;
  }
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
</style>
