<template>
  <div class="question-filter-card">
    <div class="filter-header">
      <i class="fas fa-filter filter-icon"></i>
      <h3>筛选题目</h3>
    </div>
    <div class="filter-content">
      <div class="form-group">
        <label for="role-select">角色/方向</label>
        <div class="select-wrapper">
          <select id="role-select" v-model="localFilters.role" class="filter-select">
            <option value="">全部</option>
            <option v-for="r in roles" :key="r.value" :value="r.value">{{ r.label }}</option>
          </select>
          <i class="fas fa-chevron-down select-arrow"></i>
        </div>
      </div>
      <div class="form-group">
        <label for="difficulty-select">难度</label>
        <div class="select-wrapper">
          <select id="difficulty-select" v-model="localFilters.difficulty" class="filter-select">
            <option value="">全部</option>
            <option v-for="d in difficulties" :key="d.value" :value="d.value">{{ d.label }}</option>
          </select>
          <i class="fas fa-chevron-down select-arrow"></i>
        </div>
      </div>
      <div class="form-group">
        <label for="keyword-input">关键词</label>
        <input
          id="keyword-input"
          type="text"
          v-model="localFilters.keyword"
          placeholder="输入关键词搜索..."
          class="filter-input"
          @keyup.enter="applyFilters"
        />
      </div>
     
      <div class="filter-actions">
        <button @click="resetFilters" class="btn btn-secondary">
          <i class="fas fa-redo"></i>
          重置
        </button>
        <button @click="applyFilters" class="btn btn-primary">
          <i class="fas fa-search"></i>
          搜索
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({ role: '', keyword: '', difficulty: '', type: '' }),
  },
  roles: {
    type: Array,
    default: () => [],
  },
  difficulties: {
    type: Array,
    default: () => [],
  },
  types: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(['update:modelValue', 'apply-filters']);

const localFilters = ref({ ...props.modelValue });

// 移除 types 相关props和onMounted逻辑

watch(
  () => props.modelValue,
  (newVal) => {
    localFilters.value = { ...newVal };
  },
  { deep: true }
);

const applyFilters = () => {
  console.log('应用筛选条件:', localFilters.value); // 调试日志
  emit('update:modelValue', { ...localFilters.value });
  emit('apply-filters');
};

const resetFilters = () => {
  localFilters.value = { role: '', keyword: '', difficulty: '', type: '' };
  emit('update:modelValue', { ...localFilters.value });
  emit('apply-filters');
};
</script>

<style scoped>
.question-filter-card {
  background: rgba(255, 255, 255, 0.85); /* 更通透的背景 */
  border-radius: 28px; /* 更圆润的边角 */
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08), 0 6px 16px rgba(0, 0, 0, 0.04);
  overflow: hidden;
  border: 1px solid rgba(226, 232, 240, 0.6);
  backdrop-filter: blur(15px); /* 玻璃拟态效果 */
  transition: all 0.3s ease;
}

.question-filter-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.1), 0 8px 20px rgba(0, 0, 0, 0.06);
}

.filter-header {
  padding: 24px 32px;
  border-bottom: 1px solid rgba(241, 245, 249, 0.8);
  display: flex;
  align-items: center;
  gap: 15px;
  background: linear-gradient(135deg, #f0f4ff, #e0e7ff); /* 柔和渐变头部 */
}

.filter-header h3 {
  margin: 0;
  font-size: 1.4rem;
  font-weight: 700;
  color: #1e293b;
}

.filter-icon {
  font-size: 24px;
  color: #6a82fb; /* 与主色调保持一致 */
}

.filter-content {
  padding: 32px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.form-group label {
  font-weight: 600;
  color: #374151;
  font-size: 15px;
}

.select-wrapper {
  position: relative;
}

.filter-select,
.filter-input {
  width: 100%;
  padding: 12px 18px;
  border: 1.5px solid #e5e7eb;
  border-radius: 14px; /* 更圆润 */
  font-size: 16px;
  background: white;
  color: #374151;
  transition: border-color 0.2s, box-shadow 0.2s;
  appearance: none; /* 移除默认样式 */
  -webkit-appearance: none;
  -moz-appearance: none;
}

.filter-select:focus,
.filter-input:focus {
  outline: none;
  border-color: #6a82fb;
  box-shadow: 0 0 0 4px rgba(106, 130, 251, 0.15); /* 更明显的焦点效果 */
}

.select-arrow {
  position: absolute;
  right: 18px;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  pointer-events: none; /* 不影响点击 */
}

.filter-actions {
  grid-column: 1 / -1;
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  border-top: 1px solid rgba(241, 245, 249, 0.8);
  margin-top: 8px;
}

.btn {
  padding: 12px 24px;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 10px;
  border: none;
  font-size: 15px;
  justify-content: center;
}

.btn-primary {
  background: linear-gradient(135deg, #6a82fb, #8b5cf6);
  color: white;
  box-shadow: 0 5px 15px rgba(106, 130, 251, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(106, 130, 251, 0.4);
}

.btn-secondary {
  background: #f1f5f9;
  color: #374151;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.btn-secondary:hover {
  background: #e2e8f0;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

@media (max-width: 768px) {
  .filter-content {
    grid-template-columns: 1fr;
    padding: 24px;
  }
  .filter-header {
    padding: 20px 24px;
  }
  .filter-actions {
    flex-direction: column;
    gap: 12px;
  }
  .btn {
    width: 100%;
  }
}
</style>
