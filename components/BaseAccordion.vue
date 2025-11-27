<template>
  <div class="w-full">
    <slot></slot>
  </div>
</template>

<script setup>
import { ref, provide } from 'vue';

const activeItems = ref([]);

const toggleItem = (value) => {
  const index = activeItems.value.indexOf(value);
  if (index > -1) {
    activeItems.value.splice(index, 1);
  } else {
    activeItems.value.push(value);
  }
};

const isActive = (value) => activeItems.value.includes(value);

provide('accordion', {
  toggleItem,
  isActive,
});
</script>
