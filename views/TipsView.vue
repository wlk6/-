<template>
  <div class="tips-page">
    <button class="back-home-btn" @click="goHome" title="返回主页">
      <i class="fa fa-home"></i> 返回主页
    </button>
    <h1 class="tips-title">创意面试宝典</h1>
    <section class="tips-section">
      <h2 class="tips-subtitle">面试技巧推荐</h2>
      <div class="tips-card">
        <ul>
          <li v-for="tip in todayTips" :key="tip">
            <i class="fa fa-lightbulb-o tip-icon"></i>
            <span>{{ tip }}</span>
          </li>
        </ul>
      </div>
    </section>
    <section class="video-section">
      <h2 class="video-title">能力提升视频</h2>
      <div class="video-filter-bar">
        <input v-model="search" placeholder="按视频名称筛选..." class="video-search" />
      </div>
      <div class="video-grid">
        <div class="video-card" v-for="video in pagedVideos" :key="video">
          <video
            :src="video"
            controls
            width="320"
            height="180"
            class="video-player"
          ></video>
          <div class="video-filename">{{ decodeURIComponent(video.split('/').pop()) }}</div>
        </div>
      </div>
      <div class="video-pagination">
        <button :disabled="page === 1" @click="page--">上一页</button>
        <span>第 {{ page }} / {{ totalPages }} 页</span>
        <button :disabled="page === totalPages" @click="page++">下一页</button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'

const allTips = [
  '自信表达，保持微笑',
  '提前了解公司背景',
  'STAR法则讲述经历',
  '面试前准备好自我介绍',
  '学会倾听，适时提问',
  '注意仪表和着装',
  '回答要有条理，突出亮点',
  '遇到不会的问题坦诚应对',
  '结束时主动表达感谢',
  '保持良好眼神交流',
  '多练习常见面试题',
  '准备一两个有趣的提问',
  '简历内容要真实',
  '面试时注意时间把控',
  '遇到压力题要冷静',
  '展示团队协作能力',
  '突出与岗位相关的技能',
  '面试结束后可发感谢信',
  '用具体例子证明能力',
  '保持积极乐观心态'
]
const todayTips = ref([])
const videoList = ref([
  '/video/群面中的自我定位于发挥方案.mp4',
  '/video/沟通中的情绪问题.mp4',
  '/video/标签化自己.mp4',
  '/video/展示界面（着装礼仪、礼仪的本质）.mp4',
  '/video/面试.mp4',
  '/video/如何让别人迅速记住你.mp4',
  '/video/有效沟通原则：坦诚.mp4',
  '/video/有效沟通原则：清晰.mp4',
  '/video/有效沟通原则：利他.mp4',
  '/video/与平级沟通.mp4',
  '/video/沟通高手的性格修炼.mp4',
  '/video/与客户沟通.mp4',
  '/video/沟通的本质.mp4',
  '/video/匹配工作的路径.mp4',
  '/video/优势转化为收益.mp4',
  '/video/（中） 优势强化.mp4',
  '/video/（下） 优势强化.mp4',
  '/video/周期与行业.mp4',
  '/video/试练的心法.mp4',
  '/video/（下） 发现你的优势.mp4',
  '/video/优势的迁移.mp4',
  '/video/（上） 发现你的优势.mp4',
  '/video/让一线得到并可以使用资源.mp4',
  '/video/情景领导力模型.mp4',
  '/video/通过事管人，通过人做事.mp4',
  '/video/面对事实，解决问题.mp4',
  '/video/顶帽子的思想工具.mp4',
  '/video/人会成为他所期望的样子.mp4',
  '/video/面对HR你面试怎么聊工资？部门经理面试怎么说工资？终试你如何谈到高工资？.mp4',
  '/video/工资谈判阶段复习，如何熟练谈判？怎么样脸皮厚技巧.mp4',
  '/video/你怎么表现自己愿意接受挑战性的工作？.mp4',
  '/video/招聘流程、面试流程、面试类型、面试官类型.mp4',
  '/video/严肃型和蔼型耐心型牛X型面试官你如何应对.mp4',
])

const search = ref('')
const page = ref(1)
const pageSize = ref(6)

const filteredVideos = computed(() => {
  if (!search.value.trim()) return videoList.value
  return videoList.value.filter(v => decodeURIComponent(v).includes(search.value.trim()))
})
const totalPages = computed(() => Math.max(1, Math.ceil(filteredVideos.value.length / pageSize.value)))
const pagedVideos = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredVideos.value.slice(start, start + pageSize.value)
})

// 搜索或视频变动时重置页码
watch([search, filteredVideos], () => {
  page.value = 1
})

onMounted(() => {
  todayTips.value = allTips
    .sort(() => 0.5 - Math.random())
    .slice(0, 5)
})

const router = useRouter()
const goHome = () => {
  router.push('/')
}
</script>

<style scoped>
.tips-page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 48px 16px 64px 16px;
}
.tips-title {
  font-size: 2.8rem;
  font-weight: 800;
  text-align: center;
  background: linear-gradient(90deg, #764ba2 0%, #43e97b 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 36px;
  letter-spacing: 2px;
}
.tips-section {
  margin-bottom: 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.tips-subtitle {
  font-size: 1.5rem;
  font-weight: 700;
  color: #764ba2;
  margin-bottom: 18px;
  text-align: center;
}
.tips-card {
  background: #f8f9ff;
  border-radius: 18px;
  box-shadow: 0 2px 12px rgba(140, 78, 255, 0.08);
  padding: 32px 32px 24px 32px;
  max-width: 600px;
  margin: 0;
}
.tips-card ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
.tips-card li {
  display: flex;
  align-items: center;
  font-size: 19px;
  margin-bottom: 18px;
  color: #764ba2;
  font-weight: 500;
  letter-spacing: 1px;
}
.tip-icon {
  font-size: 1.3em;
  margin-right: 12px;
  color: #43e97b;
}
.video-section {
  margin-top: 48px;
}
.video-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: #764ba2;
  margin-bottom: 24px;
  text-align: center;
}
.video-filter-bar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 18px;
}
.video-search {
  padding: 7px 14px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  font-size: 15px;
  outline: none;
  transition: border 0.2s;
}
.video-search:focus {
  border: 1.5px solid #764ba2;
}
.video-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  justify-content: center;
}
.video-card {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(140, 78, 255, 0.10);
  padding: 18px 12px 10px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: box-shadow 0.18s, transform 0.18s;
}
.video-card:hover {
  box-shadow: 0 8px 32px rgba(140, 78, 255, 0.18);
  transform: translateY(-4px) scale(1.03);
}
.video-player {
  border-radius: 10px;
  width: 100%;
  background: #000;
}
.video-filename {
  margin-top: 8px;
  font-size: 15px;
  color: #888;
  text-align: center;
  word-break: break-all;
}
.video-pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 18px;
  margin-top: 24px;
}
.video-pagination button {
  background: #764ba2;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 6px 18px;
  font-size: 15px;
  cursor: pointer;
  transition: background 0.18s;
}
.video-pagination button:disabled {
  background: #e0e0e0;
  color: #aaa;
  cursor: not-allowed;
}

.back-home-btn {
  position: fixed;
  top: 32px;
  right: 48px;
  z-index: 10001;
  background: linear-gradient(90deg, #e0e7ff 0%, #f8faff 100%);
  color: #6a82fb;
  border: none;
  border-radius: 18px;
  padding: 10px 24px;
  font-size: 1.08rem;
  font-weight: 700;
  box-shadow: 0 2px 12px rgba(106,130,251,0.10);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background 0.2s, color 0.2s, box-shadow 0.2s;
}
.back-home-btn:hover {
  background: linear-gradient(90deg, #6a82fb 0%, #a1c4fd 100%);
  color: #fff;
  box-shadow: 0 4px 16px rgba(106,130,251,0.18);
}
@media (max-width: 900px) {
  .tips-page {
    padding: 24px 4px 32px 4px;
  }
  .tips-card {
    padding: 18px 8px 14px 8px;
  }
  .video-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
}
@media (max-width: 600px) {
  .video-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}
</style> 