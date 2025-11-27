<template>
  <div class="resume-data-renderer">
    <!-- 基本信息 -->
    <div v-if="hasBasicInfo" class="data-section decorated-section accordion-section">
      <h4 class="section-title gradient-title accordion-header" @click="toggleSection('basicInfo')">
        <i class="fas fa-id-card"></i> 基本信息
        <i class="fas fa-chevron-down accordion-icon" :class="{ 'expanded': expandedSections.basicInfo }"></i>
      </h4>
      <div class="accordion-content" :class="{ 'expanded': expandedSections.basicInfo }">
        <div class="info-grid loose-grid">
        <div  class="info-item"><i class="fas fa-user label-icon"></i>
          <span class="label">姓名：</span>
          <span class="value highlight"> 王小明  </span>
        </div>
        <div v-if="normalizedData.年龄" class="info-item"><i class="fas fa-birthday-cake label-icon"></i>
          <span class="label">年龄：</span>
          <span class="value">{{ normalizedData.年龄 || '未填写' }}</span>
        </div>
        <div v-if="normalizedData.性别" class="info-item"><i class="fas fa-venus-mars label-icon"></i>
          <span class="label">性别：</span>
          <span class="value">{{ normalizedData.性别 || '未填写' }}</span>
        </div>
        <div v-if="normalizedData.手机" class="info-item"><i class="fas fa-mobile-alt label-icon"></i>
          <span class="label">手机：</span>
          <span class="value">{{ normalizedData.手机 || '未填写' }}</span>
        </div>
        <div v-if="normalizedData.邮箱" class="info-item"><i class="fas fa-envelope label-icon"></i>
          <span class="label">邮箱：</span>
          <span class="value">{{ normalizedData.邮箱 || '未填写' }}</span>
        </div>
        <div v-if="normalizedData.意向岗位" class="info-item"><i class="fas fa-briefcase label-icon"></i>
          <span class="label">意向岗位：</span>
          <span class="value highlight">{{ normalizedData.意向岗位 || '未填写' }}</span>
        </div>
        <div v-if="normalizedData.期望行业" class="info-item"><i class="fas fa-building label-icon"></i>
          <span class="label">期望行业：</span>
          <span class="value">{{ normalizedData.期望行业 || '未填写' }}</span>
        </div>
        <div v-if="normalizedData.薪资要求" class="info-item"><i class="fas fa-yen-sign label-icon"></i>
          <span class="label">薪资要求：</span>
          <span class="value highlight">{{ normalizedData.薪资要求 || '未填写' }}</span>
        </div>
        <div v-if="normalizedData.经验" class="info-item"><i class="fas fa-user-clock label-icon"></i>
          <span class="label">经验：</span>
          <span class="value">{{ normalizedData.经验 || '未填写' }}</span>
        </div>
      </div>
      </div>
    </div>

    <!-- 技能 -->
    <div v-if="hasSkillsInfo" class="data-section decorated-section accordion-section">
      <h4 class="section-title gradient-title accordion-header" @click="toggleSection('skills')">
        <i class="fas fa-tools"></i> 技能
        <i class="fas fa-chevron-down accordion-icon" :class="{ 'expanded': expandedSections.skills }"></i>
      </h4>
      <div class="accordion-content" :class="{ 'expanded': expandedSections.skills }">
        <div class="info-grid loose-grid">
        <div v-if="normalizedData.技能?.length" class="info-item full-width">
          <span class="label">技能列表：</span>
          <div class="skill-tags">
            <span v-for="(skill, index) in normalizedData.技能" :key="index" class="skill-tag gradient-tag">
              <i class="fas fa-check-circle"></i> {{ skill }}
            </span>
          </div>
        </div>
        <div v-if="normalizedData.编程语言?.length" class="info-item full-width">
          <span class="label">编程语言：</span>
          <div class="skill-tags">
            <span v-for="(lang, index) in normalizedData.编程语言" :key="index" class="skill-tag gradient-tag">
              <i class="fas fa-code"></i> {{ lang }}
            </span>
          </div>
        </div>
        <div v-if="normalizedData.框架?.length" class="info-item full-width">
          <span class="label">框架：</span>
          <div class="skill-tags">
            <span v-for="(fw, index) in normalizedData.框架" :key="index" class="skill-tag gradient-tag">
              <i class="fas fa-cubes"></i> {{ fw }}
            </span>
          </div>
        </div>
        <div v-if="normalizedData.Web应用程序开发" class="info-item">
          <span class="label">Web应用开发：</span>
          <span class="value">{{ normalizedData.Web应用程序开发 || '未填写' }}</span>
        </div>
        <div v-if="normalizedData.数据处理与分析" class="info-item">
          <span class="label">数据处理与分析：</span>
          <span class="value">{{ normalizedData.数据处理与分析 || '未填写' }}</span>
        </div>
        <div v-if="normalizedData.数据科学与大数据技术" class="info-item">
          <span class="label">数据科学与大数据：</span>
          <span class="value">{{ normalizedData.数据科学与大数据技术 || '未填写' }}</span>
        </div>
        <div v-if="normalizedData.技能描述" class="info-item full-width">
          <span class="label">技能描述：</span>
          <span class="value">{{ normalizedData.技能描述 || '未填写' }}</span>
        </div>
      </div>
      </div>
    </div>

    <!-- 证书 -->
    <div v-if="normalizedData.证书?.length" class="data-section decorated-section accordion-section">
      <h4 class="section-title gradient-title accordion-header" @click="toggleSection('certificates')">
        <i class="fas fa-certificate"></i> 证书
        <i class="fas fa-chevron-down accordion-icon" :class="{ 'expanded': expandedSections.certificates }"></i>
      </h4>
      <div class="accordion-content" :class="{ 'expanded': expandedSections.certificates }">
        <div class="certificate-tags">
          <span v-for="(cert, index) in normalizedData.证书" :key="index" class="certificate-tag gradient-tag">
            <i class="fas fa-award"></i>
            <template v-if="typeof cert === 'object' && cert">
              {{ cert.证书名称 || cert.name || '证书' }}
              <span v-if="cert.颁发机构 || cert.org" class="issuer">（{{ cert.颁发机构 || cert.org }}）</span>
            </template>
            <template v-else>
              {{ cert }}
            </template>
          </span>
        </div>
      </div>
    </div>

    <!-- 专业能力 -->
    <div v-if="normalizedData.专业能力 && (Array.isArray(normalizedData.专业能力) ? normalizedData.专业能力.length : Object.keys(normalizedData.专业能力||{}).length)" class="data-section decorated-section accordion-section">
      <h4 class="section-title gradient-title accordion-header" @click="toggleSection('professionalAbility')">
        <i class="fas fa-brain"></i> 专业能力
        <i class="fas fa-chevron-down accordion-icon" :class="{ 'expanded': expandedSections.professionalAbility }"></i>
      </h4>
      <div class="accordion-content" :class="{ 'expanded': expandedSections.professionalAbility }">
        <div class="list-content">
          <template v-if="Array.isArray(normalizedData.专业能力)">
            <div v-for="(item, index) in normalizedData.专业能力" :key="index" class="list-item">
              <span v-if="typeof item === 'object' && item !== null" v-html="renderValue(item)"></span>
              <span v-else>{{ item }}</span>
            </div>
          </template>
          <template v-else-if="typeof normalizedData.专业能力 === 'object'">
            <div v-html="renderValue(normalizedData.专业能力)"></div>
          </template>
          <template v-else>
            <div>{{ normalizedData.专业能力 }}</div>
          </template>
        </div>
      </div>
    </div>

    <!-- 核心优势 -->
    <div v-if="normalizedData.核心优势 && (Array.isArray(normalizedData.核心优势) ? normalizedData.核心优势.length : Object.keys(normalizedData.核心优势||{}).length)" class="data-section decorated-section accordion-section">
      <h4 class="section-title gradient-title accordion-header" @click="toggleSection('coreAdvantages')">
        <i class="fas fa-star"></i> 核心优势
        <i class="fas fa-chevron-down accordion-icon" :class="{ 'expanded': expandedSections.coreAdvantages }"></i>
      </h4>
      <div class="accordion-content" :class="{ 'expanded': expandedSections.coreAdvantages }">
        <div class="list-content">
          <template v-if="Array.isArray(normalizedData.核心优势)">
            <div v-for="(item, index) in normalizedData.核心优势" :key="index" class="list-item">
              <span v-if="typeof item === 'object' && item !== null" v-html="renderValue(item)"></span>
              <span v-else>{{ item }}</span>
            </div>
          </template>
          <template v-else-if="typeof normalizedData.核心优势 === 'object'">
            <div v-html="renderValue(normalizedData.核心优势)"></div>
          </template>
          <template v-else>
            <div>{{ normalizedData.核心优势 }}</div>
          </template>
        </div>
      </div>
    </div>

    <!-- 工作经历 -->
    <div v-if="normalizedData.工作经历?.length" class="data-section decorated-section accordion-section">
      <h4 class="section-title gradient-title accordion-header" @click="toggleSection('workExperience')">
        <i class="fas fa-briefcase"></i> 工作经历
        <i class="fas fa-chevron-down accordion-icon" :class="{ 'expanded': expandedSections.workExperience }"></i>
      </h4>
      <div class="accordion-content" :class="{ 'expanded': expandedSections.workExperience }">
        <div v-for="(exp, index) in normalizedData.工作经历.filter(e =>
          e && (
            e.公司 ||
            e.职位 ||
            (e.工作职责 && e.工作职责.length) ||
            (e.职责及业绩 && e.职责及业绩.length) ||
            (e.职责 && e.职责.length) ||
            (e.业绩 && e.业绩.length) ||
            (e.成果 && e.成果.length) ||
            (e.工作内容 && e.工作内容.length)
          )
        )" :key="(exp.公司 || '') + '-' + (exp.职位 || '') + '-' + (exp.工作时间 || index)" class="experience-item decorated-exp">
        <div class="exp-header">
          <span class="company highlight"><i class="fas fa-building"></i> {{ exp.公司 || '未填写' }}</span>
          <span class="position"><i class="fas fa-user-tie"></i> {{ exp.职位 || '未填写' }}</span>
          <span class="time"><i class="fas fa-calendar-alt"></i> {{ exp.工作时间 || '未填写' }}</span>
        </div>
        <!-- 兼容多种职责字段 -->
        <div v-if="(exp.工作职责及业绩 && exp.工作职责及业绩.length) || (exp.职责及业绩 && exp.职责及业绩.length) || (exp.工作职责 && exp.工作职责.length) || (exp.职责 && exp.职责.length) || (exp.业绩 && exp.业绩.length)" class="exp-content">
          <span class="label">职责及业绩：</span>
          <div v-for="(duty, idx) in (exp.工作职责及业绩 || exp.职责及业绩 || exp.工作职责 || exp.职责 || exp.业绩)" :key="idx" class="duty-item">
            <i class="fas fa-tasks"></i>
            <span v-if="typeof duty === 'object' && duty !== null" v-html="renderValue(duty)"></span>
            <span v-else>{{ duty }}</span>
          </div>
        </div>
        <div v-if="exp.成果?.length" class="exp-content">
          <span class="label">成果：</span>
          <div v-for="(result, idx) in exp.成果" :key="idx" class="duty-item">
            <i class="fas fa-trophy"></i> {{ result }}
          </div>
        </div>
        <div v-if="exp.工作内容?.length" class="exp-content">
          <span class="label">工作内容：</span>
          <div v-for="(content, idx) in exp.工作内容" :key="idx" class="duty-item">
            <i class="fas fa-clipboard-list"></i> {{ content }}
          </div>
        </div>
      </div>
      </div>
    </div>

    <!-- 教育背景 -->
    <div v-if="hasEducationInfo || (normalizedData.教育经历 && typeof normalizedData.教育经历 === 'object')" class="data-section decorated-section accordion-section">
      <h4 class="section-title gradient-title accordion-header" @click="toggleSection('education')">
        <i class="fas fa-graduation-cap"></i> 教育背景
        <i class="fas fa-chevron-down accordion-icon" :class="{ 'expanded': expandedSections.education }"></i>
      </h4>
      <div class="accordion-content" :class="{ 'expanded': expandedSections.education }">
        <template v-if="normalizedData.学历">
          <div class="education-item">
            <div class="edu-header">
              <span class="school highlight"><i class="fas fa-university"></i> {{ normalizedData.学历.学校 || '未填写' }}</span>
              <span class="degree"><i class="fas fa-certificate"></i> {{ normalizedData.学历.学位 || '未填写' }}</span>
              <span class="major"><i class="fas fa-book"></i> {{ normalizedData.学历.专业 || '未填写' }}</span>
            </div>
            <div class="info-grid loose-grid">
              <div v-if="normalizedData.学历.hasOwnProperty('时间')" class="info-item">
                <span class="label"><i class="fas fa-calendar-alt label-icon"></i> 时间：</span>
                <span class="value">{{ normalizedData.学历.时间 || '未填写' }}</span>
              </div>
              <div v-if="normalizedData.学历.hasOwnProperty('学分绩点')" class="info-item">
                <span class="label"><i class="fas fa-star-half-alt label-icon"></i> 学分绩点：</span>
                <span class="value">{{ normalizedData.学历.学分绩点 || '未填写' }}</span>
              </div>
            </div>
            <div v-if="normalizedData.学历.核心课程?.length" class="courses">
              <span class="label"><i class="fas fa-list-ul"></i> 核心课程：</span>
              <span v-for="(course, index) in normalizedData.学历.核心课程" :key="index" class="course-tag gradient-tag">
                {{ course }}
              </span>
            </div>
          </div>
        </template>
        <template v-else-if="normalizedData.教育经历 && typeof normalizedData.教育经历 === 'object'">
          <div v-html="renderValue(normalizedData.教育经历)"></div>
        </template>
      </div>
    </div>

    <!-- 项目经历 -->
    <div v-if="normalizedData.项目经历?.length" class="data-section decorated-section accordion-section">
      <h4 class="section-title gradient-title accordion-header" @click="toggleSection('projectExperience')">
        <i class="fas fa-project-diagram"></i> 项目经历
        <i class="fas fa-chevron-down accordion-icon" :class="{ 'expanded': expandedSections.projectExperience }"></i>
      </h4>
      <div class="accordion-content" :class="{ 'expanded': expandedSections.projectExperience }">
        <div v-for="(proj, index) in normalizedData.项目经历" :key="index" class="experience-item decorated-exp">
        <div class="exp-header">
          <span class="company highlight"><i class="fas fa-folder-open"></i> {{ proj.项目名称 || '未填写' }}</span>
          <span class="position"><i class="fas fa-user"></i> {{ proj.角色 || '未填写' }}</span>
          <span class="time"><i class="fas fa-calendar-alt"></i> {{ proj.时间 || '未填写' }}</span>
        </div>
        <div class="info-grid loose-grid">
          <div v-if="proj.hasOwnProperty('职位')" class="info-item">
            <span class="label"><i class="fas fa-user-tie label-icon"></i> 职位：</span>
            <span class="value">{{ proj.职位 || '未填写' }}</span>
          </div>
          <div v-if="proj.hasOwnProperty('项目描述')" class="info-item full-width">
            <span class="label"><i class="fas fa-info-circle label-icon"></i> 项目描述：</span>
            <span class="value">{{ proj.项目描述 || '未填写' }}</span>
          </div>
        </div>
        <div v-if="proj.职责与业绩?.length" class="exp-content">
          <span class="label">职责与业绩：</span>
          <div v-for="(duty, idx) in proj.职责与业绩" :key="idx" class="duty-item">
            <i class="fas fa-tasks"></i> {{ duty }}
          </div>
        </div>
        <div v-if="proj.成员?.length" class="exp-content">
          <span class="label">成员：</span>
          <div class="skill-tags">
            <span v-for="(member, idx) in proj.成员" :key="idx" class="skill-tag gradient-tag">
              <i class="fas fa-user"></i> {{ member }}
            </span>
          </div>
        </div>
              </div>
      </div>
      
    </div>

    <!-- 综合素质 -->
    <div v-if="normalizedData.综合素质 && (Array.isArray(normalizedData.综合素质) ? normalizedData.综合素质.length : Object.keys(normalizedData.综合素质||{}).length)" class="data-section decorated-section accordion-section">
      <h4 class="section-title gradient-title accordion-header" @click="toggleSection('comprehensiveQuality')">
        <i class="fas fa-gem"></i> 综合素质
        <i class="fas fa-chevron-down accordion-icon" :class="{ 'expanded': expandedSections.comprehensiveQuality }"></i>
      </h4>
      <div class="accordion-content" :class="{ 'expanded': expandedSections.comprehensiveQuality }">
        <div class="list-content">
          <template v-if="Array.isArray(normalizedData.综合素质)">
            <div v-for="(item, index) in normalizedData.综合素质" :key="index" class="list-item">
              <span v-if="typeof item === 'object' && item !== null" v-html="renderValue(item)"></span>
              <span v-else>{{ item }}</span>
            </div>
          </template>
          <template v-else-if="typeof normalizedData.综合素质 === 'object'">
            <div v-html="renderValue(normalizedData.综合素质)"></div>
          </template>
          <template v-else>
            <div>{{ normalizedData.综合素质 }}</div>
          </template>
        </div>
      </div>
    </div>

    <!-- 语言能力 -->
    <div v-if="hasLanguageInfo" class="data-section decorated-section accordion-section">
      <h4 class="section-title gradient-title accordion-header" @click="toggleSection('languageAbility')">
        <i class="fas fa-language"></i> 语言能力
        <i class="fas fa-chevron-down accordion-icon" :class="{ 'expanded': expandedSections.languageAbility }"></i>
      </h4>
      <div class="accordion-content" :class="{ 'expanded': expandedSections.languageAbility }">
        <div class="info-grid loose-grid">
        <div v-if="normalizedData.语言能力?.法语" class="info-item"><i class="fas fa-flag label-icon"></i>
          <span class="label">法语：</span>
          <span class="value">{{ normalizedData.语言能力.法语 || '未填写' }}</span>
        </div>
        <div v-if="normalizedData.语言能力?.英语" class="info-item"><i class="fas fa-flag-usa label-icon"></i>
          <span class="label">英语：</span>
          <span class="value">{{ normalizedData.语言能力.英语 || '未填写' }}</span>
        </div>
        <div v-if="normalizedData.语言能力?.普通话" class="info-item"><i class="fas fa-flag label-icon"></i>
          <span class="label">普通话：</span>
          <span class="value">{{ normalizedData.语言能力.普通话 || '未填写' }}</span>
        </div>
      </div>
      </div>
    </div>

    <!-- 原始/调试信息 (仅用于调试或特殊展示) -->
    <div v-if="normalizedData.raw || normalizedData.error || normalizedData.exception" class="data-section decorated-section accordion-section">
      <h4 class="section-title gradient-title accordion-header" @click="toggleSection('debugInfo')">
        <i class="fas fa-bug"></i> 原始/调试信息
        <i class="fas fa-chevron-down accordion-icon" :class="{ 'expanded': expandedSections.debugInfo }"></i>
      </h4>
      <div class="accordion-content" :class="{ 'expanded': expandedSections.debugInfo }">
        <div v-if="normalizedData.raw" class="text-content">
        <span class="label">原始文本：</span>
        <pre>{{ normalizedData.raw }}</pre>
      </div>
      <div v-if="normalizedData.error" class="text-content">
        <span class="label">错误信息：</span>
        <pre>{{ normalizedData.error }}</pre>
      </div>
              <div v-if="normalizedData.exception" class="text-content">
          <span class="label">异常信息：</span>
          <pre>{{ normalizedData.exception }}</pre>
        </div>
      </div>
      </div>
    </div>
</template>

<script setup>
import { computed, ref } from 'vue';

const props = defineProps({
  data: {
    type: Object,
    default: () => ({})
  }
});

// 控制各个部分的展开/折叠状态
const expandedSections = ref({
  basicInfo: false,      // 基本信息
  skills: false,         // 技能
  certificates: false,   // 证书
  professionalAbility: false, // 专业能力
  coreAdvantages: false, // 核心优势
  workExperience: false, // 工作经历
  education: false,      // 教育背景
  projectExperience: false, // 项目经历
  comprehensiveQuality: false, // 综合素质
  languageAbility: false, // 语言能力
  debugInfo: false       // 调试信息
});

// 切换展开/折叠状态
const toggleSection = (sectionName) => {
  expandedSections.value[sectionName] = !expandedSections.value[sectionName];
};
console.log(props.data);
// 字段别名映射表
const FIELD_ALIASES = {
  '姓名': ['姓名', 'name'],
  '年龄': ['年龄', 'age'],
  '性别': ['性别', 'gender'],
  '手机': ['手机', '电话', 'mobile', 'phone'],
  '邮箱': ['邮箱', 'email'],
  '意向岗位': ['意向岗位', '目标岗位', '求职岗位'],
  '期望行业': ['期望行业', '目标行业'],
  '薪资要求': ['薪资要求', '期望薪资'],
  '经验': ['经验', '工作年限'],
  '技能': ['技能', '技能特长', '专业技能'],
  '编程语言': ['编程语言'],
  '框架': ['框架'],
  '证书': ['证书', '技能证书'],
  '专业能力': ['专业能力'],
  '核心优势': ['核心优势'],
  '工作经历': ['工作经历', '工作经验', '职业经历'],
  '教育经历': ['教育经历'],
  '学历': ['学历'],
  '项目经历': ['项目经历', '项目经验'],
  '综合素质': ['综合素质'],
  '语言能力': ['语言能力'],
  '自我评价': ['自我评价', '个人评价'],
  '项目业绩': ['项目业绩'],
};

function flatten(obj, res = {}) {
  for (const [key, value] of Object.entries(obj)) {
    // 只在 key 命中别名时合并
    let stdKey = null;
    for (const [k, aliases] of Object.entries(FIELD_ALIASES)) {
      if (aliases.includes(key)) {
        stdKey = k;
        break;
      }
    }
    if (!stdKey) stdKey = key;

    if (Array.isArray(value)) {
      // 只合并一次
      if (!Array.isArray(res[stdKey])) res[stdKey] = [];
      value.forEach(item => {
        if (typeof item === 'object' && item !== null) {
          // 递归合并对象，避免多层 push
          const flatItem = flatten(item, {});
          if (Object.keys(flatItem).length > 0) res[stdKey].push(flatItem);
        } else {
          res[stdKey].push(item);
        }
      });
    } else if (typeof value === 'object' && value !== null) {
      // 只递归，不 push
      const flat = flatten(value, {});
      if (!res[stdKey]) res[stdKey] = flat;
      else if (typeof res[stdKey] === 'object' && !Array.isArray(res[stdKey])) {
        res[stdKey] = { ...res[stdKey], ...flat };
      }
    } else {
      res[stdKey] = value;
    }
  }
  return res;
}

function dedupArray(arr) {
  return Array.isArray(arr)
    ? arr.filter((item, idx, self) =>
        typeof item === 'object'
          ? self.findIndex(i => JSON.stringify(i) === JSON.stringify(item)) === idx
          : self.indexOf(item) === idx
      )
    : arr;
}

function normalizeResumeData(rawData) {
  // 1. 如果外层只有一个key且是姓名，自动提升
  let data = rawData;
  const keys = Object.keys(rawData || {});
  if (keys.length === 1 && typeof rawData[keys[0]] === 'object') {
    data = { 姓名: keys[0], ...rawData[keys[0]] };
  }

  let normalized = flatten(data);

  // 2. 特殊处理：个人信息提升到顶层
  if (normalized.个人信息 && typeof normalized.个人信息 === 'object') {
    Object.assign(normalized, normalized.个人信息);
    delete normalized.个人信息;
  }

  // 3. 特殊处理：学历/教育经历
  if (normalized.教育经历) {
    let edu = Array.isArray(normalized.教育经历) ? normalized.教育经历[0] : normalized.教育经历;
    if (edu && typeof edu === 'object') {
      normalized.学历 = {
        学校: edu.学校 || edu.school || '',
        学位: edu.学位 || edu.degree || '',
        专业: edu.专业 || edu.major || '',
        时间: edu.时间 || '',
        核心课程: edu.核心课程 || [],
        ...(typeof edu === 'string' ? { 简介: edu } : {})
      };
    }
  }
  // 4. 特殊处理：求职意向
  if (normalized.求职意向 && typeof normalized.求职意向 === 'object') {
    Object.assign(normalized, normalized.求职意向);
    delete normalized.求职意向;
  }
  // 4.1 特殊处理：自我评价内嵌字段提升到顶层并做字段名映射
  if (normalized.自我评价 && typeof normalized.自我评价 === 'object' && !Array.isArray(normalized.自我评价)) {
    Object.entries(normalized.自我评价).forEach(([k, v]) => {
      // 字段名映射
      let stdKey = k;
      if (k === '项目业绩') stdKey = '项目经历';
      if (k === '技能证书') stdKey = '证书';
      if (k === '教育经历') stdKey = '学历';
      if (k === '工作经历' && typeof v === 'object' && !Array.isArray(v)) {
        // 单条工作经历对象，包成数组
        v = [v];
      }
      if (k === '项目业绩' && Array.isArray(v)) {
        normalized[stdKey] = v;
        return;
      }
      // 只提升对象、数组、字符串型字段
      if (typeof v === 'object' || typeof v === 'string') {
        // 直接赋值，不判断 undefined，确保自我评价下的内容能覆盖顶层
        normalized[stdKey] = v;
      }
    });
    // 可选：保留或删除自我评价原字段
    // delete normalized.自我评价;
  }
  // 5. 兼容“工作经历”下嵌套“项目经历”
  if (normalized.工作经历 && Array.isArray(normalized.工作经历)) {
    let allProjects = [];
    normalized.工作经历.forEach(exp => {
      if (exp.项目经历 && Array.isArray(exp.项目经历)) {
        allProjects.push(...exp.项目经历);
      }
    });
    if (allProjects.length > 0) normalized.项目经历 = allProjects;
    // 对工作经历去重
    const seen = new Set();
    normalized.工作经历 = normalized.工作经历.filter(exp => {
      const key = (exp.公司 || '') + '-' + (exp.职位 || '') + '-' + (exp.工作时间 || '');
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
  // 6. 证书兼容
  if (normalized.技能证书 && Array.isArray(normalized.技能证书)) {
    normalized.证书 = normalized.技能证书.map(c => c.证书名称 || c.name || c);
    delete normalized.技能证书;
  }
  // 7. 对所有简历 section 去重并保证为数组
  ['工作经历', '项目经历', '专业能力', '核心优势', '综合素质', '证书', '技能'].forEach(key => {
    if (Array.isArray(normalized[key])) {
      normalized[key] = dedupArray(normalized[key]);
    }
    // 保证这些字段一定是数组
    if (normalized[key] && !Array.isArray(normalized[key])) {
      normalized[key] = [normalized[key]];
    }
  });
  // 补充：保证工作经历为数组
  if (normalized.工作经历 && !Array.isArray(normalized.工作经历)) {
    normalized.工作经历 = [normalized.工作经历];
  }
  return normalized;
}

const normalizedData = computed(() => {
  if (!props.data) return {};
  return normalizeResumeData(props.data);
});
console.log(normalizedData.value);
// Helper computed properties to check if a section has any data to display
const hasBasicInfo = computed(() => {
  const d = normalizedData.value;
  return (d.hasOwnProperty('姓名') && d.姓名) ||
         (d.hasOwnProperty('年龄') && d.年龄) ||
         (d.hasOwnProperty('性别') && d.性别) ||
         (d.hasOwnProperty('手机') && d.手机) ||
         (d.hasOwnProperty('邮箱') && d.邮箱) ||
         (d.hasOwnProperty('意向岗位') && d.意向岗位) ||
         (d.hasOwnProperty('期望行业') && d.期望行业) ||
         (d.hasOwnProperty('薪资要求') && d.薪资要求) ||
         (d.hasOwnProperty('经验') && d.经验);
});

const hasSkillsInfo = computed(() => {
  const d = normalizedData.value;
  return (d.技能?.length > 0 && d.技能.some(s => s)) ||
         (d.编程语言?.length > 0 && d.编程语言.some(s => s)) ||
         (d.框架?.length > 0 && d.框架.some(s => s)) ||
         (d.hasOwnProperty('Web应用程序开发') && d.Web应用程序开发) ||
         (d.hasOwnProperty('数据处理与分析') && d.数据处理与分析) ||
         (d.hasOwnProperty('数据科学与大数据技术') && d.数据科学与大数据技术) ||
         (d.hasOwnProperty('技能描述') && d.技能描述);
});

const hasEducationInfo = computed(() => {
  const d = normalizedData.value.学历;
  return d && (
    (d.hasOwnProperty('学校') && d.学校) ||
    (d.hasOwnProperty('学位') && d.学位) ||
    (d.hasOwnProperty('专业') && d.专业) ||
    (d.核心课程?.length > 0 && d.核心课程.some(s => s)) ||
    (d.hasOwnProperty('时间') && d.时间) ||
    (d.hasOwnProperty('学分绩点') && d.学分绩点)
  );
});

const hasLanguageInfo = computed(() => {
  const d = normalizedData.value.语言能力;
  return d && (
    (d.hasOwnProperty('法语') && d.法语) ||
    (d.hasOwnProperty('英语') && d.英语) ||
    (d.hasOwnProperty('普通话') && d.普通话)
  );
});

// 递归美观渲染对象/数组
function renderValue(val) {
  if (Array.isArray(val)) {
    return val.map((v, i) => renderValue(v)).join('、');
  } else if (typeof val === 'object' && val !== null) {
    return Object.entries(val).map(([k, v]) => `<div class='kv-item'><span class='kv-key'>${k}：</span><span class='kv-value'>${renderValue(v)}</span></div>`).join('');
  } else {
    return val;
  }
}
</script>

<style scoped>
.resume-data-renderer {
  min-height: 100vh;
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 24px 15px 24px;
  background: linear-gradient(135deg, #e0e7ff 0%, #f8fafc 100%);
  box-sizing: border-box;
  border-radius: 32px;
}

@media (max-width: 600px) {
  .resume-data-renderer {
    padding: 16px 2vw 32px 2vw;
    border-radius: 12px;
  }
}

.data-section {
  position: relative;
  border-radius: 20px;
  padding: 32px 32px 32px 40px;
  background: rgba(255,255,255,0.85);
  backdrop-filter: blur(8px);
  margin-bottom: 36px;
  border-left: 8px solid transparent;
  overflow: hidden;
}
.data-section::before {
  content: '';
  position: absolute;
  left: 0; top: 0; bottom: 0;
  width: 8px;
  border-radius: 20px 0 0 20px;
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
  z-index: 1;
}

.section-title, .gradient-title {
  font-size: 20px;
  font-weight: 800;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 10px;
  z-index: 2;
  position: relative;
}

.accordion-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.4s, padding 0.4s;
  opacity: 0;
  transform: translateY(-10px);
  padding: 0 20px;
}
.accordion-content.expanded {
  max-height: 2000px;
  opacity: 1;
  transform: translateY(0);
  margin-top: 24px;
  padding: 0 20px 20px 20px;
}

.experience-item.decorated-exp, .education-item {
  border-radius: 18px;
  background: rgba(255,255,255,0.92);
  padding: 24px 28px 24px 32px;
  margin-bottom: 24px;
  border-left: 6px solid #667eea;
  position: relative;
  overflow: hidden;
}
.experience-item.decorated-exp::before, .education-item::before {
  content: '';
  position: absolute;
  left: 0; top: 0; bottom: 0;
  width: 6px;
  border-radius: 18px 0 0 18px;
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
  z-index: 1;
}

.company.highlight, .school.highlight {
  color: #667eea;
  font-weight: 800;
  font-size: 18px;
  background: none;
  padding: 0;
  border-radius: 0;
}

.exp-header, .edu-header {
  display: flex;
  align-items: center;
  gap: 32px;
  margin-bottom: 28px;
  flex-wrap: wrap;
  padding-bottom: 20px;
  border-bottom: 2px solid #f1f5f9;
  position: relative;
}

.exp-header::after, .edu-header::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 60px;
  height: 2px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  border-radius: 1px;
}

.exp-header span, .edu-header span {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  color: #4a5568;
  padding: 8px 16px;
  background: rgba(102, 126, 234, 0.05);
  border-radius: 20px;
  transition: all 0.3s ease;
}

.exp-header span:hover, .edu-header span:hover {
  background: rgba(102, 126, 234, 0.1);
  transform: translateY(-1px);
}

.exp-header .company, .edu-header .school {
  font-size: 18px;
  font-weight: 700;
  color: #1e293b;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 10px 20px;
  border-radius: 25px;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

.exp-header .position, .edu-header .degree {
  color: #667eea;
  font-weight: 600;
  background: rgba(102, 126, 234, 0.1);
}

.exp-header .time, .edu-header .major {
  color: #64748b;
  font-weight: 500;
  background: rgba(100, 116, 139, 0.1);
}

.exp-content {
  margin-bottom: 24px;
}

.exp-content .label {
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 16px;
  display: block;
  font-size: 16px;
  padding: 8px 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 20px;
  display: inline-block;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.2);
}

.duty-item {
  margin-bottom: 16px;
  padding: 16px 20px 16px 50px;
  position: relative;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-radius: 12px;
  border-left: 4px solid #667eea;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.06);
  transition: all 0.3s ease;
}

.duty-item:hover {
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  transform: translateX(4px);
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.1);
}

.duty-item:last-child {
  margin-bottom: 0;
}

.duty-item i {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #667eea;
  font-size: 16px;
  background: white;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.2);
}

.education-item {
  padding: 24px;
  background: linear-gradient(120deg, #fff 80%, #f0f4ff 100%);
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.06);
}

.courses {
  margin-top: 20px;
}

.courses .label {
  font-weight: 600;
  color: #4a5568;
  margin-bottom: 12px;
  display: block;
}

.list-content {
  margin-top: 16px;
}

.list-item {
  margin-bottom: 12px;
  padding-left: 20px;
  position: relative;
}

.list-item:before {
  content: '•';
  position: absolute;
  left: 0;
  color: #667eea;
  font-weight: bold;
}

.list-item:last-child {
  margin-bottom: 0;
}
.loose-grid {
  gap: 40px 48px !important;
}
.info-item {
  padding: 16px 0 !important;
}
.data-section {
  border-radius: 14px;
  padding: 32px;
}

/* 手风琴样式 */
.accordion-section {
  overflow: hidden;
  position: relative;
}

.accordion-header {
  cursor: pointer;
  user-select: none;
  position: relative;
  transition: all 0.3s ease;
  padding: 20px 24px;
  margin: -20px -24px 0 -24px;
  border-radius: 12px 12px 0 0;
  border-bottom: 2px solid rgba(102, 126, 234, 0.1);
}

.accordion-header:hover {
  
  transform: translateY(-1px);
}





.accordion-icon {
  position: absolute;
  right: 24px;
  top: 50%;
  transform: translateY(-50%);
  transition: all 0.3s ease;
  color: #3b4cca;
  font-size: 22px;
  text-shadow: 0 1px 2px #fff, 0 0 2px #3b4cca;
}

.accordion-header:hover .accordion-icon {
  background: none;
  transform: translateY(-50%);
}

.accordion-icon.expanded {
  transform: translateY(-50%) rotate(180deg);
}

.accordion-content {
  color: black;
  max-height: 0;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0;
  transform: translateY(-10px);
  padding: 0 20px;
}

.accordion-content.expanded {
  max-height: 2000px;
  opacity: 1;
  transform: translateY(0);
  margin-top: 24px;
  padding: 0 20px 20px 20px;
}

.skill-tag.gradient-tag, .certificate-tag.gradient-tag, .course-tag.gradient-tag {
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  border: none;
  font-weight: 700;
  padding: 7px 18px;
  border-radius: 20px;
  margin-right: 8px;
  margin-bottom: 8px;
  font-size: 14px;
  letter-spacing: 0.5px;
}

.skill-tags, .certificate-tags, .course-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 16px;
  align-items: flex-end;
  margin-top: 8px;
}

.skill-tag.gradient-tag, .certificate-tag.gradient-tag, .course-tag.gradient-tag {
  white-space: nowrap;
  min-width: 80px;
  text-align: center;
  box-sizing: border-box;
}

.certificate-tag .issuer {
  color: #888;
  font-size: 13px;
  margin-left: 4px;
}

.kv-item {
  margin-bottom: 4px;
  font-size: 15px;
}
.kv-key {
  color: #3b82f6;
  font-weight: 600;
  margin-right: 4px;
}
.kv-value {
  color: #222;
}

@media (max-width: 600px) {
  .data-section {
    padding: 18px 8px 18px 16px;
    border-radius: 10px;
  }
  .experience-item.decorated-exp, .education-item {
    padding: 12px 8px 12px 14px;
    border-radius: 8px;
  }
}
</style>
