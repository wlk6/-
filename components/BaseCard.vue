<template>
  <div class="bg-white rounded-xl shadow-lg p-6 md:p-8">
    <div v-if="$slots.header" class="flex items-center gap-3 mb-4">
      <slot name="icon"></slot>
      <h2 class="text-2xl font-bold text-purple-800">
        <slot name="header"></slot>
      </h2>
    </div>
    <slot></slot>
  </div>
</template>

<script setup>
// No script needed for a simple card wrapper
</script>
