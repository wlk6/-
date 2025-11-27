<template>
  <div class="question-card">
    <div class="card-header">
      <h4 class="question-content">
        {{ question.content }}
        <button @click="toggleReadQuestion" class="read-btn" title="朗读题目">
          <i :class="isReading ? 'fas fa-pause' : 'fas fa-volume-up'"></i>
        </button>
      </h4>
      <div class="question-meta">
        <span class="meta-item role-tag">{{ roleLabelMap[question.role] || question.role }}</span>
        <span class="meta-item difficulty-tag" :class="getDifficultyClass(question.difficulty)">
          {{ difficultyLabelMap[question.difficulty] || question.difficulty }}
        </span>
        <span class="meta-item time-tag">
          <i class="fas fa-clock"></i>
          {{ question.suggested_answer_time }} 分钟
        </span>
        <span v-if="question.question_type" class="meta-item type-tag">
          {{ typeLabelMap[question.question_type] || question.question_type }}
        </span>
      </div>
    </div>
    <div class="card-body">
      <div v-if="parsedKeyPoints.length" class="section key-points-section">
        <h5 class="section-title">
          <i class="fas fa-lightbulb"></i>
          关键点
        </h5>
        <ul class="key-points-list">
          <li v-for="(point, index) in parsedKeyPoints" :key="index">{{ point }}</li>
        </ul>
      </div>

      <div v-if="question.reference_answer" class="section reference-answer-section">
        <h5 class="section-title">
          <i class="fas fa-book-open"></i>
          参考答案
          <button @click="toggleReferenceAnswer" class="toggle-btn">
            {{ showReference ? '隐藏' : '显示' }}
          </button>
        </h5>
        <transition name="fade-slide-down">
          <div v-if="showReference" class="answer-content">
            <pre v-html="highlightCode(question.reference_answer)"></pre>
          </div>
        </transition>
      </div>

      <div class="section answer-input-section">
        <h5 class="section-title">
          <i class="fas fa-pencil-alt"></i>
          我的答案
        </h5>
        <div class="textarea-with-voice">
          <textarea
            v-model="userAnswer"
            placeholder="在这里输入您的答案，或点击麦克风图标进行语音输入..."
            class="answer-textarea"
            rows="8"
          ></textarea>
          <button @click="toggleVoiceInput" class="voice-input-btn" :class="{ 'active': isListening }" title="语音输入">
            <i :class="isListening ? 'fas fa-microphone-alt-slash' : 'fas fa-microphone-alt'"></i>
          </button>
        </div>
        <button
          class="submit-answer-btn"
          :disabled="isSubmitting || !userAnswer.trim()"
          @click="submitAnswer"
        >
          {{ isSubmitting ? '提交中...' : '提交答案' }}
        </button>
      </div>

      <transition name="fade-in">
        <div v-if="feedback" class="section feedback-section">
          <h5 class="section-title feedback-title">
            <i class="fas fa-comment-dots"></i>
            答案分析
            <button @click="toggleReadFeedback" class="read-btn" title="朗读分析">
              <i :class="isFeedbackReading ? 'fas fa-pause' : 'fas fa-volume-up'"></i>
            </button>
            <button @click="toggleFeedbackCollapse" class="collapse-btn">
              {{ feedbackCollapsed ? '展开分析' : '收起分析' }}
            </button>
          </h5>
          <transition name="fade-slide-down">
            <div v-if="!feedbackCollapsed" class="feedback-content" style="white-space: pre-line; font-family: inherit;" v-html="stripMarkdown(feedback)"></div>
          </transition>
        </div>
      </transition>
    </div>
    <transition name="fade-in">
      <div v-if="readingLoading" class="reading-loading-modal">
        <div class="modal-content">
          <span class="loading-spinner"></span>
          正在朗读题目...
        </div>
      </div>
    </transition>
    <transition name="fade-in">
      <div v-if="isSubmitting" class="answer-loading-modal">
        <div class="modal-content">
          <span class="loading-spinner"></span>
          正在获取答案分析...
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps({
  question: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(['submit-answer']);

const userAnswer = ref('');
const showReference = ref(false);
const feedback = ref('');
const isSubmitting = ref(false);
const isListening = ref(false); // 语音输入状态

let recognition = null; // Web Speech API 语音识别实例
let synth = null; // Web Speech API 语音合成实例

// 计算属性解析 key_points 字符串
const parsedKeyPoints = computed(() => {
  try {
    // 尝试解析为数组，如果失败则返回空数组
    const points = JSON.parse(props.question.key_points.replace(/'/g, '"'));
    return Array.isArray(points) ? points : [];
  } catch (e) {
    console.warn('解析 key_points 失败:', e);
    return [];
  }
});

const getDifficultyClass = (difficulty) => {
  switch (difficulty) {
    case 'easy':
      return 'difficulty-easy';
    case 'medium':
      return 'difficulty-medium';
    case 'hard':
      return 'difficulty-hard';
    default:
      return '';
  }
};

const toggleReferenceAnswer = () => {
  showReference.value = !showReference.value;
};

const submitAnswer = () => {
  if (!userAnswer.value.trim()) {
    alert('请输入您的答案！');
    return;
  }
  isSubmitting.value = true;
  emit('submit-answer', {
    question_id: props.question.question_id,
    answer: userAnswer.value,
    onFeedback: (data) => {
      feedback.value = data;
      isSubmitting.value = false;
    }
  });
};

// 格式化反馈内容，将换行符转换为 <br>，并简单处理Markdown列表
const formatFeedback = (text) => {
  if (!text) return '';
  let formattedText = text.replace(/\n/g, '<br>');
  // 简单处理Markdown列表，例如 "- item" 转换为 <li>
  formattedText = formattedText.replace(/<br>- /g, '<br><li>');
  formattedText = formattedText.replace(/<br>\d+\. /g, '<br><li>');
  return formattedText;
};

// 简单的代码高亮（增强版，但仍建议使用专业库如 highlight.js）
const highlightCode = (text) => {
  if (!text) return '';
  // 匹配 ```lang ... ``` 块
  return text.replace(/```(\w+)?\n([\s\S]*?)\n```/g, (match, lang, code) => {
    const languageClass = lang ? `language-${lang}` : '';
    // 简单的关键字高亮示例 (仅为演示，实际需要更复杂的语法解析)
    let highlightedCode = code
      .replace(/(\b(function|class|const|let|var|if|else|for|while|return|import|export|new|this|await|async)\b)/g, '<span class="code-keyword">$1</span>')
      .replace(/(\b(true|false|null|undefined)\b)/g, '<span class="code-boolean">$1</span>')
      .replace(/(".*?"|'.*?')/g, '<span class="code-string">$1</span>')
      .replace(/(\b\d+(\.\d+)?\b)/g, '<span class="code-number">$1</span>')
      .replace(/(\/\/.*|\/\*[\s\S]*?\*\/)/g, '<span class="code-comment">$1</span>');

    return `<pre class="code-block ${languageClass}"><code class="${languageClass}">${highlightedCode}</code></pre>`;
  });
};

function stripMarkdown(text) {
  if (!text) return '';
  // 处理代码块
  let codeBlocks = [];
  let t = text.replace(/```[a-zA-Z]*\n([\s\S]*?)\n```/g, (match, code) => {
    codeBlocks.push(code);
    return `[[CODE_BLOCK_${codeBlocks.length - 1}]]`;
  });
  // 去除加粗、标题、列表等
  t = t.replace(/\*\*(.*?)\*\*/g, '$1'); // 加粗
  t = t.replace(/^#+\s?(.*)$/gm, '$1'); // 标题
  t = t.replace(/^\s*[-*+]\s+/gm, ''); // 无序列表
  t = t.replace(/^\s*\d+\.\s+/gm, ''); // 有序列表
  // 其它 markdown 可按需扩展
  // 恢复代码块
  t = t.replace(/\[\[CODE_BLOCK_(\d+)\]\]/g, (m, idx) => `
<pre class='custom-code-block'>${codeBlocks[idx]}</pre>
`);
  return t;
}

// --- 语音输入 (Speech Recognition) ---
const initSpeechRecognition = () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false; // 每次只识别一次
    recognition.interimResults = false; // 不返回临时结果
    recognition.lang = 'zh-CN'; // 设置语言为中文

    recognition.onstart = () => {
      isListening.value = true;
      console.log('语音识别已启动...');
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      userAnswer.value += (userAnswer.value ? ' ' : '') + transcript;
      console.log('识别结果:', transcript);
    };

    recognition.onend = () => {
      isListening.value = false;
      console.log('语音识别已停止。');
    };

    recognition.onerror = (event) => {
      isListening.value = false;
      console.error('语音识别错误:', event.error);
      alert(`语音识别出错: ${event.error}. 请检查麦克风权限。`);
    };
  } else {
    console.warn('您的浏览器不支持 Web Speech API 语音识别。');
    alert('您的浏览器不支持语音输入功能。请尝试使用 Chrome 浏览器。');
  }
};

const toggleVoiceInput = () => {
  if (!recognition) {
    initSpeechRecognition();
    if (!recognition) return; // 如果初始化失败，则退出
  }

  if (isListening.value) {
    recognition.stop();
  } else {
    userAnswer.value = ''; // 清空之前的输入
    recognition.start();
  }
};

// --- 语音输出 (Speech Synthesis) ---
const initSpeechSynthesis = () => {
  if ('speechSynthesis' in window) {
    synth = window.speechSynthesis;
  } else {
    console.warn('您的浏览器不支持 Web Speech API 语音合成。');
    // alert('您的浏览器不支持语音朗读功能。'); // 不弹窗，静默失败
  }
};

const speakText = (text) => {
  if (synth && text) {
    // 停止当前正在进行的朗读
    if (synth.speaking) {
      synth.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN'; // 设置语言为中文

    // 尝试获取一个中文语音，如果没有则使用默认
    const voices = synth.getVoices();
    const chineseVoice = voices.find(voice => voice.lang === 'zh-CN' || voice.lang === 'zh_CN');
    if (chineseVoice) {
      utterance.voice = chineseVoice;
    }

    synth.speak(utterance);
  }
};

const readQuestion = () => {
  speakText(props.question.content);
};

const readFeedback = () => {
  if (!feedback.value) return;
  // 朗读处理后的纯文本
  const plainText = stripMarkdown(feedback.value);
  if (!plainText) return;
  if (!synth) synth = window.speechSynthesis;
  if (synth.speaking) synth.cancel();
  const utter = new window.SpeechSynthesisUtterance(plainText);
  utter.rate = 1;
  synth.speak(utter);
};

// 朗读按钮
const isReading = ref(false);
const readingLoading = ref(false);
const roleLabelMap = {
  python: 'Python工程师',
  java: 'Java工程师',
  frontend: '前端',
  devops: '运维',
  test: '测试',
  product: '产品',
};
const difficultyLabelMap = {
  low: '低',
  medium: '中',
  high: '高',
};
const typeLabelMap = {
  theory: '理论概念',
  application: '应用',
};
// 朗读切换
const toggleReadQuestion = () => {
  if (!isReading.value) {
    startReadQuestion();
  } else {
    stopReadQuestion();
  }
};
// 朗读实现
let utter = null;
const startReadQuestion = () => {
  if (!props.question.content) return;
  if (!window.speechSynthesis) {
    alert('当前浏览器不支持语音朗读');
    return;
  }
  readingLoading.value = true;
  isReading.value = true;
  utter = new window.SpeechSynthesisUtterance(props.question.content);
  utter.lang = 'zh-CN';
  utter.rate = 1;
  utter.onend = () => {
    isReading.value = false;
    readingLoading.value = false;
  };
  utter.onerror = () => {
    isReading.value = false;
    readingLoading.value = false;
  };
  window.speechSynthesis.speak(utter);
  setTimeout(() => { readingLoading.value = false; }, 800); // 最多0.8s后关闭loading
};
const stopReadQuestion = () => {
  if (window.speechSynthesis && isReading.value) {
    window.speechSynthesis.cancel();
    isReading.value = false;
    readingLoading.value = false;
  }
};

// 答案分析区域
const feedbackCollapsed = ref(true);
const isFeedbackReading = ref(false);
let feedbackUtter = null;
const toggleFeedbackCollapse = () => {
  feedbackCollapsed.value = !feedbackCollapsed.value;
};
function toggleReadFeedback() {
  if (isFeedbackReading.value) {
    if (synth && synth.speaking) synth.cancel();
    isFeedbackReading.value = false;
  } else {
    isFeedbackReading.value = true;
    readFeedback();
    setTimeout(() => {
      isFeedbackReading.value = false;
    }, Math.max(2000, (stripMarkdown(feedback.value).length / 6) * 1000));
  }
}
const startReadFeedback = () => {
  if (!feedback.value) return;
  if (!window.speechSynthesis) {
    alert('当前浏览器不支持语音朗读');
    return;
  }
  isFeedbackReading.value = true;
  feedbackUtter = new window.SpeechSynthesisUtterance(feedback.value.replace(/<[^>]+>/g, ''));
  feedbackUtter.lang = 'zh-CN';
  feedbackUtter.rate = 1;
  feedbackUtter.onend = () => { isFeedbackReading.value = false; };
  feedbackUtter.onerror = () => { isFeedbackReading.value = false; };
  window.speechSynthesis.speak(feedbackUtter);
};
const stopReadFeedback = () => {
  if (window.speechSynthesis && isFeedbackReading.value) {
    window.speechSynthesis.cancel();
    isFeedbackReading.value = false;
  }
};

onMounted(() => {
  initSpeechSynthesis(); // 初始化语音合成
  // 语音识别在点击时才初始化，以避免请求麦克风权限过早
});

onBeforeUnmount(() => {
  // 组件卸载前停止语音识别和合成
  if (recognition && isListening.value) {
    recognition.stop();
  }
  if (synth && synth.speaking) {
    synth.cancel();
  }
});
</script>

<style scoped>
.question-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 28px; /* 更圆润的边角 */
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.08), 0 8px 20px rgba(0, 0, 0, 0.04);
  overflow: hidden;
  border: 1px solid rgba(226, 232, 240, 0.6);
  backdrop-filter: blur(15px);
  transition: all 0.4s ease;
  animation: fadeInScale 0.6s ease-out forwards; /* 入场动画 */
}

.question-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.12), 0 10px 25px rgba(0, 0, 0, 0.06);
}

.card-header {
  padding: 32px;
  border-bottom: 1px solid rgba(241, 245, 249, 0.8);
  background: linear-gradient(135deg, #f0f4ff, #e0e7ff);
}

.question-content {
  font-size: 1.6rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 20px 0;
  line-height: 1.5;
  display: flex;
  align-items: center;
  gap: 15px;
}

.read-btn {
  background: none;
  border: none;
  color: #6a82fb;
  font-size: 1.2rem;
  cursor: pointer;
  transition: color 0.2s ease, transform 0.2s ease;
  padding: 5px;
  border-radius: 50%;
}

.read-btn:hover {
  color: #8b5cf6;
  transform: scale(1.1);
}

.question-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.meta-item {
  padding: 8px 16px;
  border-radius: 25px; /* 更圆润的标签 */
  font-size: 0.9rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.role-tag {
  background: #e0e7ff;
  color: #4338ca;
}

.difficulty-tag {
  color: #6a82fb;
}

.difficulty-easy {
  background: linear-gradient(135deg, #48bb78, #38a169); /* 绿色渐变 */
}

.difficulty-medium {
  background: linear-gradient(135deg, #f6ad55, #ed8936); /* 橙色渐变 */
}

.difficulty-hard {
  background: linear-gradient(135deg, #ef4444, #dc2626); /* 红色渐变 */
}

.time-tag {
  background: #f1f5f9;
  color: #64748b;
}

.time-tag i {
  color: #6a82fb;
}

.type-tag {
  background: linear-gradient(135deg, #fbc2eb, #a6c1ee);
  color: #7c3aed;
}

.card-body {
  padding: 32px;
}

.section {
  margin-bottom: 32px;
}

.section:last-child {
  margin-bottom: 0;
}

.section-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #374151;
  margin: 0 0 20px 0;
  padding-bottom: 10px;
  border-bottom: 2px solid #e0e7ff;
  display: flex;
  align-items: center;
  gap: 10px;
}

.section-title i {
  color: #6a82fb;
  font-size: 1.25rem;
}

.key-points-list {
  list-style: none;
  padding: 0;
  margin: 0;
  background: #f8fafc;
  border-radius: 16px;
  padding: 20px;
  border: 1px solid #e2e8f0;
}

.key-points-list li {
  margin-bottom: 10px;
  color: #475569;
  line-height: 1.6;
  position: relative;
  padding-left: 25px;
}

.key-points-list li::before {
  content: '•';
  color: #6a82fb;
  font-size: 1.4em;
  position: absolute;
  left: 0;
  top: 0;
  line-height: 1.6;
}

.toggle-btn {
  background: #6a82fb;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-left: auto;
  box-shadow: 0 2px 8px rgba(106, 130, 251, 0.2);
}

.toggle-btn:hover {
  background: #8b5cf6;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(106, 130, 251, 0.3);
}

.answer-content {
  background: #f8fafc;
  border-radius: 16px;
  padding: 20px;
  border: 1px solid #e2e8f0;
  max-height: 400px; /* 增加最大高度 */
  overflow-y: auto;
  font-size: 1rem;
  line-height: 1.7;
  color: #374151;
}

.answer-content pre {
  background: #1e293b; /* 深色背景 */
  color: #e2e8f0; /* 浅色文字 */
  padding: 15px;
  border-radius: 10px;
  overflow-x: auto;
  white-space: pre-wrap;
  word-break: break-all;
  font-family: 'Fira Code', 'Cascadia Code', monospace; /* 编程字体 */
  font-size: 0.95em;
  line-height: 1.5;
}

/* 代码高亮样式 */
.code-keyword { color: #8be9fd; } /* 青色 */
.code-boolean { color: #ff79c6; } /* 粉色 */
.code-string { color: #f1fa8c; } /* 黄色 */
.code-number { color: #bd93f9; } /* 紫色 */
.code-comment { color: #6272a4; font-style: italic; } /* 灰色斜体 */


.textarea-with-voice {
  position: relative;
  margin-bottom: 20px;
}

.answer-textarea {
  width: 100%;
  padding: 15px 20px;
  padding-right: 60px; /* 为麦克风按钮留出空间 */
  border: 1.5px solid #e5e7eb;
  border-radius: 16px;
  font-size: 1.05rem;
  background: white;
  color: #374151;
  transition: border-color 0.2s, box-shadow 0.2s;
  resize: vertical;
  min-height: 120px;
}

.answer-textarea:focus {
  outline: none;
  border-color: #6a82fb;
  box-shadow: 0 0 0 4px rgba(106, 130, 251, 0.15);
}

.voice-input-btn {
  position: absolute;
  right: 15px;
  top: 15px;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  color: #64748b;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.voice-input-btn:hover {
  background: #e2e8f0;
  color: #475569;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.voice-input-btn.active {
  background: linear-gradient(135deg, #ef4444, #dc2626); /* 录音中变为红色 */
  color: white;
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
  animation: pulse 1.2s infinite; /* 脉冲动画 */
}

@keyframes pulse {
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.8; }
  100% { transform: scale(1); opacity: 1; }
}

.btn-submit {
  background: linear-gradient(135deg, #10b981, #059669); /* 绿色渐变 */
  color: white;
  padding: 15px 30px;
  border-radius: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 10px;
  border: none;
  font-size: 1.05rem;
  justify-content: center;
  width: 100%; /* 宽度占满 */
  box-shadow: 0 5px 15px rgba(16, 185, 129, 0.3);
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(16, 185, 129, 0.4);
}

.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  background: #cbd5e0;
  box-shadow: none;
  transform: none;
}

.feedback-section {
  background: linear-gradient(135deg, rgba(236, 252, 241, 0.9), rgba(255, 255, 255, 0.9));
  border: 1px solid #a7f3d0;
  border-radius: 16px;
  padding: 25px;
  animation: fadeIn 0.6s ease-out forwards;
}

.feedback-title {
  color: #065f46;
  border-bottom-color: #a7f3d0;
}

.feedback-title i {
  color: #065f46;
}

.feedback-content {
  color: #10b981;
  line-height: 1.8;
  font-size: 1rem;
}

.feedback-content br {
  margin-bottom: 0.6em; /* 增加行间距 */
}

.feedback-content ul, .feedback-content ol {
  margin-top: 1.2em;
  margin-bottom: 1.2em;
  padding-left: 25px;
}

.feedback-content li {
  margin-bottom: 0.6em;
}

/* Small loading spinner for buttons */
.loading-spinner-small {
  width: 20px;
  height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 1s ease-in-out infinite;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes fadeInScale {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.fade-slide-down-enter-active,
.fade-slide-down-leave-active {
  transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94); /* 更平滑的动画 */
  overflow: hidden;
}

.fade-slide-down-enter-from,
.fade-slide-down-leave-to {
  opacity: 0;
  max-height: 0;
  transform: translateY(-20px);
}

.fade-slide-down-enter-to,
.fade-slide-down-leave-from {
  opacity: 1;
  max-height: 600px; /* 确保能容纳内容 */
  transform: translateY(0);
}

/* 动画弹框样式 */
.reading-loading-modal,
.answer-loading-modal {
  position: fixed;
  z-index: 9999;
  left: 0; top: 0; right: 0; bottom: 0;
  background: rgba(60, 60, 80, 0.18);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s;
}
.reading-loading-modal .modal-content,
.answer-loading-modal .modal-content {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 8px 32px rgba(80, 100, 180, 0.18);
  padding: 36px 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 1.2rem;
  color: #6a82fb;
  font-weight: 600;
}
.loading-spinner {
  width: 36px;
  height: 36px;
  border: 4px solid #e0e7ff;
  border-top: 4px solid #6a82fb;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 18px;
}
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 展开/折叠按钮美化 */
.collapse-btn {
  margin-left: 18px;
  padding: 4px 18px;
  border: none;
  border-radius: 16px;
  background: linear-gradient(90deg, #e0e7ff 0%, #f8faff 100%);
  color: #6a82fb;
  font-weight: 600;
  font-size: 0.98rem;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(106,130,251,0.08);
  transition: background 0.2s, color 0.2s, box-shadow 0.2s;
}
.collapse-btn:hover {
  background: linear-gradient(90deg, #6a82fb 0%, #a1c4fd 100%);
  color: #fff;
  box-shadow: 0 4px 16px rgba(106,130,251,0.18);
}

.submit-answer-btn {
  margin-top: 16px;
  background: linear-gradient(90deg, #3498db 0%, #2ecc71 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 10px 22px;
  font-size: 15px;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(52,152,219,0.12);
  cursor: pointer;
  transition: background 0.2s, box-shadow 0.2s;
}
.submit-answer-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.custom-code-block {
  background: #f7f7f7;
  border-radius: 6px;
  padding: 10px 16px;
  font-family: 'Fira Mono', 'Consolas', 'Menlo', monospace;
  font-size: 15px;
  margin: 8px 0;
  overflow-x: auto;
}

@media (max-width: 768px) {
  .card-header, .card-body {
    padding: 24px;
  }
  .question-content {
    font-size: 1.4rem;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  .question-meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  .meta-item {
    width: auto; /* 适应内容 */
  }
  .section-title {
    font-size: 1.1rem;
  }
  .answer-textarea {
    padding-right: 15px; /* 调整内边距 */
  }
  .voice-input-btn {
    right: 10px;
    top: 10px;
    width: 35px;
    height: 35px;
    font-size: 1rem;
  }
}
</style>
