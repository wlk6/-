// api/prob.js
const API_BASE_URL = "http://121.43.121.208:8000" 

const getToken = () => {
  // 从本地存储获取token，实际应用中可能从Vuex/Pinia状态管理中获取
  return localStorage.getItem("token")
}

export default {
  /**
   * 获取题目列表
   * @param {Object} params - 查询参数
   * @param {string} [params.page] - 页码
   * @param {string} [params.role] - 角色 (e.g., 'python')
   * @param {string} [params.keyword] - 关键词
   * @param {string} [params.difficulty] - 难度 (e.g., 'medium')
   * @returns {Promise<Object>} 题目列表数据
   */
  async getQuestionList(params = {}) {
    const token = getToken()
    if (!token) {
      throw new Error("未找到认证令牌，请先登录。")
    }

    const query = new URLSearchParams()
    // 确保所有参数都被传递，即使是空字符串
    query.append("page", params.page || "1")
    query.append("role", params.role || "")
    query.append("keyword", params.keyword || "")
    query.append("difficulty", params.difficulty || "")
    query.append("random", "1")
    // 移除 type_choices
    // query.append("type_choices", params.type_choices || "")

    const url = `${API_BASE_URL}/Interview/getQuestionListView/?${query.toString()}`

    console.log("请求URL:", url) // 调试日志
    console.log("请求参数:", params) // 调试日志

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          token: `${token}`, // 注意这里的token头部名称，根据后端要求调整
        },
      })

      console.log("响应状态:", response.status) // 调试日志

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.msg || `获取题目列表失败: ${response.status}`)
      }

      const data = await response.json()
      console.log("响应数据:", data) // 调试日志
      return data
    } catch (error) {
      console.error("获取题目列表请求失败:", error)
      throw error
    }
  },

  /**
   * 提交答案和分析
   * @param {Object} data - 提交数据
   * @param {string} data.answer - 用户答案
   * @param {number} data.question_id - 题目ID
   * @returns {Promise<Object>} 提交结果和分析
   */
  async postAnswer(data) {
    const token = getToken()
    if (!token) {
      throw new Error("未找到认证令牌，请先登录。")
    }

    const url = `${API_BASE_URL}/Interview/postAnswerView/`

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token: `${token}`, // 注意这里的token头部名称，根据后端要求调整
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.msg || `提交答案失败: ${response.status}`)
      }
      return await response.json()
    } catch (error) {
      console.error("提交答案请求失败:", error)
      throw error
    }
  },
}
