<template>
  <div class="border-b border-gray-200">
    <div
      class="flex justify-between items-center w-full py-4 font-medium transition-all cursor-pointer hover:underline"
      @click="toggleItem(value)"
    >
      <slot name="trigger"></slot>
      <svg :class="['h-4 w-4 shrink-0 transition-transform duration-200', { 'rotate-180': isActive(value) }]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
      </svg>
    </div>
    <div v-if="isActive(value)" class="overflow-hidden transition-all duration-300 ease-in-out">
      <div class="pb-4 pt-0">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { inject } from 'vue';

const props = defineProps({
  value: {
    type: String,
    required: true,
  },
});

const { toggleItem, isActive } = inject('accordion');
</script>
