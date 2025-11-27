// 面试相关API
import { API_BASE_URL } from './index'

const interviewApi = {
  // 发起面试
  async startInterview(position) {
    const token = localStorage.getItem('token')
    const formData = new FormData()
    formData.append('position', position)
    const response = await fetch(`${API_BASE_URL}/Interview/start/`, {
      method: 'POST',
      headers: {
        'token': token
      },
      body: formData
    })
    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.message || '面试创建失败')
    }
    return data
  },
  // 上传面试视频（已废弃，使用uploadFullInterviewVideo）
  async uploadInterviewVideo({ videoBlob, interviewId, token }) {
    const formData = new FormData();
    formData.append('video', videoBlob, 'interview.webm');
    formData.append('interview_id', interviewId);
    const response = await fetch(`${API_BASE_URL}/Interview/upload_interview_video/`, {
      method: 'POST',
      headers: { 'token': token },
      body: formData
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || '视频上传失败');
    }
    return data;
  },
  // 上传单题视频
  async uploadAnswerVideo({ videoBlob, answerId, token }) {
    const formData = new FormData();
    formData.append('video', videoBlob, 'question.webm');
    formData.append('answer_id', answerId);
    const response = await fetch(`${API_BASE_URL}/Interview/uploadAnswerVideoView/`, {
      method: 'POST',
      headers: { 'token': token },
      body: formData
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || '单题视频上传失败');
    }
    return data;
  },
  // 情感分析请求
  async requestEmotionAnalysis({ answerId, token }) {
    const response = await fetch(`${API_BASE_URL}/Interview/EmotionAnalysisView/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'token': token
      },
      body: JSON.stringify({ answer_id: answerId })
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || '情感分析请求失败');
    }
    return data;
  },
  // 获取面试记录
  async getInterviewRecord() {
    const token = localStorage.getItem('token')
    const response = await fetch(`${API_BASE_URL}/User/getInterview/`, {
      method: 'POST',
      headers: { 'token': token }
    })
    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.msg || '获取面试记录失败')
    }
    return data
  },
  // 面试报告对比
  async reportCompare({ interview1, interview2 }) {
    const token = localStorage.getItem('token')
    const url = `/Interview/ReportCompareAPIView/?interview1=${interview1}&interview2=${interview2}`
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'GET',
      headers: { token }
    })
    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.msg || '对比失败')
    }
    return data
  },
  // 上传全程面试视频
  async uploadFullInterviewVideo(formData, token) {
    console.log('开始上传全程面试视频...');
    const response = await fetch(`${API_BASE_URL}/Interview/upload_interview_video/`, {
      method: 'POST',
      headers: { 'token': token },
      body: formData
    })
    
    console.log('全程视频上传响应状态:', response.status, response.statusText);
    
    const data = await response.json()
    console.log('全程视频上传响应数据:', data);
    
    // 202 Accepted 也是成功状态
    if (response.ok || response.status === 202) {
      return data
    } else {
      throw new Error(data.message || data.msg || '全程视频上传失败')
    }
  },
  
  // 获取面试报告
  async getReportByInterview(interviewId, token) {
    const response = await fetch(`${API_BASE_URL}/Interview/getReportByInterview/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'token': token
      },
      body: JSON.stringify({ interview_id: interviewId })
    })
    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.msg || '获取报告失败')
    }
    return data
  }
}

export default interviewApi 