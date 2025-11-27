 <template>
  <div class="ai-assistant-container">
    <div class="chat-header">
      <i class="fas fa-robot"></i>
      <span>AI助手</span>
    </div>
    <div class="chat-body" ref="chatBody">
      <div v-for="(msg, idx) in messages" :key="idx" :class="['chat-msg', msg.role]">
        <div class="msg-bubble">
          <span v-if="msg.role === 'ai'" class="ai-avatar"><i class="fas fa-robot"></i></span>
          <span v-if="msg.role === 'user'" class="user-avatar"><i class="fas fa-user"></i></span>
          <span class="msg-text">{{ msg.text }}</span>
        </div>
      </div>
      <div v-if="suggestedQuestions.length" class="suggested-questions">
        <span>你可能还想问：</span>
        <button v-for="(q, i) in suggestedQuestions" :key="i" @click="ask(q)">{{ q }}</button>
      </div>
    </div>
    <div class="chat-footer">
      <input v-model="input" @keyup.enter="send" placeholder="请输入你的问题..." />
      <button @click="send"><i class="fas fa-paper-plane"></i> 发送</button>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'

const input = ref('')
const messages = ref([
  { role: 'ai', text: '你好，我是AI助手，可以帮你解答面试和系统相关问题。请问有什么可以帮您？' }
])
const suggestedQuestions = ref(['自我介绍怎么说？', '如何上传简历？', '面试报告怎么看？'])
const chatBody = ref(null)

const aiAnswers = [
  // 面试相关
  {
    keywords: ['自我介绍', '介绍一下自己'],
    answer: '自我介绍时可以简明扼要地说出你的专业背景、核心技能和与岗位相关的亮点。比如：“我本科毕业于XX大学计算机专业，有3年Python开发经验，熟悉Django和Flask框架，参与过大型电商项目的后端开发。”',
    follow: ['如何突出自己的优势？', '面试官最关注什么？']
  },
  {
    keywords: ['谈薪', '薪资', '工资'],
    answer: '谈薪时建议先了解行业薪资水平，结合自身经验和能力提出合理期望。可以说：“根据我的经验和市场行情，我期望的薪资在XX-XX区间。”',
    follow: ['如果对方压价怎么办？', '什么时候谈薪最合适？']
  },
  {
    keywords: ['项目经验'],
    answer: '描述项目经验时要突出你的角色、主要贡献和项目成果。建议用STAR法（情境、任务、行动、结果）来阐述。',
    follow: ['STAR法是什么？', '如何量化项目成果？']
  },
  // 系统功能
  {
    keywords: ['上传简历', '怎么上传简历'],
    answer: '在“简历管理”页面，点击“上传简历”按钮，选择你的简历文件（支持PDF、Word），即可上传。',
    follow: ['简历支持哪些格式？', '上传后可以修改吗？']
  },
  {
    keywords: ['面试报告', '报告怎么看'],
    answer: '面试结束后，系统会自动生成面试报告。在“面试报告”页面可以查看详细的能力分析和建议。',
    follow: ['报告内容包括哪些？', '如何导出报告？']
  },
  {
    keywords: ['功能', '怎么用', '使用说明'],
    answer: '本系统支持简历上传、AI面试、能力分析、报告导出等功能。你可以在顶部导航栏切换各个功能页面。',
    follow: ['AI面试怎么玩？', '能力分析怎么生成？']
  }
]

function send() {
  if (!input.value.trim()) return
  const userMsg = input.value.trim()
  messages.value.push({ role: 'user', text: userMsg })
  input.value = ''
  nextTick(scrollToBottom)
  setTimeout(() => {
    const ai = getAiAnswer(userMsg)
    messages.value.push({ role: 'ai', text: ai.answer })
    suggestedQuestions.value = ai.follow
    nextTick(scrollToBottom)
  }, 600)
}

function ask(q) {
  input.value = q
  send()
}

function getAiAnswer(q) {
  const lower = q.toLowerCase()
  for (const item of aiAnswers) {
    if (item.keywords.some(k => lower.includes(k))) {
      return { answer: item.answer, follow: item.follow }
    }
  }
  // 默认兜底
  return {
    answer: '很抱歉，我暂时无法理解您的问题，但我可以帮您解答面试技巧或系统使用相关问题。',
    follow: ['自我介绍怎么说？', '如何上传简历？']
  }
}

function scrollToBottom() {
  if (chatBody.value) {
    chatBody.value.scrollTop = chatBody.value.scrollHeight
  }
}
</script>

<style scoped>
.ai-assistant-container {
  max-width: 480px;
  margin: 40px auto;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 32px rgba(102,126,234,0.08);
  display: flex;
  flex-direction: column;
  min-height: 600px;
  border: 1px solid #e2e8f0;
}
.chat-header {
  padding: 18px 24px;
  font-size: 20px;
  font-weight: 700;
  color: #667eea;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  gap: 10px;
}
.chat-body {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
  background: #f8faff;
  display: flex;
  flex-direction: column;
}
.chat-msg {
  display: flex;
  margin-bottom: 16px;
}
.chat-msg.user {
  justify-content: flex-end;
}
.chat-msg.ai {
  justify-content: flex-start;
}
.msg-bubble {
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: 80%;
}
.ai-avatar, .user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #e0e7ff;
  color: #667eea;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}
.user-avatar {
  background: #f3f4f6;
  color: #64748b;
}
.msg-text {
  background: #fff;
  border-radius: 12px;
  padding: 12px 16px;
  font-size: 15px;
  color: #374151;
  box-shadow: 0 2px 8px rgba(102,126,234,0.04);
  word-break: break-all;
}
.chat-msg.user .msg-text {
  background: #e0e7ff;
  color: #374151;
}
.suggested-questions {
  margin: 16px 0 0 0;
  color: #64748b;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.suggested-questions button {
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  padding: 6px 14px;
  color: #667eea;
  cursor: pointer;
  margin-right: 6px;
  transition: background 0.2s;
}
.suggested-questions button:hover {
  background: #e0e7ff;
}
.chat-footer {
  padding: 18px 24px;
  border-top: 1px solid #e2e8f0;
  display: flex;
  gap: 12px;
  background: #fff;
}
.chat-footer input {
  flex: 1;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 15px;
  outline: none;
  transition: border 0.2s;
}
.chat-footer input:focus {
  border-color: #667eea;
}
.chat-footer button {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0 18px;
  font-size: 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: background 0.2s;
}
.chat-footer button:hover {
  background: linear-gradient(135deg, #5a67d8, #6b46c1);
}
</style>