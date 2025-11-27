import { request, uploadFile, API_BASE_URL } from './index'

export default {
  // 生成简历
  generateResume: (text, token) => {
    const formData = new FormData()
    formData.append('text', text)
    
    return uploadFile('/Resume/api/generate_resume/', formData, token)
  },

  // 解析简历
  parseResume: (file, token) => {
    const formData = new FormData()
    formData.append('resume', file)
    
    return uploadFile('/Resume/ParseResumeView/', formData, token)
  },

  // 获取简历列表
  getResumeList: () => {
    return request('/Resume/GetResumeList/', {
      method: 'GET'
    })
  },

  // 删除简历
  deleteResume: (resumeId) => {
    return request(`/Resume/DeleteResume/${resumeId}/`, {
      method: 'DELETE'
    })
  },

  // 下载简历
  downloadResume: (url) => {
    return fetch(url, {
      method: 'GET'
    })
  },
   // 上传简历视图
   uploadResumeView: async (formData, token) => {
    const response = await fetch(`${API_BASE_URL}/Resume/UploadResumeView/`, {
      method: "POST",
      headers: {
        token: token,
      },
      body: formData,
    })

    if (!response.ok) {
      throw new Error("上传简历失败")
    }

    return await response.json()
  },
  // 获取简历内容列表
  getResumeView: async (token) => {
    const response = await fetch(`${API_BASE_URL}/Resume/getResumeView/`, {
      method: 'POST',
      headers: {
        'token': token
      }
    })
    if (!response.ok) {
      throw new Error('获取简历内容失败')
    }
    return await response.json()
  }
} 