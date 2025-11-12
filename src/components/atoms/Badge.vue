<script setup>
const props = defineProps({
  label: String,
  value: String
})
</script>

<template>
  <div>
    <p v-if="label" class="text-sm text-gray-500">{{ label }}</p>
    <p class="text-2xl font-light text-gray-800 font-mono">{{ value }}</p>
  </div>
</template>
