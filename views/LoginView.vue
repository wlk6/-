<template>
  <div class="auth-container">
    <div class="auth-background">
      <div class="auth-card">
        <div class="auth-header">
          <div class="logo-section">
            <div class="logo-icon">🤖</div>
            <h2>欢迎回来</h2>
          </div>
          <p>登录您的AI面试助手账户</p>
        </div>
        
        <form @submit.prevent="handleLogin" class="auth-form">
          <div class="form-group">
            <label for="username">用户名</label>
            <input 
              type="text" 
              id="username" 
              v-model="form.username" 
              placeholder="请输入用户名"
              required
            />
          </div>
          
          <div class="form-group">
            <label for="password">密码</label>
            <div class="password-input">
              <input 
                :type="showPassword ? 'text' : 'password'" 
                id="password" 
                v-model="form.password" 
                placeholder="请输入密码"
                required
              />
              <button 
                type="button" 
                class="password-toggle"
                @click="showPassword = !showPassword"
              >
                <i :class="showPassword ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
              </button>
            </div>
          </div>
          
          <div class="form-options">
            <label class="checkbox-label">
              <input type="checkbox" v-model="rememberMe" />
              <span class="checkmark"></span>
              记住我
            </label>
            <a href="#" @click.prevent="showForgotPassword = true" class="forgot-link">
              忘记密码？
            </a>
          </div>
          
          <button type="submit" class="submit-btn" :disabled="loading">
            <span v-if="loading" class="loading-spinner"></span>
            {{ loading ? '登录中...' : '登录' }}
          </button>
        </form>
        
        <div class="auth-footer">
          <p>还没有账户？ <a href="#" @click.prevent="goToRegister">立即注册</a></p>
        </div>
      </div>
    </div>
    
    <!-- 忘记密码弹窗 -->
    <div v-if="showForgotPassword" class="modal-overlay" @click="showForgotPassword = false">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>找回密码</h3>
          <button class="close-btn" @click="showForgotPassword = false">
            <i class="fa fa-times"></i>
          </button>
        </div>
        
        <form @submit.prevent="handleForgotPassword" class="forgot-form">
          <div class="form-group">
            <label for="forgot-email">邮箱地址</label>
            <input 
              type="email" 
              id="forgot-email" 
              v-model="forgotForm.email" 
              placeholder="请输入注册邮箱"
              required
            />
          </div>
          
          <div class="form-group" v-if="forgotForm.email">
            <label for="forgot-code">验证码</label>
            <div class="code-input">
              <input 
                type="text" 
                id="forgot-code" 
                v-model="forgotForm.code" 
                placeholder="请输入验证码"
                maxlength="6"
                required
              />
              <button 
                type="button" 
                class="send-code-btn"
                @click="sendCode"
                :disabled="codeCountdown > 0"
              >
                {{ codeCountdown > 0 ? `${codeCountdown}s` : '发送验证码' }}
              </button>
            </div>
          </div>
          
          <div class="form-group" v-if="forgotForm.code">
            <label for="new-password">新密码</label>
            <input 
              type="password" 
              id="new-password" 
              v-model="forgotForm.password" 
              placeholder="请输入新密码"
              required
            />
          </div>
          
          <div class="form-group" v-if="forgotForm.password">
            <label for="confirm-password">确认密码</label>
            <input 
              type="password" 
              id="confirm-password" 
              v-model="forgotForm.password_confirm" 
              placeholder="请再次输入新密码"
              required
            />
          </div>
          
          <button type="submit" class="submit-btn" :disabled="forgotLoading">
            <span v-if="forgotLoading" class="loading-spinner"></span>
            {{ forgotLoading ? '重置中...' : '重置密码' }}
          </button>
        </form>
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
  </div>
</template>

<script>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/assets/api'

export default {
  name: 'LoginView',
  setup() {
    const router = useRouter()
    
    // 表单数据
    const form = reactive({
      username: '',
      password: ''
    })
    
    const forgotForm = reactive({
      email: '',
      code: '',
      password: '',
      password_confirm: ''
    })
    
    // 状态管理
    const loading = ref(false)
    const forgotLoading = ref(false)
    const showPassword = ref(false)
    const rememberMe = ref(false)
    const showForgotPassword = ref(false)
    const showSuccess = ref(false)
    const showError = ref(false)
    const successMessage = ref('')
    const errorMessage = ref('')
    const codeCountdown = ref(0)
    let codeTimer = null
    
    // 登录处理
    const handleLogin = async () => {
      loading.value = true
      try {
        const data = await api.user.login(form)
        if (data.code === 200) { 
          showSuccessMessage('登录成功！')
        
        // 保存用户信息和token
        if (data.token) {
          localStorage.setItem('token', data.token)
        }
        // 跳转到首页
        setTimeout(() => {
          router.push('/')
        }, 1500)
        }
        else {
          showErrorMessage(data.msg || '登录失败，请检查输入信息')
        }
      } catch (error) {
        showErrorMessage(error.message || '登录失败，请检查用户名和密码')
      } finally {
        loading.value = false
      }
    }
    
    // 发送验证码
    const sendCode = async () => {
      if (codeCountdown.value > 0) return
      // 只在滑块验证成功时倒计时，这里不再倒计时
      try {
        await api.user.sendCode({ email: forgotForm.email })
        showSuccessMessage('验证码已发送到您的邮箱')
      } catch (error) {
        showErrorMessage(error.message || '发送验证码失败')
      }
    }
    
    // 找回密码
    const handleForgotPassword = async () => {
      if (forgotForm.password !== forgotForm.password_confirm) {
        showErrorMessage('两次输入的密码不一致')
        return
      }
      
      forgotLoading.value = true
      try {
        await api.user.forgotPassword({
          email: forgotForm.email,
          code: forgotForm.code,
          password: forgotForm.password,
          password_confirm: forgotForm.password_confirm
        })
        
        showSuccessMessage('密码重置成功！')
        showForgotPassword.value = false
        // 清空表单
        Object.assign(forgotForm, {
          email: '',
          code: '',
          password: '',
          password_confirm: ''
        })
      } catch (error) {
        showErrorMessage(error.message || '密码重置失败')
      } finally {
        forgotLoading.value = false
      }
    }
    
    // 倒计时
    const startCodeCountdown = () => {
      codeCountdown.value = 60
      if (codeTimer) clearInterval(codeTimer)
      codeTimer = setInterval(() => {
        codeCountdown.value--
        if (codeCountdown.value <= 0) clearInterval(codeTimer)
      }, 1000)
    }
    
    // 滑块验证成功后立即倒计时
    const onSlideVerifySuccess = () => {
      startCodeCountdown()
      sendCode()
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
    
    // 跳转到注册页面
    const goToRegister = () => {
      router.push('/register')
    }
    
    return {
      form,
      forgotForm,
      loading,
      forgotLoading,
      showPassword,
      rememberMe,
      showForgotPassword,
      showSuccess,
      showError,
      successMessage,
      errorMessage,
      codeCountdown,
      handleLogin,
      sendCode,
      handleForgotPassword,
      goToRegister,
      onSlideVerifySuccess
    }
  }
}
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  /* background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%); */
  position: relative;
}

.auth-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="%23ffffff" opacity="0.1"/><circle cx="75" cy="75" r="1" fill="%23ffffff" opacity="0.1"/><circle cx="50" cy="10" r="0.5" fill="%23ffffff" opacity="0.05"/><circle cx="10" cy="60" r="0.5" fill="%23ffffff" opacity="0.05"/><circle cx="90" cy="40" r="0.5" fill="%23ffffff" opacity="0.05"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
  pointer-events: none;
}

.auth-background {
  width: 100%;
  max-width: 480px;
  position: relative;
  z-index: 1;
}

.auth-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 24px;
  padding: 48px 40px;
  box-shadow: 
    0 32px 64px rgba(0, 0, 0, 0.08),
    0 16px 32px rgba(0, 0, 0, 0.04),
    0 8px 16px rgba(0, 0, 0, 0.02);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.auth-header {
  text-align: center;
  margin-bottom: 36px;
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 16px;
}

.logo-icon {
  font-size: 48px;
  margin-bottom: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.auth-header h2 {
  font-size: 32px;
  font-weight: 700;
  color: #1a202c;
  margin: 0;
  letter-spacing: -0.5px;
}

.auth-header p {
  color: #718096;
  font-size: 16px;
  margin: 0;
  font-weight: 400;
}

.auth-form {
  margin-bottom: 24px;
}

.form-group {
  margin-bottom: 24px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #2d3748;
  font-size: 14px;
  letter-spacing: 0.025em;
}

.form-group input {
  width: 100%;
  padding: 16px 20px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 16px;
  transition: all 0.2s ease;
  background: #ffffff;
  color: #2d3748;
}

.form-group input:focus {
  outline: none;
  border-color: #667eea;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  transform: translateY(-1px);
}

.form-group input::placeholder {
  color: #a0aec0;
}

.password-input {
  position: relative;
}

.password-toggle {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #a0aec0;
  cursor: pointer;
  padding: 8px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.password-toggle:hover {
  color: #667eea;
  background: rgba(102, 126, 234, 0.1);
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  cursor: pointer;
  font-size: 14px;
  color: #4a5568;
}

.checkbox-label input {
  display: none;
}

.checkmark {
  width: 20px;
  height: 20px;
  border: 2px solid #e2e8f0;
  border-radius: 6px;
  margin-right: 12px;
  position: relative;
  transition: all 0.2s ease;
  background: #ffffff;
}

.checkbox-label input:checked + .checkmark {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: #667eea;
}

.checkbox-label input:checked + .checkmark::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 12px;
  font-weight: bold;
}

.forgot-link {
  color: #667eea;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  transition: color 0.2s ease;
}

.forgot-link:hover {
  color: #764ba2;
}

.submit-btn {
  width: 100%;
  padding: 18px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
  letter-spacing: 0.025em;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 12px 28px rgba(102, 126, 234, 0.4);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.loading-spinner {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 1s ease-in-out infinite;
  margin-right: 8px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.auth-footer {
  text-align: center;
  padding-top: 24px;
  border-top: 1px solid #e2e8f0;
}

.auth-footer p {
  color: #718096;
  font-size: 14px;
  margin: 0;
}

.auth-footer a {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s ease;
}

.auth-footer a:hover {
  color: #764ba2;
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
  backdrop-filter: blur(4px);
}

.modal-content {
  background: white;
  border-radius: 20px;
  padding: 32px;
  max-width: 420px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.modal-header h3 {
  font-size: 24px;
  font-weight: 700;
  color: #1a202c;
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  font-size: 20px;
  color: #a0aec0;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.close-btn:hover {
  color: #667eea;
  background: rgba(102, 126, 234, 0.1);
}

.code-input {
  display: flex;
  gap: 12px;
}

.code-input input {
  flex: 1;
}

.send-code-btn {
  padding: 16px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.send-code-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
}

.send-code-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

/* 提示消息 */
.success-toast,
.error-toast {
  position: fixed;
  top: 24px;
  right: 24px;
  padding: 16px 24px;
  border-radius: 12px;
  color: white;
  font-weight: 600;
  z-index: 1001;
  display: flex;
  align-items: center;
  gap: 12px;
  animation: slideIn 0.3s ease;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.success-toast {
  background: linear-gradient(135deg, #48bb78, #38a169);
}

.error-toast {
  background: linear-gradient(135deg, #f56565, #e53e3e);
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
@media (max-width: 480px) {
  .auth-card {
    padding: 32px 24px;
  }
  
  .modal-content {
    padding: 24px;
  }
  
  .form-options {
    flex-direction: column;
    gap: 16px;
    align-items: flex-start;
  }
  
  .logo-icon {
    font-size: 40px;
  }
  
  .auth-header h2 {
    font-size: 28px;
  }
}
</style>