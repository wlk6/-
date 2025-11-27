<template>
  <div class="auth-container">
    <div class="auth-background">
      <div class="auth-card">
        <div class="auth-header">
          <div class="logo-section">
            <div class="logo-icon">🤖</div>
            <h2>创建账户</h2>
          </div>
          <p>加入AI面试助手，开启您的职业之旅</p>
        </div>
        
        <form @submit.prevent="handleRegister" class="auth-form">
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
            <label for="phone">手机号</label>
            <input 
              type="tel" 
              id="phone" 
              v-model="form.phone" 
              placeholder="请输入手机号"
              pattern="[0-9]{11}"
              required
            />
          </div>
          
          <div class="form-group">
            <label for="email">邮箱地址</label>
            <input 
              type="email" 
              id="email" 
              v-model="form.email" 
              placeholder="请输入邮箱地址"
              required
            />
          </div>
          
          <div class="form-group">
            <label for="code">验证码</label>
            <div class="code-input">
              <input 
                type="text" 
                id="code" 
                v-model="form.code" 
                placeholder="请输入验证码"
                maxlength="6"
                required
              />
              <button 
                type="button" 
                class="send-code-btn"
                @click="sendCode"
                :disabled="codeCountdown > 0 || codeLoading"
              >
                {{ codeLoading ? '发送中...' : (codeCountdown > 0 ? `${codeCountdown}s` : '发送验证码') }}
              </button>
            </div>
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
          
          <div class="form-group">
            <label for="verify_password">确认密码</label>
            <div class="password-input">
              <input 
                :type="showVerifyPassword ? 'text' : 'password'" 
                id="verify_password" 
                v-model="form.verify_password" 
                placeholder="请再次输入密码"
                required
              />
              <button 
                type="button" 
                class="password-toggle"
                @click="showVerifyPassword = !showVerifyPassword"
              >
                <i :class="showVerifyPassword ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
              </button>
            </div>
          </div>
          
          <div class="password-strength" v-if="form.password">
            <div class="strength-bar">
              <div 
                class="strength-fill" 
                :class="passwordStrength.class"
                :style="{ width: passwordStrength.percentage + '%' }"
              ></div>
            </div>
            <span class="strength-text" :class="passwordStrength.class">
              {{ passwordStrength.text }}
            </span>
          </div>
          
          <div class="form-options">
            <label class="checkbox-label">
              <input type="checkbox" v-model="agreeTerms" required />
              <span class="checkmark"></span>
              我已阅读并同意
              <a href="#" @click.prevent="showTerms = true">服务条款</a>
              和
              <a href="#" @click.prevent="showPrivacy = true">隐私政策</a>
            </label>
          </div>
          
          <button type="submit" class="submit-btn" :disabled="loading || !agreeTerms">
            <span v-if="loading" class="loading-spinner"></span>
            {{ loading ? '注册中...' : '立即注册' }}
          </button>
        </form>
        
        <div class="auth-footer">
          <p>已有账户？ <a href="#" @click.prevent="goToLogin">立即登录</a></p>
        </div>
      </div>
    </div>
    
    <!-- 服务条款弹窗 -->
    <div v-if="showTerms" class="modal-overlay" @click="showTerms = false">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>服务条款</h3>
          <button class="close-btn" @click="showTerms = false">
            <i class="fa fa-times"></i>
          </button>
        </div>
        <div class="modal-body">
          <h4>1. 服务说明</h4>
          <p>AI面试助手是一个专业的模拟面试训练平台，为用户提供个性化的面试指导服务。</p>
          
          <h4>2. 用户责任</h4>
          <p>用户应确保提供的个人信息真实有效，并妥善保管账户信息。</p>
          
          <h4>3. 隐私保护</h4>
          <p>我们承诺保护用户隐私，不会泄露用户的个人信息。</p>
          
          <h4>4. 服务变更</h4>
          <p>我们保留随时修改或终止服务的权利，但会提前通知用户。</p>
        </div>
      </div>
    </div>
    
    <!-- 隐私政策弹窗 -->
    <div v-if="showPrivacy" class="modal-overlay" @click="showPrivacy = false">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>隐私政策</h3>
          <button class="close-btn" @click="showPrivacy = false">
            <i class="fa fa-times"></i>
          </button>
        </div>
        <div class="modal-body">
          <h4>1. 信息收集</h4>
          <p>我们收集您提供的注册信息，包括用户名、邮箱、手机号等。</p>
          
          <h4>2. 信息使用</h4>
          <p>收集的信息仅用于提供服务、改善用户体验和发送相关通知。</p>
          
          <h4>3. 信息保护</h4>
          <p>我们采用行业标准的安全措施保护您的个人信息。</p>
          
          <h4>4. 信息共享</h4>
          <p>我们不会向第三方出售、交易或转让您的个人信息。</p>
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
  </div>
</template>

<script>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/assets/api'

export default {
  name: 'RegisterView',
  setup() {
    const router = useRouter()
    
    // 表单数据
    const form = reactive({
      username: '',
      password: '',
      verify_password: '',
      phone: '',
      email: '',
      code: ''
    })
    
    // 状态管理
    const loading = ref(false)
    const showPassword = ref(false)
    const showVerifyPassword = ref(false)
    const agreeTerms = ref(false)
    const showTerms = ref(false)
    const showPrivacy = ref(false)
    const showSuccess = ref(false)
    const showError = ref(false)
    const successMessage = ref('')
    const errorMessage = ref('')
    const codeCountdown = ref(0)
    let codeTimer = null
    const codeLoading = ref(false)
    
    // 密码强度计算
    const passwordStrength = computed(() => {
      const password = form.password
      if (!password) return { class: '', text: '', percentage: 0 }
      
      let score = 0
      let feedback = []
      
      // 长度检查
      if (password.length >= 8) score += 25
      else feedback.push('密码长度至少8位')
      
      // 包含数字
      if (/\d/.test(password)) score += 25
      else feedback.push('包含数字')
      
      // 包含小写字母
      if (/[a-z]/.test(password)) score += 25
      else feedback.push('包含小写字母')
      
      // 包含大写字母
      if (/[A-Z]/.test(password)) score += 25
      else feedback.push('包含大写字母')
      
      // 包含特殊字符
      if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 25
      else feedback.push('包含特殊字符')
      
      if (score <= 25) {
        return { class: 'weak', text: '弱', percentage: score }
      } else if (score <= 50) {
        return { class: 'fair', text: '一般', percentage: score }
      } else if (score <= 75) {
        return { class: 'good', text: '良好', percentage: score }
      } else {
        return { class: 'strong', text: '强', percentage: score }
      }
    })
    
    // 注册处理
    const handleRegister = async () => {
      // 表单验证
      if (form.password !== form.verify_password) {
        showErrorMessage('两次输入的密码不一致')
        return
      }
      
      if (form.password.length < 6) {
        showErrorMessage('密码长度至少6位')
        return
      }
      
      loading.value = true
      try {
        await api.user.register(form)
        
        showSuccessMessage('注册成功！正在跳转到登录页面...')
        setTimeout(() => {
          router.push('/login')
        }, 2000)
      } catch (error) {
        showErrorMessage(error.message || '注册失败，请检查输入信息')
      } finally {
        loading.value = false
      }
    }
    
    // 发送验证码
    const sendCode = async () => {
      if (codeCountdown.value > 0 || codeLoading.value) return
      codeLoading.value = true
      try {
        await api.user.sendCode({ email: form.email })
        showSuccessMessage('验证码已发送到您的邮箱')
        startCodeCountdown() // 发送成功后启动倒计时
      } catch (error) {
        showErrorMessage(error.message || '发送验证码失败')
      } finally {
        codeLoading.value = false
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
    
    // 跳转到登录页面
    const goToLogin = () => {
      router.push('/login')
    }
    
    return {
      form,
      loading,
      showPassword,
      showVerifyPassword,
      agreeTerms,
      showTerms,
      showPrivacy,
      showSuccess,
      showError,
      successMessage,
      errorMessage,
      codeCountdown,
      passwordStrength,
      handleRegister,
      sendCode,
      goToLogin,
      onSlideVerifySuccess,
      codeLoading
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
  padding: 20px;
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
  max-width: 520px;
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

.code-input {
  display: flex;
  gap: 12px;
}

.code-input input {
  flex: 1;
}

.send-code-btn {
  padding: 16px 24px;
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
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

.send-code-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

.password-strength {
  margin-bottom: 24px;
}

.strength-bar {
  width: 100%;
  height: 8px;
  background: #e2e8f0;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
}

.strength-fill {
  height: 100%;
  transition: all 0.3s ease;
  border-radius: 4px;
}

.strength-fill.weak {
  background: linear-gradient(90deg, #fc8181, #f56565);
}

.strength-fill.fair {
  background: linear-gradient(90deg, #f6ad55, #ed8936);
}

.strength-fill.good {
  background: linear-gradient(90deg, #68d391, #48bb78);
}

.strength-fill.strong {
  background: linear-gradient(90deg, #4fd1c7, #38b2ac);
}

.strength-text {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.strength-text.weak { color: #f56565; }
.strength-text.fair { color: #ed8936; }
.strength-text.good { color: #48bb78; }
.strength-text.strong { color: #38b2ac; }

.form-options {
  margin-bottom: 32px;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  cursor: pointer;
  font-size: 14px;
  color: #4a5568;
  line-height: 1.6;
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
  margin-top: 2px;
  position: relative;
  transition: all 0.2s ease;
  flex-shrink: 0;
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

.checkbox-label a {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s ease;
}

.checkbox-label a:hover {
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
  max-width: 500px;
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

.modal-body h4 {
  font-size: 18px;
  font-weight: 600;
  color: #2d3748;
  margin: 24px 0 12px 0;
}

.modal-body h4:first-child {
  margin-top: 0;
}

.modal-body p {
  color: #4a5568;
  line-height: 1.6;
  margin-bottom: 16px;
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
  
  .code-input {
    flex-direction: column;
  }
  
  .send-code-btn {
    width: 100%;
  }
  
  .logo-icon {
    font-size: 40px;
  }
  
  .auth-header h2 {
    font-size: 28px;
  }
}
</style>