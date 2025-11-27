// utils/resumeUtils.js

// --- 工具函数：深度合并对象 ---
export function deepMerge(target, source) {
  const output = { ...target }

  if (target && typeof target === "object" && source && typeof source === "object") {
    for (const key in source) {
      if (source.hasOwnProperty(key)) {
        if (typeof source[key] === "object" && source[key] !== null && !Array.isArray(source[key])) {
          if (typeof output[key] === "object" && output[key] !== null && !Array.isArray(output[key])) {
            output[key] = deepMerge(output[key], source[key])
          } else {
            output[key] = deepMerge({}, source[key])
          }
        } else if (Array.isArray(source[key])) {
          output[key] = [...source[key]]
        } else {
          output[key] = source[key]
        }
      }
    }
  }
  return output
}

// --- 统一简历数据结构模板 ---
export const getDefaultResumeSchema = () => ({
  // 基本信息
  姓名: "",
  年龄: "",
  性别: "",
  手机: "",
  邮箱: "",
  意向岗位: "",
  期望行业: "",
  薪资要求: "",
  经验: "", // 从示例数据中提取

  // 技能
  技能: [], // Array of strings (从示例数据中提取)
  编程语言: [], // 用户要求
  框架: [], // 用户要求
  Web应用程序开发: "", // 用户要求
  数据处理与分析: "", // 用户要求
  数据科学与大数据技术: "", // 用户要求
  技能描述: "", // 用户要求

  // 证书
  证书: [], // Array of strings (从示例数据中提取)

  // 专业能力 (从示例数据中提取)
  专业能力: [], // Array of strings

  // 核心优势 (从示例数据中提取)
  核心优势: [], // Array of strings

  // 工作经历
  工作经历: [
    {
      公司: "",
      职位: "",
      工作时间: "", // 从示例数据中提取
      职责及业绩: [""], // 从示例数据中提取
      成果: [""], // 用户要求，可映射示例中的 '获奖情况'
      工作内容: [""], // 用户要求
    },
  ],

  // 教育背景
  学历: {
    学校: "", // 从示例数据中提取
    学位: "", // 从示例数据中提取
    专业: "", // 从示例数据中提取
    核心课程: [], // 从示例数据中提取 (示例中为 '课程')
    时间: "", // 用户要求
    学分绩点: "", // 用户要求
  },

  // 项目经历 (整合用户提供的 '项目经验' 和 '项目经历')
  项目经历: [
    {
      项目名称: "",
      时间: "",
      角色: "",
      职责与业绩: [""],
      项目描述: "",
      成员: [""],
      职位: "",
    },
  ],

  // 综合素质 (从示例数据中提取，用户要求为对象，但示例为数组，此处以示例为准)
  综合素质: [], // Array of strings

  // 语言能力 (用户要求为对象，示例数据中没有)
  语言能力: {
    法语: "",
    英语: "",
    普通话: "",
  },

  // 原始内容和错误信息 (用户要求)
  raw: "",
  error: "",
  exception: "",
})
