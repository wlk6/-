<template>  
  <div class="interview-platform">    
    <!-- Parallax Container -->    
    <div id="parallax">      
      <!-- Header Area -->      
      <header class="main_header_area" :class="{ navbar_fixed: isNavbarFixed }">        
        <div class="container">          
          <div class="header_menu">            
            <nav class="navbar navbar-expand-lg">              
              <button style="cursor: pointer;"                 
                class="navbar-toggler"                
                type="button"                
                @click="mobileMenuOpen = !mobileMenuOpen"                
                aria-label="切换导航"              
              >                
                <span class="navbar-toggler-icon"></span>              
              </button>              
              <!-- PC端菜单 -->              
              <ul class="navbar-nav pc-nav" v-if="isDesktop">                
                <li><a class="nav-link home-active" style="cursor: pointer;" @click="scrollToSection('home')">首页</a></li>                
                <li><a class="nav-link" style="cursor: pointer;" @click.prevent="goToInterview">面试测评</a></li>                
                <li><router-link class="nav-link" to="/personalized-questions">题库</router-link></li>                
                <li><router-link class="nav-link" to="/resume">AI简历助手</router-link></li>                
                <li v-if="!isLogin"><router-link class="theme_btn" to="/login">登录</router-link></li>                
                <li v-else class="user-avatar-dropdown">                  
                  <div class="avatar-box" @click.stop="toggleUserMenu">                    
                    <img :src="userAvatar || defaultAvatar" class="user-avatar" alt="用户头像" />                  
                  </div>                  
                  <div v-if="showUserMenu" class="user-menu-dropdown">                    
                    <router-link to="/profile" class="user-menu-item">个人中心</router-link>
                    <router-link to="/grow" class="user-menu-item">成长足迹</router-link>                    
                    <div class="user-menu-item" @click="logout">退出登录</div>                  
                  </div>                
                </li>              
              </ul>              
              <!-- 移动端菜单 -->              
              <transition name="fade">                
                <div v-if="mobileMenuOpen && !isDesktop">                  
                  <div class="mobile-menu-overlay" @click="mobileMenuOpen = false"></div>                  
                  <ul class="navbar-nav mobile-nav" @click.stop>                    
                    <li><a class="nav-link home-active" @click="scrollToSection('home'); mobileMenuOpen = false">首页</a></li>                    
                    <li><a class="nav-link" @click.prevent="goToInterview; mobileMenuOpen = false">面试测评</a></li>                    
                    <li><router-link class="nav-link" to="/personalized-questions" @click="mobileMenuOpen = false">题库</router-link></li>                    
                    <li><router-link class="nav-link" to="/resume" @click="mobileMenuOpen = false">AI简历助手</router-link></li>                    
                    <li v-if="!isLogin"><router-link class="theme_btn" to="/login" @click="mobileMenuOpen = false">登录</router-link></li>                    
                    <li v-else class="user-avatar-dropdown">                      
                      <div class="avatar-box" @click.stop="toggleUserMenu">                        
                        <img :src="userAvatar" class="user-avatar" alt="用户头像" />                      
                      </div>                      
                      <div v-if="showUserMenu" class="user-menu-dropdown">                        
                        <router-link to="/profile" class="user-menu-item" @click="mobileMenuOpen = false">个人中心</router-link>                        
                        <div class="user-menu-item" @click="logout; mobileMenuOpen = false">退出登录</div>                      
                      </div>                    
                    </li>                  
                  </ul>                
                </div>              
              </transition>            
            </nav>          
          </div>        
        </div>      
      </header>      
      <!-- Banner Area -->      
      <section class="banner_area" style="text-align: left;" id="home">        
        <h2 class="wow fadeInUp" style="margin-left:5rem" :class="{ 'animate__animated animate__fadeInUp': isVisible.banner }">          
          "面面俱到"，您的智能模拟面试助手        
        </h2>        
        <p class="wow fadeInUp" style="margin-left:5rem;color:black;text-align: left;" data-wow-delay="0.3s" :class="{ 'animate__animated animate__fadeInUp animate__delay-1s': isVisible.banner }">          
          通过多模态分析技术，为高校学生提供专业的模拟面试训练，提升面试技巧，增强职场竞争力        
        </p>        
        <a href="#assessment" style="margin-left:5rem;background-color:#b76dfe" class="theme_btn wow fadeInUp" data-wow-delay="0.5s"           
           :class="{ 'animate__animated animate__fadeInUp animate__delay-2s': isVisible.banner }"           
           @click.prevent="goToInterview">立即体验</a>        
        <div class="container">          
          <img src="@/assets/images/parallax-layer/bannerbg.png" alt="" class="layer banner_bg" data-depth="0.35">          
          <img src="@/assets/images/parallax-layer/banner-layer-1.png" alt="" class="layer layer_1" data-depth="0.60">          
          <img src="@/assets/images/parallax-layer/logo.png" style="width: 20%;" alt="" class="layer layer_2" data-depth="0.55">        
        </div>      
      </section>      
      <!-- 固定右下角创意面试宝典按钮 -->      
      <div class="creative-tips-float" @click="goToTips">        
        <i class="fa fa-lightbulb-o creative-tips-float-icon"></i>        
        <div class="creative-tips-float-text">面试宝典</div>      
      </div>      
      <!-- Design Team Area -->      
      <section class="design_team_area" ref="teamSection">        
        <img src="@/assets/images/team-top.png" alt="" class="team_top_img">        
        <img src="/placeholder.svg?height=300&width=150" alt="" class="layer layer_1" data-depth="0.35">        
        <img src="/placeholder.svg?height=400&width=300" alt="" class="layer layer_2" data-depth="0.25">        
        <div class="container">          
          <h2 class="wow fadeInUp" :class="{ 'animate__animated animate__fadeInUp': isVisible.team }">            
            我们是专业的AI面试训练团队          
          </h2>          
          <p class="wow fadeInUp" data-wow-delay="0.2s" :class="{ 'animate__animated animate__fadeInUp animate__delay-1s': isVisible.team }">            
            基于先进的人工智能技术，我们致力于为每一位求职者提供最专业、最有效的面试训练服务。            
            通过科学的评测体系和个性化的学习方案，帮助学生在激烈的就业竞争中脱颖而出。          
          </p>          
          <div class="team_designer" style="margin-top: 48px;">            
            <div class="video_area">              
              <h3 style="margin:auto">想要体验AI面试吗？</h3>              
              <p class="popup" style="width:30vw;text-align:left;">                
                想要体验 AI 面试吗？对大学生来说，这是提前熟悉求职节奏的绝佳窗口！不管是实习面试的基础考察，还是校招终面的压力测试，AI 面试官 24 小时在线陪练。从简历关联度问答到行业趋势探讨，一步步教你用清晰思路、专业表达打动 HR，让你在真正求职时，把 "面渣" 标签换成 "面霸" 实力～              
              </p>              
              <!-- <h6>点击开始模拟面试</h6> -->            
            </div>            
            <div class="designe_img">              
              <img src="@/assets/images/aiint.png" alt="AI面试团队">            
            </div>          
          </div>        
        </div>      
      </section>      
      <!-- Services Area -->      
      <section class="services_area" id="services" ref="servicesSection">        
        <img src="@/assets/images/parallax-layer/services_area-bg.png" alt="" class="layer layer_1" data-depth="0.20">        
        <div class="container">          
          <h2 class="tittle">核心功能</h2>          
          <div class="services_row row">            
            <div class="col-lg-6 wow fadeInUp" v-for="(service, index) in services" :key="index"                 
                 :class="{ 'animate__animated animate__fadeInUp': isVisible.services }"                 
                 :style="{ animationDelay: `${index * 0.2}s` }">              
              <div class="services_items media">                
                <div class="services_icons" :class="service.iconClass">                  
                  <i :class="service.icon"></i>                
                </div>                
                <div class="media-body">                  
                  <a href="#">{{ service.title }}</a>                  
                  <p>{{ service.description }}</p>                
                </div>              
              </div>            
            </div>          
          </div>        
        </div>      
      </section>      
      <!-- Best Agency Area -->      
      <section class="best_agency_area" ref="agencySection">        
        <div class="container">          
          <div class="row">            
            <div class="col-lg-7 agency_text">              
              <h2 class="wow fadeInUp" :class="{ 'animate__animated animate__fadeInUp': isVisible.agency }">                
                我们是最专业的AI面试平台              
              </h2>              
              <p style="margin:auto" class="wow fadeInUp" data-wow-delay="0.2s" :class="{ 'animate__animated animate__fadeInUp animate__delay-1s': isVisible.agency }">                
                我们致力于通过人工智能技术革新传统面试培训模式，为每一位求职者提供个性化、专业化的面试指导服务。              
              </p>              
              <p style="margin:auto" class="wow fadeInUp" data-wow-delay="0.4s" :class="{ 'animate__animated animate__fadeInUp animate__delay-2s': isVisible.agency }">                
                平台采用先进的多模态分析技术，能够实时评估面试者的语言表达、肢体语言、情绪状态等多个维度，                
                提供精准的反馈和改进建议，帮助用户快速提升面试技能。              
              </p>              
              <a href="#" class="theme_btn wow fadeInUp" data-wow-delay="0.6s"                  
                 :class="{ 'animate__animated animate__fadeInUp animate__delay-3s': isVisible.agency }">了解更多</a>            
            </div>            
            <div class="col-lg-5 agency_img">              
              <img src="@/assets/images/aiint.png" alt="AI面试平台">            
            </div>          
          </div>        
        </div>      
      </section>      
      <!-- Statistics Area -->      
      <section class="happy_customer_ara" ref="statsSection">        
        <div class="container">          
          <div class="row">            
            <div class="col-xl-3 col-lg-4 col-sm-6 years_field wow fadeInUp"                  
                 :class="{ 'animate__animated animate__fadeInUp': isVisible.stats }">              
              <h2>{{ animatedStats.fields }}+</h2>              
              <h6>技术领域覆盖</h6>            
            </div>            
            <div class="col-xl-3 col-lg-4 col-sm-6 wow fadeInUp"                  
                 :class="{ 'animate__animated animate__fadeInUp animate__delay-1s': isVisible.stats }">              
              <div class="customer">                
                <h4>服务学生</h4>                
                <h2><span class="counter">{{ animatedStats.students }}</span>+</h2>              
              </div>            
            </div>            
            <div class="col-xl-3 col-lg-4 col-sm-6 wow fadeInUp"                  
                 :class="{ 'animate__animated animate__fadeInUp animate__delay-2s': isVisible.stats }">              
              <div class="customer">                
                <h4>模拟面试次数</h4>                
                <h2><span class="counter">{{ animatedStats.interviews }}</span>+</h2>              
              </div>            
            </div>            
            <div class="col-xl-3 col-lg-4 col-sm-6 wow fadeInUp"                  
                 :class="{ 'animate__animated animate__fadeInUp animate__delay-3s': isVisible.stats }">              
              <div class="customer">                
                <h4>就业成功率</h4>                
                <h2><span class="counter">{{ animatedStats.success }}</span>%</h2>              
              </div>            
            </div>          
          </div>        
        </div>      
      </section>      
      <!-- Feature Work Area -->      
      <section class="feature_work_area" id="features" ref="featureSection">        
        <img src="/placeholder.svg?height=500&width=600" alt="" class="layer layer_1" data-depth="0.20">        
        <div class="container">          
          <h2 class="tittle">平台特色</h2>          
          <div class="row">            
            <div class="col-lg-6 feature_img wow bounceInLeft"                  
                 :class="{ 'animate__animated animate__bounceInLeft': isVisible.feature }">              
              <img :src="analyseUrl" style="width:200px" alt="AI面试分析" class="fetures_bg layer" data-depth="0.10">              
              <img :src="ansUrl" style="height:550px;width:200px" alt="实时分析界面">            
            </div>            
            <div class="col-lg-6 feature_content wow bounceInRight"                  
                 :class="{ 'animate__animated animate__bounceInRight': isVisible.feature }">              
              <h2>实时多模态分析技术</h2>              
              <p>                
                采用先进的AI技术，实时分析面试者的语音语调、面部表情、肢体语言等多维度信息，                
                构建动态量化评测体系，提供专业的面试表现评估。              
              </p>              
              <div class="feature-highlights">                
                <div class="highlight-item">                  
                  <i class="fa fa-check-circle"></i>                  
                  <span>语音情感分析</span>                
                </div>                
                <div class="highlight-item">                  
                  <i class="fa fa-check-circle"></i>                  
                  <span>微表情识别</span>                
                </div>                
                <div class="highlight-item">                  
                  <i class="fa fa-check-circle"></i>                  
                  <span>智能评分系统</span>                
                </div>              
              </div>              
              <a href="#" class="theme_btn">了解更多</a>            
            </div>          
          </div>        
        </div>      
      </section>      
      <!-- Testimonial Area - 简洁版本 -->      
      <section class="testimonial_area_clean" ref="testimonialSection">        
        <div class="container">          
          <div class="testimonial_content_clean">            
            <div class="row align-items-center">              
              <div class="col-lg-6 testimonial_img_clean wow fadeInLeft" :class="{ 'animate__animated animate__fadeInLeft': isVisible.testimonial }">                
                <img :src="reviewUrl" alt="学生反馈">              
              </div>              
              <div class="col-lg-6 testimonial_text_clean wow fadeInRight" :class="{ 'animate__animated animate__fadeInRight': isVisible.testimonial }">                
                <h2>学生反馈</h2>                
                <h6>真实体验分享</h6>                
                <p>                  
                  "通过AI面试系统的训练，我的面试技巧得到了显著提升。<br>                  
                  系统提供的反馈非常详细，帮助我发现了很多之前没有注意到的问题。<br>                  
                  最终成功拿到了心仪公司的offer！"                
                </p>                
                <div class="testimonial_author">                  
                  <h4>张同学</h4>                  
                  <h6>计算机科学与技术专业 · 已就业</h6>                
                </div>              
              </div>            
            </div>          
          </div>        
        </div>      
      </section>      
      <!-- Latest Post Area -->      
      <section class="latest_post_area" ref="postSection">        
        <div class="container">          
          <div class="row">            
            <div class="col-lg-6 latest_post_heding">              
              <h2 class="wow fadeInUp" :class="{ 'animate__animated animate__fadeInUp': isVisible.post }">                
                专项定制              
              </h2>              
              <p class="wow fadeInUp" data-wow-delay="0.2s" :class="{ 'animate__animated animate__fadeInUp animate__delay-1s': isVisible.post }">                
                持续优化用户体验，满足用户个性化需求              
              </p>            
            </div>            
            <div class="col-lg-6">              
              <div class="latest_post wow fadeInRight"                    
                   :class="{ 'animate__animated animate__fadeInRight animate__delay-1s': isVisible.post }">                
                <a href="#" class="heding">                  
                  <span>行业专项面试模块</span>                  
                  <span>针对不同行业特点定制面试流程</span>                
                </a>                
                <!-- <a href="#" class="latest_post_img">                  
                  <img src="/placeholder.svg?height=200&width=300" alt="功能更新">                
                </a> -->              
              </div>            
            </div>          
          </div>        
        </div>      
      </section>    
    </div>    
    <!-- Footer Area -->    
    <footer class="footer_area">      
      <div class="container">        
        <div class="email_us">          
          <div class="input-group">            
            <input              
              type="email"              
              class="form-control"              
              placeholder="输入您的邮箱"              
              v-model="email"            
            >            
            <div class="input-group-prepend">              
              <span class="input-group-text" @click="subscribe">联系我们</span>            
            </div>          
          </div>        
        </div>        
        <div class="footer_inner row">          
          <!-- <div class="col-lg-3 col-md-6 footer_logo">            
            <a href="#"><img src="/placeholder.svg?height=40&width=120" alt="AI面试助手"></a>            
            <p style="width: 60%;">专注于为高校学生提供专业的AI面试训练服务，助力学生成功就业</p>          
          </div> -->          
          <div class="footer_widget col-lg-5 col-sm-6">            
            <h4>产品功能</h4>            
            <ul class="footer_nav">              
              <li><a href="#assessment" @click="scrollToSection('assessment')">面试测评</a></li>              
              <li><a href="#services" @click="scrollToSection('services')">面试宝典</a></li>              
              <li><a href="#features" @click="scrollToSection('features')">题库</a></li>              
              <li><a href="#contact" @click="scrollToSection('contact')">AI简历助手</a></li>            
            </ul>          
          </div>          
          <div class="footer_widget fw_2 col-lg-4 col-sm-6">            
            <h4>支持</h4>            
            <ul class="footer_nav">              
              <li><a href="#">帮助中心</a></li>              
              <li><a href="#">联系我们</a></li>              
              <li><a href="#">隐私政策</a></li>              
              <li><a href="#">服务条款</a></li>            
            </ul>          
          </div>          
          <div class="footer_widget fw_3 col-lg-3 col-md-6">            
            <h4>联系我们</h4>            
            <address>              
              <!-- 北京市海淀区学院路 <br>某某大学科技园 -->              
              <a href="#" class="mail">contact@908420267@qq.com</a>              
              <a href="#">+86 (010) 1234 5678</a>            
            </address>          
          </div>        
        </div>      
      </div>      
      <div class="copy_right">        
        <p style="color:black">Copyright 2024 <a href="#">AI面试助手</a> 版权所有</p>      
      </div>    
    </footer>    
    <!-- Scroll Top Button -->    
    <button class="scroll-top" @click="scrollToTop" v-show="showScrollTop">      
      <i class="fa fa-angle-double-up"></i>    
    </button>    
    <!-- Video Modal -->    
    <div v-if="showVideoModal" class="video-modal" @click="closeVideoModal">      
      <div class="modal-content" @click.stop>        
        <button class="close-btn" @click="closeVideoModal">&times;</button>        
        <div class="video-container">          
          <iframe             
            width="800"             
            height="450"             
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"             
            frameborder="0"             
            allowfullscreen>          
          </iframe>        
        </div>      
      </div>    
    </div>    
    <!-- Preloader -->    
    <div v-if="showPreloader" class="preloader"></div>    
    <!-- 学生反馈浮动按钮 -->    
    <div class="feedback-float-btn" @click="goToFeedback">      
      <i class="fa fa-comments feedback-float-btn-icon"></i>      
      <div class="feedback-float-btn-text">学生反馈</div>    
    </div>
    
    <!-- AI助手悬浮按钮 -->
    <div class="ai-assistant-float" @click="showAiModal = true">
      <i class="fa fa-robot ai-assistant-float-icon"></i>
      <div class="ai-assistant-float-text">AI助手</div>
    </div>
    
    <!-- AI助手弹框 -->
    <div v-if="showAiModal" class="ai-modal-overlay" @click="showAiModal = false">
      <div class="ai-modal-content" @click.stop>
        <div class="ai-assistant-container">
          <div class="chat-header">
            <i class="fas fa-robot"></i>
            <span>AI助手</span>
            <button class="close-ai-btn" @click="showAiModal = false">
              <i class="fa fa-times"></i>
            </button>
          </div>
          <div class="chat-body" ref="chatBody">
            <div v-for="(msg, idx) in messages" :key="idx" :class="['chat-msg', msg.role]">
              <div class="msg-bubble">
                <span v-if="msg.role === 'ai'" class="ai-avatar"><i class="fas fa-robot"></i></span>
                   <span class="msg-text">{{ msg.text }}</span>
                <img v-if="msg.role === 'user'" class="user-avatar" :src="userAvatar || '/img/df.png'" @error="e => e.target.src = '/img/df.png'">
              </div>
            </div>
            <div v-if="isAiResponding" class="chat-msg ai">
    <div class="msg-bubble">
      <span class="ai-avatar"><i class="fas fa-robot"></i></span>
      <div class="loading-dots">
        <span></span><span></span><span></span>
      </div>
    </div>
  </div>
            <div v-if="suggestedQuestions?.length" class="suggested-questions">
              <span>你可能还想问：</span>
              <button v-for="(q, i) in suggestedQuestions || []" :key="i" @click="ask(q)">{{ q }}</button>
            </div>
          </div>
          <div class="chat-footer">
            <input v-model="input" @keyup.enter="send" placeholder="请输入你的问题..." />
            <button @click="send"><i class="fas fa-paper-plane"></i> 发送</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import defaultAvatar from '@/assets/images/df.png'
import api from '@/assets/api'
import ansUrl from '@/assets/images/ans.png'
import analyseUrl from '@/assets/images/analyse.png'
import reviewUrl from '@/assets/images/review.png'

const router = useRouter()
const mobileMenuOpen = ref(false)
const email = ref('')
const showScrollTop = ref(false)
const isNavbarFixed = ref(false)
const showVideoModal = ref(false)
const showPreloader = ref(true)
const isAiResponding = ref(false) // 控制加载状态
// 登录判断与头像逻辑
const isLogin = ref(!!localStorage.getItem('token'))
const showUserMenu = ref(false)
const userAvatar = ref(defaultAvatar)

// AI助手相关状态
const showAiModal = ref(false)
const input = ref('')
const messages = ref([
  { role: 'ai', text: '你好，我是AI助手，可以帮你解答面试和系统相关问题。请问有什么可以帮您？' }
])
const suggestedQuestions = ref(['自我介绍怎么说？', '如何上传简历？', '面试报告怎么看？'])
const chatBody = ref(null)

// AI回答数据
const aiAnswers = [
  // 面试准备类
  {
    keywords: ['自我介绍', '介绍一下自己'],
    answer: '自我介绍应包含四个关键要素：1. 专业背景（学校/专业）2. 核心技能（技术栈/专业能力）3. 项目亮点（量化成果）4. 岗位契合点。示例："我是XX大学计算机专业应届生，精通Python和Django开发，曾主导校园智能排课系统开发，使选课效率提升40%，这与贵司教育科技岗位高度契合。"',
    follow: [
      '如何突出应届生优势？',
      '转行人士如何自我介绍？',
      '自我介绍时间控制在几分钟？'
    ]
  },
  {
    keywords: ['如何突出应届生优势？'],
    answer: `应届生优势三板斧：
1. 学习能力：展示快速掌握新技术（例：1个月自学通过AWS认证）
2. 项目潜力：突出学术/竞赛项目中的创新点（例：数学建模大赛提出新算法）
3. 可塑性：强调适应企业文化（例：参与开源项目协作）
▶ 系统支持：使用"简历实验室"生成成长性评估报告`
  },
  {
    keywords: ['转行人士如何自我介绍？'],
    answer: `转行黄金公式：可迁移能力×行业洞察
1. 能力转化：原行业技能在新场景的应用（例：销售转产品：用户需求洞察能力）
2. 学习证明：3个月掌握核心技能的证书/项目
3. 行业调研：展示目标行业的深度分析报告
▶ 系统支持：开启"跨行业适配"功能生成能力映射图`
  },
  
  // 薪资谈判类
  {
    keywords: ['谈薪', '薪资', '工资'],
    answer: '谈薪三步骤：1. 调研（智联/脉脉查岗位薪资范围）2. 锚定（自身价值+市场行情）3. 弹性表达（范围而非固定值）。话术模板："基于我的3年全栈经验和本地市场行情，期望薪资在18-22K范围，具体可结合贵司福利体系协商。"',
    follow: [
      '被压价时如何应对？',
      '如何评估福利包价值？',
      '谈薪的最佳时机？'
    ]
  },
  {
    keywords: ['被压价时如何应对？'],
    answer: `三步反制策略：
1. 价值重申：即时调出能力雷达图展示核心竞争力
2. 福利置换：拆分薪资结构（例："基础薪资可议，但需补充期权/培训")
3. 竞争杠杆：委婉暗示其他offer（例："某公司给出25K，但更认可贵司平台")
▶ 系统支持：使用"薪资计算器"模拟不同方案总包价值`
  },
  {
    keywords: ['如何评估福利包价值？'],
    answer: `福利量化公式：
总价值 = 基础薪资×1.3 + 期权现值×0.7 + 培训资源×0.5
▶ 操作指南：
1. 期权估值：用"期权计算器"输入行权价/稀释比例
2. 培训折算：行业认证=市场价70%（例：PMP≈8000元）
3. 隐藏福利：食堂/班车等按每月1500元折算
▶ 系统支持：上传offer邮件自动生成福利对比表`
  },
  
  // 项目经验类
  {
    keywords: ['项目经验'],
    answer: '项目描述黄金公式：STAR-V = 情境(Situation)+任务(Task)+行动(Action)+结果(Result)+价值(Value)。示例："在电商系统重构项目（情境）中，我负责高并发优化（任务），通过Redis缓存+分库分表方案（行动），QPS从800提升至3500（结果），该方案被纳入团队技术规范（价值）。"',
    follow: [
      '技术项目如何量化？',
      '非技术岗位如何描述项目？',
      '没有数据如何展示成果？'
    ]
  },
  {
    keywords: ['技术项目如何量化？'],
    answer: `五大量化维度：
1. 性能指标：响应时间↓50%/吞吐量↑3倍
2. 成本收益：服务器成本降低200万/年
3. 质量数据：BUG率从5%降至0.8%
4. 效率提升：部署时间从2小时→10分钟
5. 行业影响：方案被Apache项目收录
▶ 系统操作：在"项目实验室"输入参数自动生成数据看板`
  },
  {
    keywords: ['非技术岗位如何描述项目？'],
    answer: `价值量化方法论：
1. 市场类：获客成本↓30%（原200元/人→140元）
2. 运营类：用户留存率↑15%（从60%→69%）
3. 设计类：方案采纳率90%（竞标5中4）
4. 管理类：项目交付准时率从70%→95%
▶ 系统支持：使用"价值计算器"自动转换成果为商业语言`
  },
  
  // 面试报告类
  {
    keywords: ['面试报告', '报告怎么看'],
    answer: '报告包含四个维度：1. 能力雷达图（6项核心能力）2. 多模态分析（语音流畅度/微表情管理）3. 逐题诊断（STAR-V模型应用）4. 成长路径（定制学习计划）。重点关注分数<6的红色区域。',
    follow: [
      '如何提升语言表达分？',
      '微表情管理技巧？',
      '报告中的能力雷达图解读'
    ]
  },
  {
    keywords: ['如何提升语言表达分？'],
    answer: `三维提升方案：
1. 结构优化：强制使用PREP模型
   - 观点(Point)：结论先行
   - 原因(Reason)：列2-3个依据
   - 案例(Example)：数据/用户故事支撑
   - 重申观点(Point)
2. 语速控制：180-220字/分钟为黄金区间
3. 情感注入：关键语句加重音（系统情感曲线指导）
▶ 系统训练：开启"结构引导"实时提示框架`
  },
  {
    keywords: ['微表情管理技巧？'],
    answer: `微表情控制矩阵：
| 场景        | 推荐表情       | 训练方法               |
|-------------|---------------|-----------------------|
| 阐述观点    | 坚定注视       | 摄像头红点追踪练习     |
| 遇到挑战    | 从容微笑       | 压力场景表情模拟       |
| 倾听问题    | 轻微点头       | 头部稳定度检测仪       |
▶ 系统支持：开启"表情实验室"进行情景训练`
  },
  
  // 压力面试专题
  {
    keywords: ['压力面试', '高压问题'],
    answer: '压力面试破解三原则：1. 情绪隔离（把问题当技术需求）2. 结构化拆解（用框架回应质疑）3. 可控暴露（承认部分不足但展示改进）。示例当被质疑"你的方案太理想化"时："确实需要平衡理想与现实（承认），我通过三步落地：先用MVP验证核心假设（拆解），预留30%缓冲资源（务实），分阶段交付价值（可控）。"',
    follow: [
      '如何应对挑衅性问题？',
      '被追问"还有吗"怎么办？',
      '遇到不懂的问题如何应对'
    ]
  },
  {
    keywords: ['如何应对挑衅性问题？'],
    answer: `反制四步法：
1. 情绪缓冲：停顿3秒+微笑（系统监测心率）
2. 重新定义："这是个关于XX能力的考察"（识别意图）
3. 框架回应：使用STAR-V模型
4. 反客为主："这正是我选择贵司的原因——重视深度思考"
▶ 系统训练：开启"高压沙盒"模拟挑衅场景`
  },
  {
    keywords: ['被追问"还有吗"怎么办？'],
    answer: `思维抽屉技术：
1. 第一层：核心观点（已陈述）
2. 第二层：延伸维度（行业/技术/用户）
3. 第三层：反向视角（失败案例/局限性）
4. 终极回应："基于现有信息，我的主要观点是..."
▶ 系统支持：使用"思维导图"工具预演回答层次`
  },
  
  // 数字人面试专题
  {
    keywords: ['数字人', 'AI面试官'],
    answer: '数字人面试官三大模式：1. 基础版（通用问题库）2. 企业定制版（复刻名企面试风格）3. 压力测试版（突发打断/质疑）。特色功能：实时微表情分析、智能追问、跨文化面试模拟（如日企鞠躬礼仪检测）。',
    follow: [
      '如何选择面试场景？',
      '数字人比真人优势？',
      '能模拟外企面试吗'
    ]
  },
  {
    keywords: ['如何选择面试场景？'],
    answer: `场景选择矩阵：
| 用户目标       | 推荐场景              | 功能亮点               |
|----------------|-----------------------|------------------------|
| 技术岗突击     | 白板编程沙盘          | 实时代码评审           |
| 外企适应       | 跨文化会议室          | 礼仪检测+实时翻译      |
| 高管面试       | 压力挑战室            | 董事会级别刁钻问题     |
▶ 系统操作：完成"岗位测评"获取智能推荐`
  },
  {
    keywords: ['数字人比真人优势？'],
    answer: `五大不可替代价值：
1. 数据沉淀：每次面试生成能力基线
2. 无限迭代：同一问题多版本回答对比
3. 风险预演：模拟200+突发场景
4. 微观洞察：0.1秒级微表情捕捉
5. 公正评估：消除人为偏见
▶ 案例：某学员通过20次数字人训练，面试通过率提升300%`
  }
];

function toggleUserMenu() {
  showUserMenu.value = !showUserMenu.value
}

function logout() {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  isLogin.value = false
  showUserMenu.value = false
  router.push('/')
}

function send() {
  if (!input.value.trim()) return
  const userMsg = input.value.trim()
  messages.value.push({ role: 'user', text: userMsg })
  input.value = ''
  isAiResponding.value = true // 开始加载
  nextTick(scrollToBottom)

  setTimeout(() => {
    const ai = getAiAnswer(userMsg)
    messages.value.push({ role: 'ai', text: ai.answer })
    suggestedQuestions.value = ai.follow || []
    isAiResponding.value = false // 结束加载
    nextTick(scrollToBottom)
  }, 800) // 模拟网络延迟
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

// 点击页面其他地方关闭下拉
onMounted(async () => {
  document.addEventListener('click', closeUserMenu)
  // 新增：获取用户头像
  const token = localStorage.getItem('token')
  if (token) {
    try {
      const res = await api.user.getUserInfo()
      if (res && res.data && res.data.avatar) {
        userAvatar.value = res.data.avatar || '/img/df.png';
          console.log(userAvatar.value);
        
      } else {
        userAvatar.value = defaultAvatar
      }
    } catch (e) {
      userAvatar.value = defaultAvatar
    }
  } else {
    userAvatar.value = defaultAvatar
  }
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  document.removeEventListener('click', closeUserMenu)
  window.removeEventListener('resize', handleResize)
})

function closeUserMenu(e) {
  if (!e.target.closest('.user-avatar-dropdown')) {
    showUserMenu.value = false
  }
}

// Animation visibility states
const isVisible = ref({
  banner: false,
  team: false,
  services: false,
  agency: false,
  stats: false,
  feature: false,
  testimonial: false,
  post: false
})

// Animated statistics
const animatedStats = ref({
  fields: 0,
  students: 0,
  interviews: 0,
  success: 0
})

// Section refs
const teamSection = ref(null)
const servicesSection = ref(null)
const agencySection = ref(null)
const statsSection = ref(null)
const featureSection = ref(null)
const testimonialSection = ref(null)
const postSection = ref(null)

// Services data
const services = ref([
  {
    title: '视频面试模拟',
    description: '真实面试场景模拟，支持多种岗位类型，AI面试官实时互动',
    icon: 'fa fa-video-camera',
    iconClass: 'si_1'
  },
  {
    title: '多模态分析',
    description: '语音情感分析、微表情识别、肢体语言评估，全方位能力评测',
    icon: 'fa fa-bar-chart',
    iconClass: 'si_2'
  },
  {
    title: '智能反馈',
    description: '生成详细评测报告，能力雷达图，针对性改进建议',
    icon: 'fa fa-brain',
    iconClass: 'si_3'
  },
  {
    title: '个性化学习',
    description: '根据评测结果推荐学习资源，定制化提升路径',
    icon: 'fa fa-graduation-cap',
    iconClass: 'si_4'
  },
  {
    title: '简历优化',
    description: 'AI驱动的简历制作工具，匹配岗位需求，提升通过率',
    icon: 'fa fa-file-text',
    iconClass: 'si_5'
  },
  {
    title: '题库资源',
    description: '涵盖AI、大数据、物联网等技术领域的专业面试题库',
    icon: 'fa fa-database',
    iconClass: 'si_6'
  }
])

// Methods
const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
    mobileMenuOpen.value = false
  }
}

const subscribe = () => {
  if (email.value) {
    alert(`感谢订阅！我们将向 ${email.value} 发送最新信息`)
    email.value = ''
  } else {
    alert('请输入有效的邮箱地址')
  }
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

const openVideoModal = () => {
  showVideoModal.value = true
  document.body.style.overflow = 'hidden'
}

const closeVideoModal = () => {
  showVideoModal.value = false
  document.body.style.overflow = 'auto'
}

// Scroll animations
const handleScroll = () => {
  const scrollY = window.scrollY
  
  // Navbar fixed
  isNavbarFixed.value = scrollY >= 295
  
  // Scroll to top button
  showScrollTop.value = scrollY > 300
  
  // Check visibility for animations
  const sections = [
    { ref: teamSection, key: 'team' },
    { ref: servicesSection, key: 'services' },
    { ref: agencySection, key: 'agency' },
    { ref: statsSection, key: 'stats' },
    { ref: featureSection, key: 'feature' },
    { ref: testimonialSection, key: 'testimonial' },
    { ref: postSection, key: 'post' }
  ]
  
  sections.forEach(({ ref, key }) => {
    if (ref.value && !isVisible.value[key]) {
      const rect = ref.value.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.8) {
        isVisible.value[key] = true
        
        // Trigger counter animation for stats section
        if (key === 'stats') {
          animateCounters()
        }
      }
    }
  })
  
  // Banner is always visible
  if (scrollY < window.innerHeight) {
    isVisible.value.banner = true
  }
}

// Counter animation
const animateCounters = () => {
  const targets = { fields: 10, students: 10, interviews: 50, success: 85 }
  const duration = 2000
  const steps = 60
  const stepDuration = duration / steps
  
  Object.keys(targets).forEach(key => {
    let current = 0
    const target = targets[key]
    const increment = target / steps
    
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        animatedStats.value[key] = target
        clearInterval(timer)
      } else {
        animatedStats.value[key] = Math.floor(current)
      }
    }, stepDuration)
  })
}

// Initialize parallax
const initParallax = () => {
  if (window.Parallax) {
    const parallaxElement = document.getElementById('parallax')
    if (parallaxElement) {
      new window.Parallax(parallaxElement)
    }
  }
}

// Initialize WOW animations
const initWOW = () => {
  if (window.WOW) {
    new window.WOW().init()
  }
}

// Preloader
const hidePreloader = () => {
  setTimeout(() => {
    showPreloader.value = false
  }, 1500)
}

// Lifecycle
onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  
  // Initial scroll check
  nextTick(() => {
    handleScroll()
    hidePreloader()
    initParallax()
    initWOW()
  })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const goToInterview = () => {
  router.push('/interview')
}

const isDesktop = ref(window.innerWidth >= 992)

function handleResize() {
  isDesktop.value = window.innerWidth >= 992
  if (isDesktop.value) {
    mobileMenuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
  // ... existing code ...
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  // ... existing code ...
})

const goToTips = () => {
  router.push('/tips')
}

const goToFeedback = () => {
  router.push('/feedback')
}
</script>

<style scoped>
/* Import external libraries */
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css');
@import url('https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css');
@import url('https://fonts.googleapis.com/css?family=Muli:400,600,700|Work+Sans:400,500,600,700|Dancing+Script:400,700');

/* CSS Variables */
:root {
  --primary-color: #8c4eff;
  --primary-dark: #7a42e6;
  --secondary-color: #b76dfe;
  --accent-color: #ff8d68;
  --text-primary: #282828;
  --text-secondary: #666;
  --bg-light: #f8f9ff;
  --white: #ffffff;
}

/* Base Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.interview-platform {
  font-family: "Work Sans", sans-serif;
  line-height: 1.6;
  color: var(--text-primary);
  overflow-x: hidden;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 15px;
}

/* Parallax Container */
#parallax {
  overflow: hidden;
  display: block;
}

/* Header Styles */
.main_header_area {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9999;
  /* padding-top: 60px; */
  transition: all 0.3s ease;
}

.main_header_area.navbar_fixed {
  position: fixed;
  top: -70px;
  padding: 0;   
  background-color: white;
  box-shadow: 0px 0px 34px 0px rgba(167, 120, 255, 0.35);
  transform: translateY(70px);
  transition: transform 500ms ease, background 200ms ease;
}

.header_menu {
  display: flex;
  justify-content: flex-end;
  padding: 24px 0;
}

.navbar {
  padding: 0;
  width: 100%;
  display: inline-block;
}

.navbar-brand {
  line-height: 55px;
  padding: 0;
}

.navbar-brand img {
  height: 40px;
  transition: all 0.3s ease;
}

.navbar_supported {
  float: right;
}

.navbar_supported ul {
  width: 100%;
  padding-left: 32px;
  list-style: none;
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav-link {
  color: rgba(225, 225, 225, 0.8) !important;
  margin: 0 20px;
  font: 400 18px/55px "Work Sans", sans-serif;
  letter-spacing: 0.25px;
  position: relative;
  text-transform: uppercase;
  text-decoration: none;
  transition: all 0.3s ease;
}

.nav-link:hover,
.nav-link.active {
  color: white !important;
}

.navbar_fixed .nav-link {
  color: var(--text-primary) !important;
  line-height: 50px;
}

.navbar_fixed .nav-link:hover {
  color: var(--primary-color) !important;
}

.theme_btn {
  color: var(--white) !important;
  background: var(--primary-color);
  text-align: center !important;
  font: 600 18px/55px "Muli", sans-serif;
  display: inline-block;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  padding: 0 20px;
  min-width: 136px;
  text-decoration: none;
  transition: all 0.3s ease;
  border-radius: 5px;
}

.theme_btn:hover {
  background: var(--secondary-color);
  color: var(--white) !important;
  transform: translateY(-2px);
}

.navbar_fixed .theme_btn {
  background: var(--secondary-color);
  color: var(--white) !important;
}

/* Mobile Menu */
.navbar-toggler {
  display: none;
  border: none;
  background: transparent;
  font-size: 28px;
  margin-right: 10px;
  outline: none;
}

.navbar-toggler-icon {
  display: block;
  width: 28px;
  height: 3px;
  background: #333;
  border-radius: 2px;
  position: relative;
}

.navbar-toggler-icon::before,
.navbar-toggler-icon::after {
  content: '';
  display: block;
  width: 28px;
  height: 3px;
  background: #333;
  border-radius: 2px;
  position: absolute;
  left: 0;
  transition: 0.3s;
}

.navbar-toggler-icon::before {
  top: -9px;
}

.navbar-toggler-icon::after {
  top: 9px;
}

@media (max-width: 991px) {
  .navbar-toggler {
    display: block;
  }
  
  .navbar_supported {
    position: absolute;
    top: 60px;
    left: 0;
    right: 0;
    background: #fff;
    z-index: 1000;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    transition: all 0.3s;
    padding: 20px 0;
  }
  
  .navbar_supported ul {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .navbar_supported li {
    width: 100%;
    margin: 10px 0;
  }
}

/* Banner Styles */
.banner_area {
  background: url(@/assets/images/top-banner-bg-2.png) no-repeat top right;
  display: block;
  overflow: hidden;
  padding: 300px 0 0px;
  position: relative;
  z-index: 1;
  color: var(--white);
  text-align: center;
}

.banner_area .layer {
  position: absolute;
  z-index: -1;
}

.banner_area .banner_bg {
  left: 0 !important;
  top: 0 !important;
  bottom: 0 !important;
  width: 100%;
  height: 100%;
  opacity: 0.1;
}

.banner_area .layer_1 {
  left: 115px !important;
  top: 470px !important;
}

.banner_area .layer_2 {
  left: 270px !important;
  top: 250px !important;
}

.banner_area h2 {
  font: 700 65px/75px "Work Sans", sans-serif;
  color: var(--white);
  max-width: 800px;
  margin: 0 auto;
}

.banner_area p {
  font: 400 25px/38px "Muli", sans-serif;
  color: rgba(255, 255, 255, 0.9);
  max-width: 700px;
  margin: 0 auto;
  padding: 55px 0 130px;
}

/* Design Team Area */
.design_team_area {
  position: relative;
  padding: 0px 0;
  background: var(--white);
}

.team_top_img {
  position: absolute;
  top: -265px;
  left: 0;
  z-index: -1;
}

.design_team_area h2 {
  font: 600 45px/62px "Work Sans", sans-serif;
  color: var(--text-primary);
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
  padding-bottom: 70px;
}

.design_team_area p {
  font: 400 22px/38px "Work Sans", sans-serif;
  color: var(--text-primary);
  text-align: center;
  max-width: 900px;
  margin: 0 auto;
  padding-bottom: 105px;
}

.team_designer {
  position: relative;
  display: flex;
  align-items: center;
  gap: 2rem;
}

.video_area {
  max-width: 650px;
  background: var(--primary-color);
  text-align: center;
  padding: 60px;
  border-radius: 15px;
  color: var(--white);
  margin-top: 80px;
}

.video_area h3 {
  font: 500 38px/55px "Work Sans", sans-serif;
  color: var(--white);
  padding-bottom: 50px;
}

.popup-youtube {
  height: 134px;
  width: 134px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  line-height: 134px;
  display: block;
  margin: 0 auto;
  border: 18px solid rgba(255, 255, 255, 0.1);
  position: relative;
  transition: all 0.3s ease;
  text-decoration: none;
  color: var(--white);
}

.popup-youtube:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.05);
}

.popup-youtube::before {
  content: '';
  height: 144px;
  width: 144px;
  position: absolute;
  top: -23px;
  left: -23px;
  border: 18px solid rgba(255, 255, 255, 0.2);
  border-radius: 100%;
  animation: pulse 2s infinite;
  z-index: 0;
}

@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(1.2);
    opacity: 0;
  }
}

.popup-youtube i::before {
  color: var(--white);
  font-size: 42px;
  line-height: 134px;
}

.video_area h6 {
  font: 400 18px/1 "Work Sans", sans-serif;
  color: var(--white);
  padding-top: 35px;
}

.designe_img {
  flex: 1;
  text-align: right;
}

.designe_img img {
  max-width: 100%;
  border-radius: 15px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

/* Services Area */
.services_area {
  display: block; 
  position: relative;
  z-index: 1;
  background: var(--bg-light);
}

.services_area .layer_1 {
  top: -130px !important;
  width: 100%;
  z-index: -1;
  position: absolute !important;
}

.tittle {
  font: 600 45px/62px "Work Sans", sans-serif;
  color: var(--text-primary);
  position: relative;
  text-align: center;
  z-index: 1;
  margin-bottom: 0px;
}

.tittle::after {
  content: "Services";
  font: 700 100px/1 "Dancing Script", cursive;
  color: #f2f9ff;
  position: absolute;
  left: 0;
  right: 0;
  text-align: center;
  bottom: 0;
  z-index: -1;
}

.services_row {
  padding-top: 115px;
}

.services_items {
  padding: 60px 45px 50px;
  border-radius: 15px;
  box-shadow: 0px 10px 30px rgba(140, 78, 255, 0.15);
  margin-bottom: 30px;
  background: var(--white);
  transition: all 0.3s ease;
  display: flex;
  align-items: flex-start;
  gap: 30px;
}

.services_items:hover {
  transform: translateY(-10px);
  box-shadow: 0px 20px 50px rgba(140, 78, 255, 0.25);
}

.services_icons {
  width: 80px;
  height: 80px;
  text-align: center;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--white);
  font-size: 2rem;
  flex-shrink: 0;
}

.si_1 { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
.si_2 { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); }
.si_3 { background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); }
.si_4 { background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); }
.si_5 { background: linear-gradient(135deg, #fa709a 0%, #fee140 100%); }
.si_6 { background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%); }

.media-body a {
  font: 700 24px/1 "Muli", sans-serif;
  color: var(--text-primary);
  text-decoration: none;
  display: block;
  margin-bottom: 1rem;
}

.media-body a:hover {
  color: var(--primary-color);
}

.media-body p {
  font-family: "Muli", sans-serif;
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.6;
}

/* Best Agency Area */
.best_agency_area {
  background: var(--white);
  padding: 100px 0;
}

.best_agency_area .agency_text {
  margin-top: 100px;
}

.agency_text h2 {
  font: 600 45px/62px "Work Sans", sans-serif;
  color: var(--text-primary);
  position: relative;
  z-index: 1;
  margin-bottom: 20px;
}

.agency_text h2::after {
  content: "About Agency";
  font: 700 100px/1 "Dancing Script", cursive;
  color: #f2f9ff;
  position: absolute;
  left: -40px;
  text-align: center;
  bottom: 0;
  z-index: -1;
}

.agency_text p {
  font: 400 22px/38px "Work Sans", sans-serif;
  color: var(--text-secondary);
  max-width: 585px;
  padding-top: 30px;
  margin-bottom: 30px;
}

.agency_img {
  padding-top: 55px;
  padding-left: 0;
}

.agency_img img {
  max-width: 100%;
  border-radius: 15px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

/* Statistics Area */
.happy_customer_ara {
  display: block;
  overflow: hidden;
  background: var(--bg-light);
  padding: 0px 0 50px;
}

.years_field {
  text-align: center;
}

.years_field h2 {
  background: var(--primary-color);
  color: var(--white);
  font: 700 118px/190px "Work Sans", sans-serif;
  width: 240px;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: 25px solid rgba(140, 78, 255, 0.3);
  margin: 0 auto;
  transition: transform 0.3s ease;
}

.years_field h2:hover {
  transform: scale(1.05);
}

.years_field h6 {
  font: 400 20px/1 "Work Sans", sans-serif;
  color: var(--text-primary);
  padding-top: 25px;
}

.customer {
  background: var(--white);
  box-shadow: 0px 22px 30px rgba(0, 0, 0, 0.1);
  text-align: center;
  padding: 40px 20px;
  margin-top: 50px;
  border-radius: 15px;
  transition: transform 0.3s ease;
  height: 100%;
}

.customer:hover {
  transform: translateY(-5px);
}

.customer h4 {
  font: 400 20px/1 "Work Sans", sans-serif;
  color: var(--text-primary);
  padding-bottom: 25px;
}

.customer h2 {
  color: var(--primary-color);
  font-size: 30px;
  font-weight: 600;
}

.customer h2 span {
  font-size: 60px;
}

/* Feature Work Area */
.feature_work_area {
  display: block;
  overflow: hidden;
  position: relative;
  padding: 160px 0 100px;
  background: var(--white);
}

.feature_work_area .layer_1 {
  top: 320px !important;
  left: 0 !important;
}

.feature_work_area .tittle::after {
  content: "Our Work";
}

.feature_img img {
  max-width: 100%;
  border-radius: 15px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.feature_content {
  padding-left: 30px;
}

.feature_content h2 {
  color: var(--text-primary);
  font: 600 45px/62px "Work Sans", sans-serif;
  margin-bottom: 30px;
}

.feature_content p {
  font: 400 19px/38px "Muli", sans-serif;
  color: var(--text-secondary);
  padding-right: 20px;
  margin-bottom: 40px;
}

.feature-highlights {
  margin-bottom: 40px;
}

.highlight-item {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
}

.highlight-item i {
  color: var(--primary-color);
  font-size: 18px;
}

.highlight-item span {
  font-weight: 500;
  color: var(--text-primary);
}

/* Testimonial Area - 简洁版本 */
.testimonial_area_clean {
  display: block;
  overflow: hidden;
  padding: 120px 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  color: var(--white);
}

.testimonial_content_clean {
  position: relative;
  z-index: 2;
}

.testimonial_img_clean img {
  max-width: 100%;
  border-radius: 15px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
}

.testimonial_text_clean {
  padding-left: 50px;
}

.testimonial_text_clean h2 {
  font: 600 45px/1 "Work Sans", sans-serif;
  color: var(--white);
  margin-bottom: 20px;
}

.testimonial_text_clean h6 {
  font: 400 22px/1 "Work Sans", sans-serif;
  color: #ffd700;
  margin-bottom: 30px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.testimonial_text_clean h6::before {
  content: "⭐";
  font-size: 20px;
}

.testimonial_text_clean p {
  font: 400 19px/38px "Muli", sans-serif;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 40px;
  font-style: italic;
  position: relative;
  padding-left: 30px;
}

.testimonial_text_clean p::before {
  content: "";
  font-size: 60px;
  color: rgba(255,255,255,0.3);
  position: absolute;
  left: 0;
  top: -10px;
  font-family: serif;
}

.testimonial {
  background: rgba(255, 255, 255, 0.3);
  position: absolute;
  left: 0;
  top: -10px;
  font-family: serif;
}

.testimonial_author h4 {
  font: 600 22px/1 "Work Sans", sans-serif;
  color: var(--white);
  margin-bottom: 10px;
}

.testimonial_author h6 {
  font: 400 16px/1 "Work Sans", sans-serif;
  color: rgba(255, 255, 255, 0.8);
}

.testimonial_author h6::before {
  display: none;
}

/* Latest Post Area */
.latest_post_area {
  display: block;
  overflow: hidden;
  background: var(--bg-light);
  padding: 100px 0;
}

.latest_post_heding h2 {
  font: 600 45px/62px "Work Sans", sans-serif;
  color: var(--text-primary);
  text-align: left;
  margin-bottom: 20px;
}

.latest_post_heding p {
  font: 400 22px/38px "Work Sans", sans-serif;
  color: var(--text-secondary);
  text-align: left;
}

.latest_post {
  background: var(--white);
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.latest_post:hover {
  transform: translateY(-5px);
}

.latest_post .heding {
  padding: 30px;
  text-decoration: none;
  color: var(--text-primary);
  display: block;
}

.latest_post .heding span {
  display: block;
  margin-bottom: 10px;
}

.latest_post .heding span:first-child {
  font: 400 22px/26px "Work Sans", sans-serif;
  font-weight: 600;
}

.latest_post .heding span:last-child {
  color: var(--text-secondary);
  font-size: 16px;
}

.latest_post_img {
  display: block;
}

.latest_post_img img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

/* Footer */
.footer_area {
  display: block;
  overflow: hidden;
  background: var(--text-primary);
  color: var(--white);
  position: relative;
}

.email_us {
  margin: 0 70px 100px;
  padding: 70px 80px;
  overflow: hidden;
  background-color: var(--white);
  box-shadow: 0px 18px 34px rgba(0, 0, 0, 0.15);
  border-radius: 15px;
}

.email_us .input-group {
  border-radius: 15px;
  border: 1px solid #f1f1f1;
  transition: all 300ms linear 0s;
  overflow: hidden;
}

.email_us .input-group:hover {
  border-color: var(--primary-color);
}

.email_us .form-control {
  border-radius: 15px;
  box-shadow: none;
  outline: none;
  padding: 0 45px;
  font: 400 16px/80px "Work Sans", sans-serif;
  color: #c9c9c9;
  height: auto;
  border: 0;
  text-align: center;
  display: block;
  margin: auto;
}

.email_us .input-group-text {
  font: 400 20px/80px "Work Sans", sans-serif;
  box-shadow: none;
  outline: none;
  color: var(--white);
  min-width: 307px;
  background: var(--primary-color);
  text-align: center;
  display: block;
  border: 0;
  padding: 0;
  cursor: pointer;
  border-radius: 15px !important;
  transition: all 0.3s ease;
}

.email_us .input-group-text:hover {
  background: var(--secondary-color);
}

.footer_inner {
  padding-bottom: 30px;
}

.footer_logo img {
  max-width: 100%;
  margin-bottom: 30px;
}

.footer_logo p {
  font: 400 18px/36px "Work Sans", sans-serif;
  color: #ccc;
  padding: 33px 0 45px;
}

.footer_logo h6 {
  font: 400 18px/36px "Work Sans", sans-serif;
  color: #ccc;
}

.footer_logo h6 i {
  padding-right: 20px;
  color: var(--primary-color);
  font-size: 20px;
}

.footer_social {
  padding-top: 30px;
  list-style: none;
  display: flex;
  gap: 10px;
}

.footer_social li a {
  width: 45px;
  height: 45px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--white);
  font-size: 18px;
  text-align: center;
  border-radius: 50%;
  background: var(--primary-color);
  transition: all 0.3s ease;
}

.footer_social li a:hover {
  background: var(--secondary-color);
  transform: translateY(-3px);
}

.footer_widget {
  padding: 0;
  padding-left: 100px;
}

.footer_widget h4 {
  font: 600 20px/1 "Work Sans", sans-serif;
  color: var(--white);
  padding-bottom: 45px;
  margin-top: -5px;
  text-transform: uppercase;
}

.footer_nav {
  list-style: none;
}

.footer_nav li a {
  font: 400 18px/42px "Work Sans", sans-serif;
  color: #ccc;
  text-decoration: none;
  transition: color 0.3s ease;
}

.footer_nav li a:hover {
  color: var(--primary-color);
}

.footer_widget address {
  font: 400 18px/36px "Work Sans", sans-serif;
  color: #ccc;
}

.footer_widget address a {
  color: #ccc;
  display: block;
  text-decoration: none;
  transition: color 0.3s ease;
}

.footer_widget address a:hover {
  color: var(--primary-color);
}

.footer_widget address .mail {
  padding-top: 20px;
}

.fw_2 {
  padding-left: 35px;
}

.fw_3 {
  padding-left: 50px;
}

.copy_right {
  display: block;
  overflow: hidden;
  text-align: center;
  padding: 24px 0;
  border-top: 1px solid #444;
}

.copy_right p {
  font: 400 16px/32px "Muli", sans-serif;
  color: #ccc;
}

.copy_right p a {
  color: var(--primary-color);
  text-decoration: none;
}

.copy_right p a:hover {
  color: var(--secondary-color);
}

/* Scroll Top Button */
.scroll-top {
  position: fixed;
  right: 30px;
  bottom: 30px;
  height: 50px;
  width: 50px;
  cursor: pointer;
  background: var(--primary-color);
  border: 0;
  border-radius: 50%;
  box-shadow: 0 5px 15px rgba(140, 78, 255, 0.3);
  z-index: 999;
  color: var(--white);
  transition: all 0.3s ease;
}

.scroll-top:hover {
  background: var(--secondary-color);
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(140, 78, 255, 0.4);
}

/* Video Modal */
.video-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
}

.modal-content {
  position: relative;
  background: var(--white);
  border-radius: 15px;
  overflow: hidden;
  max-width: 90%;
  max-height: 90%;
}

.close-btn {
  position: absolute;
  top: 15px;
  right: 20px;
  background: rgba(0, 0, 0, 0.5);
  color: var(--white);
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 24px;
  z-index: 10001;
  transition: all 0.3s ease;
}

.close-btn:hover {
  background: rgba(0, 0, 0, 0.7);
}

.video-container {
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 56.25%;
}

.video-container iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

/* Preloader */
.preloader {
  position: fixed;
  left: 0px;
  top: 0px;
  width: 100%;
  height: 100%;
  z-index: 999999;
  background-color: var(--white);
  background-position: center center;
  background-repeat: no-repeat;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='20' fill='%238c4eff'%3E%3Canimate attributeName='r' values='20;30;20' dur='1s' repeatCount='indefinite'/%3E%3C/circle%3E%3C/svg%3E");
}

/* Animation Classes */
.animate__animated {
  animation-duration: 1s;
  animation-fill-mode: both;
}

.animate__fadeInUp {
  animation-name: fadeInUp;
}

.animate__fadeInLeft {
  animation-name: fadeInLeft;
}

.animate__fadeInRight {
  animation-name: fadeInRight;
}

.animate__bounceInLeft {
  animation-name: bounceInLeft;
}

.animate__bounceInRight {
  animation-name: bounceInRight;
}

.animate__delay-1s {
  animation-delay: 0.3s;
}

.animate__delay-2s {
  animation-delay: 0.6s;
}

.animate__delay-3s {
  animation-delay: 0.9s;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translate3d(0, 100%, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes fadeInLeft {
  from {
    opacity: 0;
    transform: translate3d(-100%, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translate3d(100%, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes bounceInLeft {
  from, 60%, 75%, 90%, to {
    animation-timing-function: cubic-bezier(0.215, 0.610, 0.355, 1.000);
  }
  0% {
    opacity: 0;
    transform: translate3d(-3000px, 0, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(25px, 0, 0);
  }
  75% {
    transform: translate3d(-10px, 0, 0);
  }
  90% {
    transform: translate3d(5px, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes bounceInRight {
  from, 60%, 75%, 90%, to {
    animation-timing-function: cubic-bezier(0.215, 0.610, 0.355, 1.000);
  }
  from {
    opacity: 0;
    transform: translate3d(3000px, 0, 0);
  }
  60% {
    opacity: 1;
    transform: translate3d(-25px, 0, 0);
  }
  75% {
    transform: translate3d(10px, 0, 0);
  }
  90% {
    transform: translate3d(-5px, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

/* AI助手悬浮按钮样式 */
.ai-assistant-float {
  position: fixed;
  left: 32px;
  bottom: 120px;
  z-index: 3000;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(102, 126, 234, 0.25);
  padding: 10px 12px 8px 12px;
  cursor: pointer;
  transition: transform 0.18s, box-shadow 0.18s;
  width: 64px;
}

.ai-assistant-float:hover {
  transform: translateY(-4px) scale(1.06);
  box-shadow: 0 8px 32px rgba(102, 126, 234, 0.35);
}

.ai-assistant-float-icon {
  font-size: 32px;
  color: #fff;
  margin-bottom: 4px;
}

.ai-assistant-float-text {
  font-size: 14px;
  color: #fff;
  font-weight: 600;
  text-align: center;
  letter-spacing: 1px;
  line-height: 1.1;
}

/* AI助手弹框样式 */
.ai-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
}

.ai-modal-content {
  position: relative;
  max-width: 90%;
  max-height: 90%;
  width: 480px;
  height: 600px;
}

.ai-assistant-container {
  width: 100%;
  height: 100%;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 32px rgba(102,126,234,0.08);
  display: flex;
  flex-direction: column;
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
  justify-content: space-between;
  gap: 10px;
}

.chat-header span {
  display: flex;
  align-items: center;
  gap: 10px;
}

.close-ai-btn {
  background: none;
  border: none;
  color: #666;
  font-size: 18px;
  cursor: pointer;
  padding: 5px;
  border-radius: 50%;
  transition: background 0.2s;
}

.close-ai-btn:hover {
  background: #f3f4f6;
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

/* Responsive Design */
@media (max-width: 1199px) {
  .banner_area h2 {
    font-size: 50px;
    line-height: 60px;
  }
  
  .team_designer {
    flex-direction: column;
    gap: 3rem;
  }
  
  .video_area {
    max-width: 100%;
    margin: 0 auto;
  }
}

@media (max-width: 991px) {
  .main_header_area {
    padding: 0;
  }
  
  .navbar-toggler {
    display: block;
  }
  
  .navbar_supported {
    display: none;
    width: 100%;
    background: var(--primary-color);
    border-radius: 10px;
    margin-top: 20px;
    padding: 20px;
  }
  
  .navbar_supported.show {
    display: block;
  }
  
  .navbar_supported ul {
    flex-direction: column;
    padding-left: 0;
    gap: 0;
  }
  
  .navbar_supported ul li {
    width: 100%;
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .navbar_supported ul li:last-child {
    border-bottom: none;
  }
  
  .nav-link {
    color: var(--white) !important;
    padding: 15px 0;
    display: block;
    text-align: left;
  }
  
  .banner_area {
    padding: 200px 0 100px;
  }
  
  .banner_area h2 {
    font-size: 40px;
    line-height: 50px;
  }
  
  .banner_area p {
    font-size: 18px;
    padding: 30px 0 50px;
  }
  
  .design_team_area {
    padding: 100px 0;
  }
  
  .design_team_area h2 {
    font-size: 35px;
    line-height: 45px;
    padding-bottom: 40px;
  }
  
  .design_team_area p {
    padding-bottom: 50px;
  }
  
  .services_area {
    padding: 100px 0 50px;
  }
  
  .services_row {
    padding-top: 50px;
  }
  
  .services_items {
    flex-direction: column;
    text-align: center;
    gap: 20px;
  }
  
  .best_agency_area {
    padding: 50px 0;
  }
  
  .agency_text {
    padding-top: 0;
    margin-bottom: 50px;
  }
  
  .agency_text h2 {
    font-size: 35px;
    line-height: 45px;
  }
  
  .feature_work_area {
    padding: 100px 0 50px;
  }
  
  .feature_content {
    padding-left: 0;
    padding-top: 50px;
  }
  
  .feature_content h2 {
    font-size: 35px;
    line-height: 45px;
  }
  
  .testimonial_area_clean {
    padding: 80px 0 50px;
  }
  
  .testimonial_text_clean {
    padding-left: 0;
    padding-top: 50px;
    text-align: center;
  }
  
  .testimonial_text_clean h2 {
    font-size: 35px;
  }
  
  .latest_post_area {
    padding: 80px 0 50px;
  }
  
  .latest_post_heding {
    margin-bottom: 50px;
  }
  
  .latest_post_heding h2 {
    font-size: 35px;
    line-height: 45px;
  }
  
  .footer_widget {
    padding-left: 15px;
    margin-bottom: 50px;
  }
  
  .fw_2, .fw_3 {
    padding-left: 15px;
  }
}

@media (max-width: 767px) {
  .email_us {
    margin: 0 20px 50px;
    padding: 40px 30px;
  }
  
  .email_us .input-group {
    flex-direction: column;
    border: none;
  }
  
  .email_us .form-control {
    margin-bottom: 15px;
    border: 1px solid #f1f1f1;
    border-radius: 10px;
  }
  
  .email_us .input-group-text {
    min-width: 100%;
    border-radius: 10px;
  }
  
  .banner_area h2 {
    font-size: 32px;
    line-height: 40px;
  }
  
  .banner_area p {
    font-size: 16px;
  }
  
  .design_team_area h2 {
    font-size: 28px;
    line-height: 36px;
  }
  
  .video_area h3 {
    font-size: 24px;
    line-height: 32px;
  }
  
  .years_field h2 {
    width: 180px;
    height: 180px;
    font-size: 80px;
    line-height: 130px;
  }
  
  .customer {
    margin-top: 30px;
    padding: 30px 15px;
  }
  
  .services_items {
    padding: 40px 25px;
  }
  
  .agency_text h2,
  .feature_content h2,
  .testimonial_text_clean h2,
  .latest_post_heding h2 {
    font-size: 28px;
    line-height: 36px;
  }
  
  .tittle {
    font-size: 35px;
    line-height: 45px;
  }
}

@media (max-width: 575px) {
  .banner_area {
    padding: 150px 0 80px;
  }
  
  .banner_area h2 {
    font-size: 28px;
    line-height: 36px;
  }
  
  .design_team_area {
    padding: 80px 0;
  }
  
  .video_area {
    padding: 40px 30px;
  }
  
  .popup-youtube {
    width: 100px;
    height: 100px;
    line-height: 100px;
  }
  
  .popup-youtube::before {
    width: 110px;
    height: 110px;
    top: -18px;
    left: -18px;
  }
  
  .popup-youtube i::before {
    font-size: 30px;
    line-height: 100px;
  }
  
  .years_field h2 {
    width: 150px;
    height: 150px;
    font-size: 60px;
    line-height: 100px;
  }
  
  .services_items {
    padding: 30px 20px;
  }
  
  .tittle {
    font-size: 28px;
    line-height: 36px;
  }
}

/* Utility Classes */
.text-center {
  text-align: center;
}

.text-left {
  text-align: left;
}

.text-right {
  text-align: right;
}

.mb-0 { margin-bottom: 0; }
.mb-1 { margin-bottom: 0.25rem; }
.mb-2 { margin-bottom: 0.5rem; }
.mb-3 { margin-bottom: 1rem; }
.mb-4 { margin-bottom: 1.5rem; }
.mb-5 { margin-bottom: 3rem; }

.mt-0 { margin-top: 0; }
.mt-1 { margin-top: 0.25rem; }
.mt-2 { margin-top: 0.5rem; }
.mt-3 { margin-top: 1rem; }
.mt-4 { margin-top: 1.5rem; }
.mt-5 { margin-top: 3rem; }

.p-0 { padding: 0; }
.p-1 { padding: 0.25rem; }
.p-2 { padding: 0.5rem; }
.p-3 { padding: 1rem; }
.p-4 { padding: 1.5rem; }
.p-5 { padding: 3rem; }

/* Grid System */
.row {
  display: flex;
  flex-wrap: wrap;
  margin-left: -15px;
  margin-right: -15px;
}

.col-lg-3, .col-lg-4, .col-lg-5, .col-lg-6, .col-lg-7,
.col-md-6, .col-sm-6, .col-xl-3 {
  position: relative;
  width: 100%;
  padding-left: 15px;
  padding-right: 15px;
}

@media (min-width: 576px) {
  .col-sm-6 { flex: 0 0 50%; max-width: 50%; }
}

@media (min-width: 768px) {
  .col-md-6 { flex: 0 0 50%; max-width: 50%; }
}

@media (min-width: 992px) {
  .col-lg-3 { flex: 0 0 25%; max-width: 25%; }
  .col-lg-4 { flex: 0 0 33.333333%; max-width: 33.333333%; }
  .col-lg-5 { flex: 0 0 41.666667%; max-width: 41.666667%; }
  .col-lg-6 { flex: 0 0 50%; max-width: 50%; }
  .col-lg-7 { flex: 0 0 58.333333%; max-width: 58.333333%; }
}

@media (min-width: 1200px) {
  .col-xl-3 { flex: 0 0 25%; max-width: 25%; }
}

.align-items-center {
  align-items: center;
}

.user-avatar-dropdown {
  position: relative;
  display: flex;
  align-items: center;
}

.user-avatar-dropdown .avatar-box {
  cursor: pointer;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid var(--primary-color);
  box-shadow: 0 2px 8px rgba(140, 78, 255, 0.10);
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  transition: box-shadow 0.2s;
}

.user-avatar-dropdown .avatar-box:hover {
  box-shadow: 0 4px 16px rgba(140, 78, 255, 0.18);
}

.user-avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  object-fit: cover;
  display: block;
}

.user-menu-dropdown {
  position: absolute;
  top: 60px;
  right: 50%;
  transform: translateX(50%) scale(0.95);
  min-width: 150px;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 8px 32px rgba(140, 78, 255, 0.18), 0 1.5px 6px rgba(0,0,0,0.08);
  border: none;
  padding: 12px 0;
  z-index: 2000;
  opacity: 1;
  animation: dropdown-fade-in 0.22s cubic-bezier(.4,0,.2,1);
}

@keyframes dropdown-fade-in {
  0% { opacity: 0; transform: translateX(50%) scale(0.85); }
  100% { opacity: 1; transform: translateX(50%) scale(1); }
}

.user-menu-item {
  padding: 12px 28px;
  font-size: 16px;
  color: var(--text-primary);
  background: none;
  border: none;
  outline: none;
  cursor: pointer;
  transition: background 0.18s, color 0.18s;
  text-align: center;
  text-decoration: none;
  width: 100%;
  display: block;
}

.user-menu-item:hover {
  background: linear-gradient(90deg, #f3e9ff 0%, #e9e3ff 100%);
  color: var(--primary-color);
}

/* PC端导航 */
.pc-nav {
  display: flex;
  align-items: center;
  gap: 20px;
  justify-content: flex-end;
  margin-right: 0;
  list-style: none;
}

.pc-nav li {
  list-style: none;
}

@media (max-width: 991px) {
  .pc-nav {
    display: none !important;
  }
}

/* 移动端导航 */
.mobile-nav {
  position: absolute;
  top: 60px;
  left: 8px;
  right: 8px;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 8px 32px rgba(140, 78, 255, 0.18), 0 1.5px 6px rgba(0,0,0,0.08);
  padding: 18px 0;
  z-index: 2000;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  animation: fadeInDown 0.25s;
  list-style: none;
}

.mobile-nav li {
  list-style: none;
}

@media (min-width: 992px) {
  .mobile-nav {
    display: none !important;
  }
}

.pc-nav .nav-link {
  /* color: #e5e5e5 !important; */
  transition: color 0.18s;
}

.pc-nav .nav-link.home-active {
  color: #fff !important;
  font-weight: bold;
}

.pc-nav .nav-link:hover {
  color: #f497e8 !important;
}

/* 移动端 */
.mobile-nav .nav-link {
  color: #666 !important;
  transition: color 0.18s;
}

.mobile-nav .nav-link.home-active {
  color: #fff !important;
  font-weight: bold;
}

.mobile-nav .nav-link:hover,
.mobile-nav .nav-link:active,
.mobile-nav .nav-link:focus {
  color: #764ba2 !important;
}

.creative-btn {
  margin-left: 5rem;
  margin-top: 24px;
  background: linear-gradient(90deg, #764ba2 0%, #43e97b 100%);
  color: #fff !important;
  font-weight: 600;
  border-radius: 8px;
  padding: 0 28px;
  min-width: 180px;
  font-size: 20px;
  box-shadow: 0 2px 12px rgba(118,75,162,0.10);
  display: inline-block;
  transition: background 0.2s, color 0.2s, box-shadow 0.2s;
}

.creative-btn:hover {
  background: linear-gradient(90deg, #43e97b 0%, #764ba2 100%);
  color: #fff !important;
  box-shadow: 0 4px 24px rgba(67,233,123,0.15);
}

.creative-tips-entry {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 48px auto 0 auto;
  cursor: pointer;
  transition: transform 0.18s, box-shadow 0.18s;
  max-width: 220px;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 2px 12px rgba(140, 78, 255, 0.08);
  padding: 24px 16px 16px 16px;
}

.creative-tips-entry:hover {
  transform: translateY(-4px) scale(1.04);
  box-shadow: 0 8px 32px rgba(140, 78, 255, 0.18);
  background: #f3f0fa;
}

.creative-tips-icon {
  font-size: 80px;
  color: #764ba2;
  margin-bottom: 12px;
}

.creative-tips-text {
  font-size: 20px;
  color: #764ba2;
  font-weight: 600;
  text-align: center;
  margin-top: 4px;
  letter-spacing: 1px;
}

.creative-tips-float {
  position: fixed;
  right: 120px;
  bottom: 32px;
  z-index: 3000;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(140, 78, 255, 0.18);
  padding: 10px 12px 8px 12px;
  cursor: pointer;
  transition: transform 0.18s, box-shadow 0.18s;
  width: 64px;
}

.creative-tips-float:hover {
  transform: translateY(-4px) scale(1.06);
  box-shadow: 0 8px 32px rgba(140, 78, 255, 0.22);
  background: #f3f0fa;
}

.creative-tips-float-icon {
  font-size: 32px;
  color: #764ba2;
  margin-bottom: 4px;
}

.creative-tips-float-text {
  font-size: 14px;
  color: #764ba2;
  font-weight: 600;
  text-align: center;
  letter-spacing: 1px;
  line-height: 1.1;
}

@media (max-width: 600px) {
  .creative-tips-float {
    right: 12px;
    bottom: 12px;
    width: 48px;
    padding: 6px 6px 4px 6px;
  }
  .creative-tips-float-icon {
    font-size: 22px;
  }
  .creative-tips-float-text {
    font-size: 11px;
  }
  
  .ai-assistant-float {
    left: 12px;
    bottom: 12px;
    width: 48px;
    padding: 6px 6px 4px 6px;
  }
  .ai-assistant-float-icon {
    font-size: 22px;
  }
  .ai-assistant-float-text {
    font-size: 11px;
  }
  
  .ai-modal-content {
    width: 95%;
    height: 80%;
  }
}

.feedback-float-btn {
  position: fixed;
  left: 32px;
  bottom: 32px;
  z-index: 3000;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(140, 78, 255, 0.18);
  padding: 10px 12px 8px 12px;
  cursor: pointer;
  transition: transform 0.18s, box-shadow 0.18s;
  width: 64px;
}

@media (max-width: 600px) {
  .feedback-float-btn {
    left: 12px;
    bottom: 12px;
    width: 48px;
    padding: 6px 6px 4px 6px;
  }
  .feedback-float-btn-icon {
    font-size: 22px;
  }
  .feedback-float-btn-text {
    font-size: 11px;
  }
}

.feedback-float-btn:hover {
  transform: translateY(-4px) scale(1.06);
  box-shadow: 0 8px 32px rgba(140, 78, 255, 0.22);
  background: #f3f0fa;
}

.feedback-float-btn-icon {
  font-size: 32px;
  color: #43e97b;
  margin-bottom: 4px;
}

.feedback-float-btn-text {
  font-size: 14px;
  color: #43e97b;
  font-weight: 600;
  text-align: center;
  letter-spacing: 1px;
  line-height: 1.1;
}

.mobile-menu-overlay {
  position: fixed;
  z-index: 1000;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.3);
}

.ai-assistant-entry {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: #fff;
  border-radius: 8px;
  padding: 8px 18px;
  font-size: 16px;
  font-weight: 600;
  margin: 16px 0;
  text-decoration: none;
  transition: background 0.2s;
}

.ai-assistant-entry:hover {
  background: linear-gradient(135deg, #5a67d8, #6b46c1);
  color: #fff;
}

/* 添加加载动画样式 */
.loading-dots {
  display: flex;
  align-items: center;
  gap: 4px;
}

.loading-dots span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #667eea;
  animation: loading-bounce 1.4s infinite both;
}

.loading-dots span:nth-child(1) {
  animation-delay: -0.32s;
}

.loading-dots span:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes loading-bounce {
  0%, 80%, 100% {
    transform: scale(0);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}
</style>

<script>
// Parallax.js integration
if (typeof window !== 'undefined') {
  // Parallax functionality
  window.Parallax = function(element, options) {
    this.element = element;
    this.layers = element.getElementsByClassName("layer");
    
    var defaults = {
      calibrateX: false,
      calibrateY: true,
      invertX: true,
      invertY: true,
      limitX: false,
      limitY: false,
      scalarX: 10,
      scalarY: 10,
      frictionX: 0.1,
      frictionY: 0.1,
      originX: 0.5,
      originY: 0.5
    };
    
    this.options = Object.assign({}, defaults, options);
    this.enabled = false;
    this.depths = [];
    this.raf = null;
    this.bounds = null;
    this.ex = 0;
    this.ey = 0;
    this.ew = 0;
    this.eh = 0;
    this.ecx = 0;
    this.ecy = 0;
    this.erx = 0;
    this.ery = 0;
    this.cx = 0;
    this.cy = 0;
    this.ix = 0;
    this.iy = 0;
    this.mx = 0;
    this.my = 0;
    this.vx = 0;
    this.vy = 0;
    
    this.onMouseMove = this.onMouseMove.bind(this);
    this.onAnimationFrame = this.onAnimationFrame.bind(this);
    this.onWindowResize = this.onWindowResize.bind(this);
    
    this.initialise();
  };
  
  window.Parallax.prototype.initialise = function() {
    this.updateLayers();
    this.updateDimensions();
    this.enable();
  };
  
  window.Parallax.prototype.updateLayers = function() {
    this.layers = this.element.getElementsByClassName("layer");
    this.depths = [];
    
    for (var i = 0; i < this.layers.length; i++) {
      var layer = this.layers[i];
      layer.style.position = i ? "absolute" : "relative";
      layer.style.display = "block";
      layer.style.left = 0;
      layer.style.top = 0;
      
      var depth = layer.getAttribute("data-depth") || 0;
      this.depths.push(parseFloat(depth));
    }
  };
  
  window.Parallax.prototype.updateDimensions = function() {
    this.ww = window.innerWidth;
    this.wh = window.innerHeight;
    this.wcx = this.ww * this.options.originX;
    this.wcy = this.wh * this.options.originY;
    this.wrx = Math.max(this.wcx, this.ww - this.wcx);
    this.wry = Math.max(this.wcy, this.wh - this.wcy);
  };
  
  window.Parallax.prototype.updateBounds = function() {
    this.bounds = this.element.getBoundingClientRect();
    this.ex = this.bounds.left;
    this.ey = this.bounds.top;
    this.ew = this.bounds.width;
    this.eh = this.bounds.height;
    this.ecx = this.ew * this.options.originX;
    this.ecy = this.eh * this.options.originY;
    this.erx = Math.max(this.ecx, this.ew - this.ecx);
    this.ery = Math.max(this.ecy, this.eh - this.ecy);
  };
  
  window.Parallax.prototype.enable = function() {
    if (!this.enabled) {
      this.enabled = true;
      this.cx = 0;
      this.cy = 0;
      window.addEventListener("mousemove", this.onMouseMove);
      window.addEventListener("resize", this.onWindowResize);
      this.raf = requestAnimationFrame(this.onAnimationFrame);
    }
  };
  
  window.Parallax.prototype.disable = function() {
    if (this.enabled) {
      this.enabled = false;
      window.removeEventListener("mousemove", this.onMouseMove);
      window.removeEventListener("resize", this.onWindowResize);
      cancelAnimationFrame(this.raf);
    }
  };
  
  window.Parallax.prototype.setPosition = function(element, x, y) {
    x += "px";
    y += "px";
    element.style.transform = "translate3d(" + x + "," + y + ",0)";
  };
  
  window.Parallax.prototype.onAnimationFrame = function() {
    this.updateBounds();
    
    var dx = this.ix - this.cx;
    var dy = this.iy - this.cy;
    
    this.mx = this.ix;
    this.my = this.iy;
    
    this.mx *= this.ew * (this.options.scalarX / 100);
    this.my *= this.eh * (this.options.scalarY / 100);
    
    this.vx += (this.mx - this.vx) * this.options.frictionX;
    this.vy += (this.my - this.vy) * this.options.frictionY;
    
    for (var i = 0; i < this.layers.length; i++) {
      var layer = this.layers[i];
      var depth = this.depths[i];
      var xOffset = this.vx * depth * (this.options.invertX ? -1 : 1);
      var yOffset = this.vy * depth * (this.options.invertY ? -1 : 1);
      this.setPosition(layer, xOffset, yOffset);
    }
    
    this.raf = requestAnimationFrame(this.onAnimationFrame);
  };
  
  window.Parallax.prototype.onMouseMove = function(event) {
    var clientX = event.clientX;
    var clientY = event.clientY;
    
    this.ix = (clientX - this.wcx) / this.wrx;
    this.iy = (clientY - this.wcy) / this.wry;
  };
  
  window.Parallax.prototype.onWindowResize = function() {
    this.updateDimensions();
  };

  // WOW.js integration
  window.WOW = function(options) {
    this.options = Object.assign({
      boxClass: 'wow',
      animateClass: 'animated',
      offset: 0,
      mobile: true,
      live: true
    }, options || {});
    
    this.scrolled = true;
    this.element = window.document.documentElement;
    this.finished = [];
  };
  
  window.WOW.prototype.init = function() {
    this.element = window.document.documentElement;
    if (document.readyState === "interactive" || document.readyState === "complete") {
      this.start();
    } else {
      document.addEventListener("DOMContentLoaded", this.start.bind(this));
    }
    return this.finished;
  };
  
  window.WOW.prototype.start = function() {
    this.stopped = false;
    this.boxes = Array.from(this.element.querySelectorAll("." + this.options.boxClass));
    this.all = this.boxes.slice(0);
    
    if (this.boxes.length) {
      if (this.disabled()) {
        this.resetStyle();
      } else {
        this.boxes.forEach(box => this.applyStyle(box, true));
      }
    }
    
    if (!this.disabled()) {
      window.addEventListener("scroll", this.scrollHandler.bind(this));
      window.addEventListener("resize", this.scrollHandler.bind(this));
      this.interval = setInterval(this.scrollCallback.bind(this), 50);
    }
  };
  
  window.WOW.prototype.stop = function() {
    this.stopped = true;
    window.removeEventListener("scroll", this.scrollHandler.bind(this));
    window.removeEventListener("resize", this.scrollHandler.bind(this));
    if (this.interval != null) {
      clearInterval(this.interval);
    }
  };
  
  window.WOW.prototype.show = function(box) {
    this.applyStyle(box);
    box.className = box.className + " " + this.options.animateClass;
    return box;
  };
  
  window.WOW.prototype.applyStyle = function(box, hidden) {
    var duration = box.getAttribute("data-wow-duration");
    var delay = box.getAttribute("data-wow-delay");
    var iteration = box.getAttribute("data-wow-iteration");
    
    return this.animate(function() {
      return this.customStyle(box, hidden, duration, delay, iteration);
    }.bind(this));
  };
  
  window.WOW.prototype.animate = function(callback) {
    if ("requestAnimationFrame" in window) {
      return window.requestAnimationFrame(callback);
    } else {
      return callback();
    }
  };
  
  window.WOW.prototype.resetStyle = function() {
    this.boxes.forEach(box => {
      box.style.visibility = "visible";
    });
  };
  
  window.WOW.prototype.customStyle = function(box, hidden, duration, delay, iteration) {
    if (hidden) {
      this.cacheAnimationName(box);
    }
    box.style.visibility = hidden ? "hidden" : "visible";
    
    if (duration) {
      this.vendorSet(box.style, { animationDuration: duration });
    }
    if (delay) {
      this.vendorSet(box.style, { animationDelay: delay });
    }
    if (iteration) {
      this.vendorSet(box.style, { animationIterationCount: iteration });
    }
    
    this.vendorSet(box.style, {
      animationName: hidden ? "none" : this.cachedAnimationName(box)
    });
    
    return box;
  };
  
  window.WOW.prototype.vendors = ["moz", "webkit"];
  
  window.WOW.prototype.vendorSet = function(elem, properties) {
    for (var name in properties) {
      var value = properties[name];
      elem["" + name] = value;
      this.vendors.forEach(vendor => {
        elem["" + vendor + name.charAt(0).toUpperCase() + name.substr(1)] = value;
      });
    }
  };
  
  window.WOW.prototype.vendorCSS = function(elem, property) {
    var style = getComputedStyle(elem);
    var result = style.getPropertyValue(property);
    this.vendors.forEach(vendor => {
      result = result || style.getPropertyValue("-" + vendor + "-" + property);
    });
    return result;
  };
  
  window.WOW.prototype.animationName = function(box) {
    var animationName;
    try {
      animationName = this.vendorCSS(box, "animation-name");
    } catch (error) {
      animationName = getComputedStyle(box).getPropertyValue("animation-name");
    }
    
    if (animationName === "none") {
      return "";
    } else {
      return animationName;
    }
  };
  
  window.WOW.prototype.cacheAnimationName = function(box) {
    return this.animationNameCache.set(box, this.animationName(box));
  };
  
  window.WOW.prototype.cachedAnimationName = function(box) {
    return this.animationNameCache.get(box);
  };
  
  window.WOW.prototype.scrollHandler = function() {
    this.scrolled = true;
  };
  
  window.WOW.prototype.scrollCallback = function() {
    if (this.scrolled) {
      this.scrolled = false;
      this.boxes = this.boxes.filter(box => {
        if (this.isVisible(box)) {
          this.show(box);
          return false;
        }
        return true;
      });
      
      if (!this.boxes.length && !this.options.live) {
        this.stop();
      }
    }
  };
  
  window.WOW.prototype.offsetTop = function(element) {
    var top = element.offsetTop;
    while (element = element.offsetParent) {
      top += element.offsetTop;
    }
    return top;
  };
  
  window.WOW.prototype.isVisible = function(box) {
    var offset = box.getAttribute("data-wow-offset") || this.options.offset;
    var viewTop = window.pageYOffset;
    var viewBottom = viewTop + Math.min(this.element.clientHeight, window.innerHeight) - offset;
    var top = this.offsetTop(box);
    var bottom = top + box.clientHeight;
    
    return top <= viewBottom && bottom >= viewTop;
  };
  
  window.WOW.prototype.disabled = function() {
    return !this.options.mobile && this.isMobile(navigator.userAgent);
  };
  
  window.WOW.prototype.isMobile = function(agent) {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(agent);
  };
  
  // Initialize cache for animation names
  window.WOW.prototype.animationNameCache = new Map();
}
</script>
