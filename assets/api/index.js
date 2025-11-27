import userApi from './user'
import resumeApi from './resume'
import probApi from './prob'
import interviewApi from './interview'

// 基础配置
export const API_BASE_URL = 'http://121.43.121.208:8000'

// 请求拦截器
export const request = async (url, options = {}) => {
  const token = localStorage.getItem('token')
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'token': `${token}` }),
      ...options.headers
    }
  }

  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers
    }
  }

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, config)
    const data = await response.json()
    
    if (!response.ok) {
      throw new Error(data.message || '请求失败')
    }
    
    return data
  } catch (error) {
    console.error('API请求错误:', error)
    throw error
  }
}

// 文件上传请求
export const uploadFile = async (url, formData, token = null) => {
  const headers = {}
  
  if (token) {
    headers['token'] = token
  }
  
  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'POST',
      headers,
      body: formData
    })
    
    const data = await response.json()
    
    if (!response.ok) {
      throw new Error(data.message || '上传失败')
    }
    
    return data
  } catch (error) {
    console.error('文件上传错误:', error)
    throw error
  }
} 

// 新增：面试相关API对象
const interview = {
  ...interviewApi,
  async getReportByInterview(interview_id, token) {
    return fetch(`${API_BASE_URL}/Interview/getReportByInterview/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'token': token
      },
      body: JSON.stringify({ interview_id })
    }).then(res => res.json())
  }
}

// 合并所有api对象，只保留一个export default
export default {
  user: userApi,
  resume: resumeApi,
  prob: probApi,
  interview,
} 