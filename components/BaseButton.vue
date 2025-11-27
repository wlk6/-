<template>
  <button
    :class="['base-btn', variant, size]"
    @click="onClick"
    :type="type"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<script setup>
const props = defineProps({
  variant: { type: String, default: '' },
  size: { type: String, default: '' },
  type: { type: String, default: 'button' },
  disabled: { type: Boolean, default: false }
});
const emit = defineEmits(['click']);
function onClick(event) {
  if (event && typeof event.stopPropagation === 'function') {
    event.stopPropagation();
  }
  emit('click', event);
}
</script>

<style scoped>
.base-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  background: #f3f4f6;
  color: #374151;
}
.base-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.base-btn.ghost {
  background: transparent;
  color: #ef4444;
}
.base-btn.icon {
  padding: 6px;
  border-radius: 50%;
  background: transparent;
}
.base-btn.outline {
  border: 1.5px solid #e5e7eb;
  background: transparent;
  color: #374151;
}
.base-btn.primary {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}
.base-btn.secondary {
  background: #f1f5f9;
  color: #374151;
  border: 1px solid #e2e8f0;
}
</style>
