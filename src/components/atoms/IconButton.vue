<script setup>
const emit = defineEmits(['click'])
</script>

<template>
  <button
    @click="emit('click')"
    class="text-gray-400 hover:text-red-500 transition-colors"
  >
    <slot />
  </button>
</template>
