import { request, uploadFile } from './index'

export default {
  // 用户登录
  login: (data) => {
    return request('/User/LoginView/', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  },

  // 用户注册
  register: (data) => {
    return request('/User/RegisterView/', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  },

  // 发送验证码
  sendCode: (data) => {
    return request('/User/sendCodeView/', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  },

  // 找回密码
  forgotPassword: (data) => {
    return request('/User/alterPasswordView/', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  },

  // 获取用户信息
  getUserInfo: () => {
    return request('/User/getUserInfo/', {
      method: 'POST'
    })
  },

  // 更新用户信息
  updateUserInfo: (data) => {
    return request('/User/alterInformationView/', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  },

  // 退出登录
  logout: () => {
    return request('/User/LogoutView/', {
      method: 'POST'
    })
  },

  // 上传头像
  uploadAvatar: (formData) => {
    const token = localStorage.getItem('token')
    return uploadFile('/User/changeAvatarView/', formData, token)
  },

  // 修改密码
  changePassword: (data) => {
    return request('/User/alterPasswordView/', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }
} 