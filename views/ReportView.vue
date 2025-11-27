<template>
  <div class="report-page-container">
    <!-- Background decorations -->
    <div class="bg-shape bg-shape-1"></div>
    <div class="bg-shape bg-shape-2"></div>
    <div class="bg-shape bg-shape-3"></div>

    <button v-if="reportData" class="export-pdf-btn" @click="exportPdf">导出PDF</button>

    <section v-if="reportData" class="report-content-card" ref="reportContent">
      <div class="back-button-wrapper">
        <button @click="goBack" class="back-button">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          <span>返回</span>
        </button>
      </div>

      <h2 class="report-title">AI面试评测报告</h2>

      <div class="score-radar-section">
        <div class="score-circle-card">
          <svg width="180" height="180" viewBox="0 0 180 180">
            <defs>
              <linearGradient id="scoreGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#3498DB" />
                <stop offset="100%" stop-color="#2ECC71" />
              </linearGradient>
              <filter id="score-shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="rgba(52, 152, 219, 0.2)" flood-opacity="0.2" />
              </filter>
            </defs>
            <circle cx="90" cy="90" r="80" stroke="#EBEBEB" stroke-width="16" fill="none" />
            <circle cx="90" cy="90" r="80" :stroke="'url(#scoreGradient)'" stroke-width="16" fill="none"
              :stroke-dasharray="Math.PI * 2 * 80"
              :stroke-dashoffset="Math.PI * 2 * 80 * (1 - (reportData.overall_score || 0) / 100)" stroke-linecap="round"
              transform="rotate(-90 90 90)"
              style="transition: stroke-dashoffset 0.8s cubic-bezier(.4,2,.6,1); filter: url(#score-shadow);" />
            <text x="90" y="92" text-anchor="middle" dominant-baseline="middle" font-size="52" fill="#2C3E50"
              font-weight="bold">{{ reportData.overall_score || 0 }}</text>
            <text x="90" y="120" text-anchor="middle" dominant-baseline="middle" font-size="22" fill="#999999"
              font-weight="bold">分</text>
          </svg>
          <div class="score-label">总体得分</div>
        </div>
        <div class="radar-chart-wrapper">
          <RadarChart :radarData="reportData.radar_data || {}" :maxScore="10" :size="280" />
          <div class="radar-tip">能力分数分布</div>
        </div>
      </div>

      <div class="adv-weak-section">
        <div class="adv-card">
          <h3><span class="adv-icon">👍</span> 优势</h3>
          <ul class="adv-list">
            <template v-if="reportData.strengths && reportData.strengths.length > 0">
              <li v-for="s in reportData.strengths" :key="s"><span class="dot dot-green"></span>{{ s }}</li>
            </template>
            <template v-else>
              <li style="color:#999;font-style:italic;">暂无明显优势，进步空间很大，继续加油！</li>
            </template>
          </ul>
        </div>
        <div class="weak-card">
          <h3><span class="weak-icon">⚡</span> 待提升</h3>
          <ul class="weak-list">
            <li v-for="w in reportData.weaknesses || []" :key="w"><span class="dot dot-red"></span>{{ w }}</li>
          </ul>
        </div>
      </div>

      <div class="section-card">
        <h3>关键问题表现</h3>
        <div v-for="(q, idx) in reportData.questionDetails || []" :key="idx" class="question-block">
          <div class="question-title">Q{{ idx + 1 }}：{{ q.question }}</div>
          <div class="score-table-wrap" v-if="q.scores">
            <table class="score-table">
              <thead>
                <tr>
                  <th v-for="(score, key) in q.scores || {}" :key="key">{{ key }}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td v-for="(score, key) in q.scores || {}" :key="key">
                    <span :class="['score-chip', getScoreChipClass(score)]">{{ score }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="question-feedback"><span class="feedback-label">反馈：</span>{{ q.feedback }}</div>
        </div>
      </div>

      <div class="analysis-section">
        <div class="section-card analysis-card">
          <h3>音频分析</h3>
          <div class="audio-metrics audio-metrics-zh" v-if="reportData.audio_analysis">
            <div v-for="(val, key) in reportData.audio_analysis" :key="key" class="metric-item metric-item-zh">
              <span class="metric-key">{{ getAudioKeyLabel(key) }}</span>
              <span class="metric-value">{{ val }}<span v-if="getAudioUnit(key)"> {{ getAudioUnit(key) }}</span></span>
            </div>
          </div>
          <div v-if="audioAdvice" class="analysis-advice"><span class="advice-label">建议：</span>{{ audioAdvice.join(' ') }}</div>
        </div>
        <div class="section-card analysis-card">
          <h3>视频分析</h3>
          <div class="audio-metrics audio-metrics-zh" v-if="filteredVideoAnalysis && Object.keys(filteredVideoAnalysis).length">
            <div v-for="(val, key) in filteredVideoAnalysis" :key="key" class="metric-item metric-item-zh">
              <span class="metric-key">{{ getVideoKeyLabel(key) }}</span>
              <span class="metric-value">{{ val }}<span v-if="getVideoUnit(key)">%</span></span>
            </div>
          </div>
          <div v-if="videoAdvice" class="analysis-advice"><span class="advice-label">建议：</span>{{ videoAdvice.join(' ') }}</div>
        </div>
      </div>

      <div class="section-card lp-section" v-if="reportData.learning_paths">
        <h3>个性化提升建议</h3>
        <div class="lp-row-wrapper">
          <div class="lp-card" v-for="(paths, key) in reportData.learning_paths || {}" :key="key">
            <div class="lp-title">
              <span class="lp-icon">🌟</span>
              <span class="lp-key">{{ key }}</span>
            </div>
            <ul class="lp-list">
              <li v-for="item in paths || []" :key="item.name">
                <a :href="item.url" target="_blank" rel="noopener noreferrer">{{ item.name }}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
    <section v-else class="report-content-card no-data-card">
      <div class="no-data-message">暂无报告数据</div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router'; // Assuming vue-router is used for navigation
import RadarChart from '@/components/RadarChart.vue'; // Adjust path as needed
import html2pdf from 'html2pdf.js';

const reportData = ref(null);
const router = useRouter();
const reportContent = ref(null);

// Mock report data (same as before, as per user's request to not change data logic)
const staticReportData = {
  "overall_score": 85,
  "radar_data": {
    "knowledge": 82,
    "match": 78,
    "clarity": 90,
    "structure": 85,
    "innovation": 75,
    "adaptability": 80
  },
  "strengths": [
    "专业知识扎实",
    "语言表达清晰流畅",
    "逻辑结构严谨"
  ],
  "weaknesses": [
    "创新能力需提升",
    "应变抗压能力不足",
    "肢体语言表现力弱"
  ],
  "questionDetails": [
    {
      "question": "请介绍你的项目经验",
      "scores": {
        "knowledge": 8.5,
        "match": 9.0,
        "clarity": 9.0,
        "structure": 8.5,
        "innovation": 7.0,
        "adaptability": 8.0
      },
      "feedback": "项目描述需增加具体贡献细节和创新点说明"
    },
    {
      "question": "遇到技术难题如何解决",
      "scores": {
        "knowledge": 8.0,
        "match": 7.5,
        "clarity": 9.0,
        "structure": 8.0,
        "innovation": 7.5,
        "adaptability": 7.0
      },
      "feedback": "解决方案可增加替代方案设计体现应变能力"
    }
  ],
  "audio_analysis": {
    "metrics": {
      "pace": 5.4,
      "tone": 10,
      "clarity": 9.3,
      "duration": 232.7,
      "pitchMean": 1135.89,
      "speechRate": 0.22,
      "fillerWordsCount": 0
    },
    "emotion_summary": {
      "neutral": 99.91,
      "happy": 0.04,
      "surprised": 0.02
    },
    "recommendations": "调整语速至3.5字/秒"
  },
  "video_analysis": {
    "metrics": {
      "eye_contact_rate": 99.1,
      "smile_rate": 0.0,
      "gesture_rate": 0.3,
      "head_stability": 8.3,
      "video_duration": 232.6
    },
    "emotion_summary": {
      "neutral": 27.03,
      "angry": 31.17,
      "fear": 18.57,
      "surprise": 14.26
    },
    "recommendations": "增加自然手势和表情变化"
  },
  "learning_paths": {
    "innovation": [
      {
        "name": "创新思维训练课程",
        "url": "https://learn.xyz/innovation-course"
      },
      {
        "name": "设计思维实战指南",
        "url": "https://learn.xyz/design-thinking"
      }
    ],
    "adaptability": [
      {
        "name": "压力情境模拟训练",
        "url": "https://learn.xyz/stress-management"
      },
      {
        "name": "敏捷决策工作坊",
        "url": "https://learn.xyz/agile-decision"
      }
    ],
    "body_language": [
      {
        "name": "职场肢体语言大师课",
        "url": "https://learn.xyz/body-language"
      },
      {
        "name": "演讲表现力训练",
        "url": "https://learn.xyz/presentation-skills"
      }
    ]
  }
};

onMounted(() => {
  const data = localStorage.getItem('ai_interview_report');
  if (data) {
    reportData.value = JSON.parse(data);
  } else {
    reportData.value = staticReportData;
  }
});

const getScoreChipClass = (score) => {
  if (score >= 8) return 'score-chip-high';
  if (score >= 6) return 'score-chip-mid';
  return 'score-chip-low';
};

const goBack = () => {
  router.back();
};

// 字段中英文映射
const audioKeyMap = {
  pace: '语速',
  tone: '音调',
  clarity: '清晰度',
  duration: '时长',
  pitchMean: '平均音高',
  speechRate: '语速比',
  recommendations: '建议',
  fillerWordsCount: '填充词数量',
};
const videoKeyMap = {
  smile_rate: '微笑率',
  gesture_rate: '手势率',
  // total_frames: '总帧数',
  head_stability: '头部稳定性',
  // video_duration: '视频时长',
  eye_contact_rate: '眼神交流率',
  // processed_frames: '处理帧数',
};
function getAudioKeyLabel(key) {
  return audioKeyMap[key] || key;
}
function getVideoKeyLabel(key) {
  return videoKeyMap[key] || key;
}

function getAudioUnit(key) {
  if (key === 'pace' || key === 'speechRate') return '字/秒';
  if (key === 'duration') return '秒';
  if (key === 'pitchMean') return 'Hz';
  if (key === 'fillerWordsCount') return '次';
  return '';
}

function getVideoUnit(key) {
  if (key.includes('rate')) return '%';
  return '';
}

const filteredVideoAnalysis = computed(() => {
  if (!reportData.value || !reportData.value.video_analysis) return {};
  const omit = ['video_duration', 'total_frames', 'processed_frames'];
  const result = {};
  for (const key in reportData.value.video_analysis) {
    if (!omit.includes(key)) result[key] = reportData.value.video_analysis[key];
  }
  return result;
});

const audioAdvice = computed(() => {
  const a = reportData.value?.audio_analysis || {};
  const adv = [];
  if (a.pace !== undefined) {
    if (a.pace < 2) adv.push('语速偏慢，适当提升语速。');
    if (a.pace > 6) adv.push('语速偏快，可适当放慢。');
  }
  if (a.speechRate !== undefined) {
    if (a.speechRate < 2) adv.push('语速偏慢，适当提升语速。');
    if (a.speechRate > 6) adv.push('语速偏快，可适当放慢。');
  }
  if (a.clarity !== undefined && a.clarity < 6) adv.push('表达可更清晰。');
  if (a.fillerWordsCount !== undefined && a.fillerWordsCount > 5) adv.push('建议减少口头禅。');
  if (a.recommendations) adv.push(a.recommendations);
  return adv.length ? adv : null;
});
const videoAdvice = computed(() => {
  const v = reportData.value?.video_analysis || {};
  const adv = [];
  if (v.smile_rate !== undefined && v.smile_rate < 10) adv.push('多微笑更显亲和力。');
  if (v.eye_contact_rate !== undefined && v.eye_contact_rate < 60) adv.push('加强眼神交流。');
  if (v.head_stability !== undefined && v.head_stability < 5) adv.push('注意头部稳定，避免晃动。');
  if (v.gesture_rate !== undefined && v.gesture_rate < 5) adv.push('适当增加手势表达。');
  if (v.recommendations) adv.push(v.recommendations);
  return adv.length ? adv : null;
});

function exportPdf() {
  if (!reportContent.value) return;
  html2pdf()
    .set({
      margin: 0.2,
      filename: 'AI面试评测报告.pdf',
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    })
    .from(reportContent.value)
    .save();
}
</script>

<style scoped>
/* Font Family */
:root {
  --font-family-primary: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
}

/* General Page Layout and Background */
.report-page-container {
  min-height: 100vh;
  width: 100vw;
  position: relative;
  background-color: #F8F9FA; /* Very Light Gray */
  overflow-x: hidden;
  padding: 48px 0;
  font-family: var(--font-family-primary);
  color: #333333; /* Primary Text Color */
}

/* Background Shapes */
.bg-shape {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px); /* More blur for softer effect */
  opacity: 0.15; /* Lower opacity */
  z-index: 0;
}

.bg-shape-1 {
  width: 500px;
  height: 500px;
  left: -180px;
  top: -180px;
  background: linear-gradient(135deg, #3498DB 0%, #2ECC71 100%); /* Bright Blue to Emerald Green */
}

.bg-shape-2 {
  width: 400px;
  height: 400px;
  right: -150px;
  top: 150px;
  background: linear-gradient(135deg, #F1C40F 0%, #E74C3C 100%); /* Sunflower Yellow to Alizarin Red */
}

.bg-shape-3 {
  width: 350px;
  height: 350px;
  left: 50%;
  bottom: -180px;
  background: linear-gradient(135deg, #2ECC71 0%, #3498DB 100%); /* Emerald Green to Bright Blue */
  transform: translateX(-50%);
}

/* Main Report Card */
.report-content-card {
  position: relative;
  z-index: 10;
  margin: 0 auto;
  max-width: 960px; /* Slightly wider */
  padding: 40px 32px 60px 32px; /* More padding */
  background: #FFFFFF; /* Pure White */
  border-radius: 16px; /* Consistent border radius */
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08); /* Deeper, softer shadow */
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.report-content-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.12);
}

.no-data-card {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
}

.no-data-message {
  font-size: 1.2rem;
  color: #999999; /* Tertiary Text Color */
  text-align: center;
}

/* Back Button */
.back-button-wrapper {
  margin-bottom: 32px;
  text-align: left;
}

.back-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border: 1px solid #EBEBEB; /* Light Gray Border */
  border-radius: 25px; /* Pill shape */
  background-color: #FFFFFF;
  color: #666666; /* Secondary Text Color */
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.back-button:hover {
  border-color: #3498DB; /* Bright Blue on hover */
  color: #3498DB;
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.1);
  transform: translateY(-2px);
}

/* Report Title */
.report-title {
  font-size: 2.8rem; /* Larger title */
  font-weight: 700;
  color: #2C3E50; /* Charcoal Blue */
  margin-bottom: 56px; /* More space */
  text-align: center;
  letter-spacing: 0.5px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.02); /* Subtle text shadow */
}

/* Score and Radar Section */
.score-radar-section {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 80px; /* More gap */
  flex-wrap: wrap;
  margin-bottom: 60px; /* More space */
}

/* Score Circle Card */
.score-circle-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #FFFFFF;
  border-radius: 12px; /* Softer corners */
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.07); /* Refined shadow */
  padding: 36px 44px 28px 44px;
  min-width: 260px; /* Slightly larger */
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.score-circle-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.1);
}

.score-label {
  font-size: 1.3rem; /* Larger label */
  color: #2C3E50;
  margin-top: 18px;
  font-weight: 700;
}

/* Radar Chart Card */
.radar-chart-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #FFFFFF;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.07);
  padding: 36px 44px 28px 44px;
  min-width: 320px; /* Slightly larger */
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.radar-chart-wrapper:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.1);
}

.radar-tip {
  color: #999999;
  font-size: 14px;
  margin-top: 14px;
}

/* Strengths and Weaknesses Section */
.adv-weak-section {
  display: flex;
  gap: 48px; /* More gap */
  margin-bottom: 60px;
  flex-wrap: wrap;
}

.adv-card,
.weak-card {
  flex: 1 1 300px; /* Adjusted flex basis */
  background: #FFFFFF;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  padding: 28px 36px 22px 36px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.adv-card:hover,
.weak-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.09);
}

.adv-card h3,
.weak-card h3 {
  font-size: 1.4rem; /* Larger heading */
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #2C3E50;
  font-weight: 700;
}

.adv-icon {
  color: #2ECC71; /* Emerald Green */
  font-size: 1.5em;
}

.weak-icon {
  color: #E74C3C; /* Alizarin Red */
  font-size: 1.5em;
}

.adv-list,
.weak-list {
  padding-left: 0;
  margin: 0;
  list-style: none;
}

.adv-list li,
.weak-list li {
  margin-bottom: 10px; /* More spacing */
  font-size: 16px; /* Slightly larger font */
  display: flex;
  align-items: flex-start;
  gap: 10px;
  line-height: 1.5;
  color: #666666;
}

.dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 6px; /* Align with text */
}

.dot-green {
  background: #2ECC71;
}

.dot-red {
  background: #E74C3C;
}

/* Generic Section Card */
.section-card {
  background: #FFFFFF;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.07);
  padding: 36px; /* More padding */
  margin-bottom: 60px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.section-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.1);
}

.section-card h3 {
  font-size: 1.4rem;
  font-weight: 700;
  color: #2C3E50;
  margin-bottom: 28px; /* More space */
}

/* Question Details */
.question-block {
  background: #FDFDFD; /* Slightly off-white */
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04); /* Softer shadow */
  padding: 24px 28px 20px 28px;
  margin-bottom: 24px; /* More space */
  border: 1px solid #EBEBEB; /* Light border */
}

.question-title {
  font-weight: 700;
  color: #2C3E50;
  font-size: 1.15rem; /* Slightly larger */
  margin-bottom: 16px;
}

.score-table-wrap {
  margin-bottom: 16px;
  overflow-x: auto;
}

.score-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 350px; /* Ensure table doesn't get too small */
}

.score-table th,
.score-table td {
  border: 1px solid #EBEBEB; /* Light border */
  padding: 10px 14px; /* More padding */
  text-align: center;
  font-size: 15px; /* Slightly larger font */
}

.score-table th {
  background: #F5F5F5; /* Light gray background */
  color: #666666;
  font-weight: 600;
}

.score-chip {
  display: inline-block;
  padding: 6px 12px; /* More padding */
  border-radius: 10px; /* Softer corners */
  font-weight: 600;
  font-size: 14px; /* Slightly larger font */
}

.score-chip-high {
  background: rgba(46, 204, 113, 0.1); /* Emerald Green with low opacity */
  color: #2ECC71;
}

.score-chip-mid {
  background: rgba(241, 196, 15, 0.1); /* Sunflower Yellow with low opacity */
  color: #F1C40F;
}

.score-chip-low {
  background: rgba(231, 76, 60, 0.1); /* Alizarin Red with low opacity */
  color: #E74C3C;
}

.question-feedback {
  color: #666666;
  font-size: 15px;
  line-height: 1.6; /* Better readability */
}

.feedback-label {
  font-weight: 600;
  color: #2C3E50;
}

/* Audio/Video Analysis Section */
.analysis-section {
  display: flex;
  gap: 48px;
  flex-wrap: wrap;
  margin-bottom: 60px;
}

.analysis-card {
  flex: 1 1 400px; /* Adjusted flex basis */
  margin-bottom: 32px;
}

.audio-metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 18px 32px;
  margin-bottom: 20px;
  justify-content: flex-start;
}

.audio-metrics-zh {
  display: flex;
  flex-wrap: wrap;
  gap: 18px 32px;
  margin-bottom: 20px;
  justify-content: flex-start;
}
.metric-item-zh {
  background: #f7faff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(52,152,219,0.07);
  padding: 12px 22px;
  font-size: 16px;
  color: #2C3E50;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 120px;
  margin-bottom: 8px;
}
.metric-item-zh .metric-key {
  font-weight: 600;
  color: #3498DB;
  margin-bottom: 2px;
}
.metric-item-zh .metric-value {
  color: #333;
  font-size: 15px;
}
.metric-label {
  color: #999999;
  font-size: 15px;
  margin-bottom: 10px;
  font-weight: 500;
}

.audio-emotion {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px; /* More spacing */
  margin-bottom: 20px;
}

.emotion-item {
  font-size: 15px;
  color: #3498DB;
  background: #F5F5F5;
  border-radius: 10px;
  padding: 6px 12px;
  font-weight: 500;
}

.metric-recommend {
  color: #2ECC71;
  font-size: 16px;
  line-height: 1.6;
  margin-top: 10px;
  font-weight: 500;
}

/* Learning Paths Section */
.lp-section {
  background: #FDFDFD; /* Slightly off-white background */
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
  padding: 36px;
  margin-bottom: 28px;
}

.lp-row-wrapper {
  display: flex;
  gap: 36px; /* More gap */
  flex-wrap: wrap;
  margin-top: 28px;
}

.lp-card {
  background: #FFFFFF;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
  padding: 28px 32px 22px 32px;
  min-width: 240px; /* Slightly larger */
  flex: 1 1 300px; /* Adjusted flex basis */
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.lp-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.07);
}

.lp-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: #2C3E50;
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.lp-icon {
  font-size: 1.5em;
}

.lp-key {
  letter-spacing: 0.5px;
}

.lp-list {
  padding-left: 0;
  margin: 0;
  list-style: none;
}

.lp-list li {
  margin-bottom: 8px;
  font-size: 15px;
}

.lp-list a {
  color: #3498DB; /* Bright Blue */
  text-decoration: none;
  transition: color 0.2s, text-decoration 0.2s;
  font-weight: 500;
}

.lp-list a:hover {
  color: #2980B9; /* Darker Blue on hover */
  text-decoration: underline;
}

/* Responsive Adjustments */
@media (max-width: 960px) {
  .report-content-card {
    padding: 32px 24px 48px 24px;
    margin: 24px auto;
  }
}

@media (max-width: 768px) {
  .report-title {
    font-size: 2.2rem;
    margin-bottom: 40px;
  }

  .score-radar-section,
  .adv-weak-section,
  .analysis-section,
  .lp-row-wrapper {
    flex-direction: column;
    gap: 32px;
    align-items: stretch;
  }

  .score-circle-card,
  .radar-chart-wrapper,
  .adv-card,
  .weak-card,
  .analysis-card,
  .lp-card {
    min-width: 0;
    width: 100%;
    margin: 0 auto;
  }

  .section-card {
    padding: 28px;
  }

  .question-block {
    padding: 20px 24px;
  }
}

@media (max-width: 480px) {
  .report-title {
    font-size: 1.8rem;
    margin-bottom: 32px;
  }

  .report-content-card {
    padding: 24px 16px 32px 16px;
  }

  .score-circle-card,
  .radar-chart-wrapper,
  .adv-card,
  .weak-card,
  .analysis-card,
  .lp-card {
    padding: 24px;
  }

  .score-circle-card svg {
    width: 150px;
    height: 150px;
  }
  .score-circle-card svg text[font-size="52"] {
    font-size: 42px;
  }
  .score-circle-card svg text[font-size="22"] {
    font-size: 18px;
  }

  .radar-chart-wrapper svg {
    width: 240px;
    height: 240px;
  }

  .adv-card h3,
  .weak-card h3,
  .section-card h3,
  .lp-title {
    font-size: 1.2rem;
  }

  .adv-list li,
  .weak-list li,
  .question-feedback,
  .metric-item,
  .emotion-item,
  .metric-recommend,
  .lp-list li {
    font-size: 14px;
  }

  .score-table th,
  .score-table td {
    font-size: 13px;
    padding: 8px 10px;
  }
}

.analysis-advice {
  margin-top: 16px;
  color: #2ECC71;
  font-size: 15px;
  background: #f6fff6;
  border-radius: 8px;
  padding: 10px 16px;
  box-shadow: 0 1px 4px rgba(46,204,113,0.07);
  line-height: 1.7;
}
.advice-label {
  color: #27ae60;
  font-weight: 600;
  margin-right: 6px;
}

.export-pdf-btn {
  position: absolute;
  top: 24px;
  right: 48px;
  z-index: 20;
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
.export-pdf-btn:hover {
  background: linear-gradient(90deg, #2ecc71 0%, #3498db 100%);
  box-shadow: 0 4px 16px rgba(46,204,113,0.15);
}
</style>
