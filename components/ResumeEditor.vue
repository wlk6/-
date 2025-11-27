<template>
  <div class="resume-editor">
    <div class="editor-form">
      <!-- 基本信息 -->
      <BaseCard>
        <template #icon><UserIcon class="h-6 w-6 text-purple-600" /></template>
        <template #header>基本信息</template>
        <div class="form-grid">
          <BaseInput label="姓名" v-model="localData.姓名" placeholder="请输入姓名" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
          <BaseInput label="年龄" v-model="localData.年龄" placeholder="请输入年龄" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
          <BaseSelect
            label="性别"
            v-model="localData.性别"
            placeholder="请选择性别"
            :options="[{ value: '男', label: '男' }, { value: '女', label: '女' }, { value: '其他', label: '其他' }]"
            @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate"
          />
          <BaseInput label="手机" v-model="localData.手机" placeholder="请输入手机号" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
          <BaseInput label="邮箱" v-model="localData.邮箱" type="email" placeholder="请输入邮箱" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
          <BaseInput label="意向岗位" v-model="localData.意向岗位" placeholder="请输入意向岗位" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
          <BaseInput label="期望行业" v-model="localData.期望行业" placeholder="请输入期望行业" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
          <BaseInput label="薪资要求" v-model="localData.薪资要求" placeholder="请输入薪资要求" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
          <BaseInput label="经验" v-model="localData.经验" placeholder="请输入工作经验" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
        </div>
      </BaseCard>

      <!-- 技能 -->
      <BaseCard>
        <template #icon><LightbulbIcon class="h-6 w-6 text-purple-600" /></template>
        <template #header>技能</template>
        <div class="form-grid">
          <div class="form-group full-width">
            <label class="text-sm font-medium text-gray-700">技能列表</label>
            <div class="array-editor">
              <div v-for="(item, index) in localData.技能" :key="index" class="array-item">
                <BaseInput v-model="localData.技能[index]" placeholder="请输入技能" :label="`技能 ${index + 1}`" :id="`skill-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
                <BaseButton variant="ghost" size="icon" @click="removeArrayItem('技能', index)">
                  <XIcon class="h-4 w-4 text-red-500" />
                  <span class="sr-only">删除技能</span>
                </BaseButton>
              </div>
              <BaseButton variant="outline" @click="addArrayItem('技能')">
                <PlusIcon class="h-4 w-4 mr-2" />
                添加技能
              </BaseButton>
            </div>
          </div>
          <div class="form-group full-width">
            <label class="text-sm font-medium text-gray-700">编程语言</label>
            <div class="array-editor">
              <div v-for="(item, index) in localData.编程语言" :key="index" class="array-item">
                <BaseInput v-model="localData.编程语言[index]" placeholder="请输入编程语言" :label="`编程语言 ${index + 1}`" :id="`lang-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
                <BaseButton variant="ghost" size="icon" @click="removeArrayItem('编程语言', index)">
                  <XIcon class="h-4 w-4 text-red-500" />
                  <span class="sr-only">删除编程语言</span>
                </BaseButton>
              </div>
              <BaseButton variant="outline" @click="addArrayItem('编程语言')">
                <PlusIcon class="h-4 w-4 mr-2" />
                添加编程语言
              </BaseButton>
            </div>
          </div>
          <div class="form-group full-width">
            <label class="text-sm font-medium text-gray-700">框架</label>
            <div class="array-editor">
              <div v-for="(item, index) in localData.框架" :key="index" class="array-item">
                <BaseInput v-model="localData.框架[index]" placeholder="请输入框架" :label="`框架 ${index + 1}`" :id="`framework-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
                <BaseButton variant="ghost" size="icon" @click="removeArrayItem('框架', index)">
                  <XIcon class="h-4 w-4 text-red-500" />
                  <span class="sr-only">删除框架</span>
                </BaseButton>
              </div>
              <BaseButton variant="outline" @click="addArrayItem('框架')">
                <PlusIcon class="h-4 w-4 mr-2" />
                添加框架
              </BaseButton>
            </div>
          </div>
          <BaseInput label="Web应用程序开发" v-model="localData.Web应用程序开发" placeholder="请输入Web应用开发能力" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
          <BaseInput label="数据处理与分析" v-model="localData.数据处理与分析" placeholder="请输入数据处理与分析能力" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
          <BaseInput label="数据科学与大数据技术" v-model="localData.数据科学与大数据技术" placeholder="请输入数据科学与大数据技术能力" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
          <BaseInput label="技能描述" v-model="localData.技能描述" placeholder="请输入技能描述" is-textarea @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
        </div>
      </BaseCard>

      <!-- 证书 -->
      <BaseCard>
        <template #icon><AwardIcon class="h-6 w-6 text-purple-600" /></template>
        <template #header>证书</template>
        <div class="array-editor">
          <div v-for="(item, index) in localData.证书" :key="index" class="array-item">
            <template v-if="typeof item === 'object' && item !== null">
              <BaseInput v-model="localData.证书[index].证书名称" placeholder="请输入证书名称" :label="`证书名称 ${index + 1}`" :id="`cert-name-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
              <BaseInput v-model="localData.证书[index].颁发机构" placeholder="请输入颁发机构" :label="`颁发机构 ${index + 1}`" :id="`cert-org-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
            </template>
            <template v-else>
              <BaseInput v-model="localData.证书[index]" placeholder="请输入证书名称" :label="`证书 ${index + 1}`" :id="`cert-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
            </template>
            <BaseButton variant="ghost" size="icon" @click="removeArrayItem('证书', index)">
              <XIcon class="h-4 w-4 text-red-500" />
              <span class="sr-only">删除证书</span>
            </BaseButton>
          </div>
          <BaseButton variant="outline" @click="addCert">
            <PlusIcon class="h-4 w-4 mr-2" />
            添加证书
          </BaseButton>
        </div>
      </BaseCard>

      <!-- 专业能力 -->
      <BaseCard>
        <template #icon><BriefcaseIcon class="h-6 w-6 text-purple-600" /></template>
        <template #header>专业能力</template>
        <div class="array-editor">
          <div v-for="(item, index) in localData.专业能力" :key="index" class="array-item">
            <BaseInput v-model="localData.专业能力[index]" placeholder="请输入专业能力描述" is-textarea :label="`专业能力 ${index + 1}`" :id="`prof-skill-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
            <BaseButton variant="ghost" size="icon" @click="removeArrayItem('专业能力', index)">
              <XIcon class="h-4 w-4 text-red-500" />
              <span class="sr-only">删除专业能力</span>
            </BaseButton>
          </div>
          <BaseButton variant="outline" @click="addArrayItem('专业能力')">
            <PlusIcon class="h-4 w-4 mr-2" />
            添加专业能力
          </BaseButton>
        </div>
      </BaseCard>

      <!-- 核心优势 -->
      <BaseCard>
        <template #icon><StarIcon class="h-6 w-6 text-purple-600" /></template>
        <template #header>核心优势</template>
        <div class="array-editor">
          <div v-for="(item, index) in localData.核心优势" :key="index" class="array-item">
            <BaseInput v-model="localData.核心优势[index]" placeholder="请输入核心优势" is-textarea :label="`核心优势 ${index + 1}`" :id="`core-strength-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
            <BaseButton variant="ghost" size="icon" @click="removeArrayItem('核心优势', index)">
              <XIcon class="h-4 w-4 text-red-500" />
              <span class="sr-only">删除核心优势</span>
            </BaseButton>
          </div>
          <BaseButton variant="outline" @click="addArrayItem('核心优势')">
            <PlusIcon class="h-4 w-4 mr-2" />
            添加核心优势
          </BaseButton>
        </div>
      </BaseCard>

      <!-- 工作经历 -->
      <BaseCard>
        <template #icon><BuildingIcon class="h-6 w-6 text-purple-600" /></template>
        <template #header>工作经历</template>
        <BaseAccordion>
          <BaseAccordionItem v-for="(exp, index) in localData.工作经历" :key="index" :value="`work-exp-${index}`">
            <template #trigger>
              <h4 class="text-lg font-semibold">工作经历 {{ index + 1 }} - {{ exp.公司 || '新工作经历' }}</h4>
              <BaseButton variant="ghost" size="icon" @click.stop="removeWorkExperience(index)">
                <Trash2Icon class="h-5 w-5 text-red-500" />
                <span class="sr-only">删除工作经历</span>
              </BaseButton>
            </template>
            <div class="experience-editor">
              <div class="form-grid">
                <BaseInput :label="`公司`" v-model="exp.公司" placeholder="请输入公司名称" :id="`company-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
                <BaseInput :label="`职位`" v-model="exp.职位" placeholder="请输入职位" :id="`position-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
                <BaseInput :label="`工作时间`" v-model="exp.工作时间" placeholder="如：2020.01-2023.12" :id="`work-time-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
              </div>
              <div class="form-group full-width">
                <label class="text-sm font-medium text-gray-700">职责及业绩</label>
                <div class="array-editor">
                  <div v-for="(duty, dutyIndex) in exp.职责及业绩" :key="dutyIndex" class="array-item">
                    <BaseInput v-model="exp.职责及业绩[dutyIndex]" placeholder="请输入工作职责和业绩" is-textarea :label="`职责 ${dutyIndex + 1}`" :id="`duty-${index}-${dutyIndex}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
                    <BaseButton variant="ghost" size="icon" @click="removeExpDuty(index, dutyIndex)">
                      <XIcon class="h-4 w-4 text-red-500" />
                      <span class="sr-only">删除职责</span>
                    </BaseButton>
                  </div>
                  <BaseButton variant="outline" @click="addExpDuty(index)">
                    <PlusIcon class="h-4 w-4 mr-2" />
                    添加职责
                  </BaseButton>
                </div>
              </div>
              <div class="form-group full-width">
                <label class="text-sm font-medium text-gray-700">成果</label>
                <div class="array-editor">
                  <div v-for="(result, resultIndex) in exp.成果" :key="resultIndex" class="array-item">
                    <BaseInput v-model="exp.成果[resultIndex]" placeholder="请输入工作成果" is-textarea :label="`成果 ${resultIndex + 1}`" :id="`result-${index}-${resultIndex}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
                    <BaseButton variant="ghost" size="icon" @click="removeExpResult(index, resultIndex)">
                      <XIcon class="h-4 w-4 text-red-500" />
                      <span class="sr-only">删除成果</span>
                    </BaseButton>
                  </div>
                  <BaseButton variant="outline" @click="addExpResult(index)">
                    <PlusIcon class="h-4 w-4 mr-2" />
                    添加成果
                  </BaseButton>
                </div>
              </div>
              <div class="form-group full-width">
                <label class="text-sm font-medium text-gray-700">工作内容</label>
                <div class="array-editor">
                  <div v-for="(content, contentIndex) in exp.工作内容" :key="contentIndex" class="array-item">
                    <BaseInput v-model="exp.工作内容[contentIndex]" placeholder="请输入工作内容" is-textarea :label="`工作内容 ${contentIndex + 1}`" :id="`content-${index}-${contentIndex}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
                    <BaseButton variant="ghost" size="icon" @click="removeExpContent(index, contentIndex)">
                      <XIcon class="h-4 w-4 text-red-500" />
                      <span class="sr-only">删除工作内容</span>
                    </BaseButton>
                  </div>
                  <BaseButton variant="outline" @click="addExpContent(index)">
                    <PlusIcon class="h-4 w-4 mr-2" />
                    添加工作内容
                  </BaseButton>
                </div>
              </div>
            </div>
          </BaseAccordionItem>
        </BaseAccordion>
        <BaseButton variant="secondary" class="mt-4 w-full" @click="addWorkExperience">
          <PlusIcon class="h-4 w-4 mr-2" />
          添加工作经历
        </BaseButton>
      </BaseCard>

      <!-- 教育背景 -->
      <BaseCard>
        <template #icon><GraduationCapIcon class="h-6 w-6 text-purple-600" /></template>
        <template #header>教育背景</template>
        <div class="form-grid">
          <BaseInput label="学校" v-model="localData.学历.学校" placeholder="请输入学校名称" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
          <BaseInput label="学位" v-model="localData.学历.学位" placeholder="请输入学位" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
          <BaseInput label="专业" v-model="localData.学历.专业" placeholder="请输入专业" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
          <BaseInput label="时间" v-model="localData.学历.时间" placeholder="如：2018.09-2022.06" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
          <BaseInput label="学分绩点" v-model="localData.学历.学分绩点" placeholder="请输入学分绩点" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
        </div>
        <div class="form-group full-width mt-4">
          <label class="text-sm font-medium text-gray-700">核心课程</label>
          <div class="array-editor">
            <div v-for="(course, index) in localData.学历.核心课程" :key="index" class="array-item">
              <BaseInput v-model="localData.学历.核心课程[index]" placeholder="请输入课程名称" :label="`课程 ${index + 1}`" :id="`course-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
              <BaseButton variant="ghost" size="icon" @click="removeCourse(index)">
                <XIcon class="h-4 w-4 text-red-500" />
                <span class="sr-only">删除课程</span>
              </BaseButton>
            </div>
            <BaseButton variant="outline" @click="addCourse">
              <PlusIcon class="h-4 w-4 mr-2" />
              添加课程
            </BaseButton>
          </div>
        </div>
      </BaseCard>

      <!-- 项目经历 -->
      <BaseCard>
        <template #icon><FolderDotIcon class="h-6 w-6 text-purple-600" /></template>
        <template #header>项目经历</template>
        <BaseAccordion>
          <BaseAccordionItem v-for="(proj, index) in localData.项目经历" :key="index" :value="`project-exp-${index}`">
            <template #trigger>
              <h4 class="text-lg font-semibold">项目经历 {{ index + 1 }} - {{ proj.项目名称 || '新项目经历' }}</h4>
              <BaseButton variant="ghost" size="icon" @click.stop="removeProjectExperience(index)">
                <Trash2Icon class="h-5 w-5 text-red-500" />
                <span class="sr-only">删除项目经历</span>
              </BaseButton>
            </template>
            <div class="experience-editor">
              <div class="form-grid">
                <BaseInput :label="`项目名称`" v-model="proj.项目名称" placeholder="请输入项目名称" :id="`proj-name-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
                <BaseInput :label="`时间`" v-model="proj.时间" placeholder="如：2023.01-2023.06" :id="`proj-time-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
                <BaseInput :label="`角色`" v-model="proj.角色" placeholder="请输入项目角色" :id="`proj-role-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
                <BaseInput :label="`职位`" v-model="proj.职位" placeholder="请输入项目职位" :id="`proj-position-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
              </div>
              <BaseInput :label="`项目描述`" v-model="proj.项目描述" placeholder="请输入项目描述" is-textarea :id="`proj-desc-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
              <div class="form-group full-width">
                <label class="text-sm font-medium text-gray-700">职责与业绩</label>
                <div class="array-editor">
                  <div v-for="(duty, dutyIndex) in proj.职责与业绩" :key="dutyIndex" class="array-item">
                    <BaseInput v-model="proj.职责与业绩[dutyIndex]" placeholder="请输入项目职责和业绩" is-textarea :label="`职责 ${dutyIndex + 1}`" :id="`proj-duty-${index}-${dutyIndex}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
                    <BaseButton variant="ghost" size="icon" @click="removeProjectDuty(index, dutyIndex)">
                      <XIcon class="h-4 w-4 text-red-500" />
                      <span class="sr-only">删除职责</span>
                    </BaseButton>
                  </div>
                  <BaseButton variant="outline" @click="addProjectDuty(index)">
                    <PlusIcon class="h-4 w-4 mr-2" />
                    添加职责
                  </BaseButton>
                </div>
              </div>
              <div class="form-group full-width">
                <label class="text-sm font-medium text-gray-700">成员</label>
                <div class="array-editor">
                  <div v-for="(member, memberIndex) in proj.成员" :key="memberIndex" class="array-item">
                    <BaseInput v-model="proj.成员[memberIndex]" placeholder="请输入成员姓名" :label="`成员 ${memberIndex + 1}`" :id="`proj-member-${index}-${memberIndex}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
                    <BaseButton variant="ghost" size="icon" @click="removeProjectMember(index, memberIndex)">
                      <XIcon class="h-4 w-4 text-red-500" />
                      <span class="sr-only">删除成员</span>
                    </BaseButton>
                  </div>
                  <BaseButton variant="outline" @click="addProjectMember(index)">
                    <PlusIcon class="h-4 w-4 mr-2" />
                    添加成员
                  </BaseButton>
                </div>
              </div>
            </div>
          </BaseAccordionItem>
        </BaseAccordion>
        <BaseButton variant="secondary" class="mt-4 w-full" @click="addProjectExperience">
          <PlusIcon class="h-4 w-4 mr-2" />
          添加项目经历
        </BaseButton>
      </BaseCard>

      <!-- 综合素质 -->
      <BaseCard>
        <template #icon><SparklesIcon class="h-6 w-6 text-purple-600" /></template>
        <template #header>综合素质</template>
        <div class="array-editor">
          <div v-for="(item, index) in localData.综合素质" :key="index" class="array-item">
            <BaseInput v-model="localData.综合素质[index]" placeholder="请输入综合素质" is-textarea :label="`综合素质 ${index + 1}`" :id="`qual-${index}`" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
            <BaseButton variant="ghost" size="icon" @click="removeArrayItem('综合素质', index)">
              <XIcon class="h-4 w-4 text-red-500" />
              <span class="sr-only">删除综合素质</span>
            </BaseButton>
          </div>
          <BaseButton variant="outline" @click="addArrayItem('综合素质')">
            <PlusIcon class="h-4 w-4 mr-2" />
            添加综合素质
          </BaseButton>
        </div>
      </BaseCard>

      <!-- 语言能力 -->
      <BaseCard>
        <template #icon><LanguagesIcon class="h-6 w-6 text-purple-600" /></template>
        <template #header>语言能力</template>
        <div class="form-grid">
          <BaseInput label="法语" v-model="localData.语言能力.法语" placeholder="请输入法语水平" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
          <BaseInput label="英语" v-model="localData.语言能力.英语" placeholder="请输入英语水平" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
          <BaseInput label="普通话" v-model="localData.语言能力.普通话" placeholder="请输入普通话水平" @input="emitUpdate" @change="emitUpdate" @update:modelValue="emitUpdate" />
        </div>
      </BaseCard>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { getDefaultResumeSchema, deepMerge } from '../assets/utils/resumeUtils'; 
// 自定义 UI 组件
import BaseCard from './BaseCard.vue';
import BaseInput from './BaseInput.vue';
import BaseSelect from './BaseSelect.vue';
import BaseButton from './BaseButton.vue';
import BaseAccordion from './BaseAccordion.vue';
import BaseAccordionItem from './BaseAccordionItem.vue';

// 自定义图标组件 (SVG 内联)
import UserIcon from './icons/UserIcon.vue';
import LightbulbIcon from './icons/LightbulbIcon.vue';
import AwardIcon from './icons/AwardIcon.vue';
import BriefcaseIcon from './icons/BriefcaseIcon.vue';
import StarIcon from './icons/StarIcon.vue';
import BuildingIcon from './icons/BuildingIcon.vue';
import GraduationCapIcon from './icons/GraduationCapIcon.vue';
import FolderDotIcon from './icons/FolderDotIcon.vue';
import SparklesIcon from './icons/SparklesIcon.vue';
import LanguagesIcon from './icons/LanguagesIcon.vue';
import PlusIcon from './icons/PlusIcon.vue';
import XIcon from './icons/XIcon.vue';
import Trash2Icon from './icons/Trash2Icon.vue';

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({})
  }
});

const emit = defineEmits(['update:modelValue']);

const localData = ref(getDefaultResumeSchema());

// 只监听 props.modelValue → localData
watch(() => props.modelValue, (newVal) => {
  if (newVal && Object.keys(newVal).length > 0) {
    localData.value = deepMerge(getDefaultResumeSchema(), newVal);
  } else {
    localData.value = getDefaultResumeSchema();
  }
}, { immediate: true, deep: true });

// emitUpdate 方法
function emitUpdate() {
  emit('update:modelValue', { ...localData.value });
}

// 数组项操作通用函数
const addArrayItem = (field) => {
  if (!localData.value[field]) {
    localData.value[field] = [];
  }
  localData.value[field].push('');
  emitUpdate();
};

const removeArrayItem = (field, index) => {
  localData.value[field].splice(index, 1);
  emitUpdate();
};

// 工作经历操作
const addWorkExperience = () => {
  localData.value.工作经历.push({
    公司: '',
    职位: '',
    工作时间: '',
    职责及业绩: [''],
    成果: [''],
    工作内容: [''],
  });
  emitUpdate();
};

const removeWorkExperience = (index) => {
  localData.value.工作经历.splice(index, 1);
  emitUpdate();
};

const addExpDuty = (expIndex) => {
  localData.value.工作经历[expIndex].职责及业绩.push('');
  emitUpdate();
};

const removeExpDuty = (expIndex, dutyIndex) => {
  localData.value.工作经历[expIndex].职责及业绩.splice(dutyIndex, 1);
  emitUpdate();
};

const addExpResult = (expIndex) => {
  localData.value.工作经历[expIndex].成果.push('');
  emitUpdate();
};

const removeExpResult = (expIndex, resultIndex) => {
  localData.value.工作经历[expIndex].成果.splice(resultIndex, 1);
  emitUpdate();
};

const addExpContent = (expIndex) => {
  localData.value.工作经历[expIndex].工作内容.push('');
  emitUpdate();
};

const removeExpContent = (expIndex, contentIndex) => {
  localData.value.工作经历[expIndex].工作内容.splice(contentIndex, 1);
  emitUpdate();
};

// 教育背景核心课程操作
const addCourse = () => {
  if (!localData.value.学历.核心课程) {
    localData.value.学历.核心课程 = [];
  }
  localData.value.学历.核心课程.push('');
  emitUpdate();
};

const removeCourse = (index) => {
  localData.value.学历.核心课程.splice(index, 1);
  emitUpdate();
};

// 新增证书操作，支持对象型
const addCert = () => {
  localData.value.证书.push({ 证书名称: '', 颁发机构: '' });
  emitUpdate();
};

// 项目经历操作
const addProjectExperience = () => {
  localData.value.项目经历.push({
    项目名称: '',
    时间: '',
    角色: '',
    职责与业绩: [''],
    项目描述: '',
    成员: [''],
    职位: '',
  });
  emitUpdate();
};

const removeProjectExperience = (index) => {
  localData.value.项目经历.splice(index, 1);
  emitUpdate();
};

const addProjectDuty = (projIndex) => {
  localData.value.项目经历[projIndex].职责与业绩.push('');
  emitUpdate();
};

const removeProjectDuty = (projIndex, dutyIndex) => {
  localData.value.项目经历[projIndex].职责与业绩.splice(dutyIndex, 1);
  emitUpdate();
};

const addProjectMember = (projIndex) => {
  localData.value.项目经历[projIndex].成员.push('');
  emitUpdate();
};

const removeProjectMember = (projIndex, memberIndex) => {
  localData.value.项目经历[projIndex].成员.splice(memberIndex, 1);
  emitUpdate();
};
</script>

<style>
/* 全局 Tailwind CSS 导入 */
@tailwind base;
@tailwind components;
@tailwind utilities;
</style>

<style scoped>
.resume-editor {
  @apply bg-gradient-to-br from-purple-50 to-indigo-50 min-h-screen p-4 md:p-8 lg:p-12;
  font-family: 'Inter', 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
}

.editor-form {
  @apply max-w-4xl mx-auto space-y-8;
}

/* BaseCard 内部的样式，因为 BaseCard 已经有自己的样式了 */
/* .form-section 样式被 BaseCard 替代 */

.form-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4;
}

.form-group {
  @apply flex flex-col space-y-2;
}

.form-group.full-width {
  @apply col-span-full;
}

.array-editor {
  @apply flex flex-col space-y-3;
}

.array-item {
  @apply flex items-center gap-2;
}

.experience-editor {
  @apply bg-gray-50 rounded-lg p-4 mt-2 border border-gray-200;
}

/* 滚动条美化 */
::-webkit-scrollbar {
  @apply w-2 bg-gray-100 rounded-full;
}

::-webkit-scrollbar-thumb {
  @apply bg-purple-300 rounded-full;
}

::-webkit-scrollbar-thumb:hover {
  @apply bg-purple-400;
}
</style>
