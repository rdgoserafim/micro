<script setup>
import TimeDisplay from '../atoms/TimeDisplay.vue'

const props = defineProps({
  day: String,
  totalTime: Number
})

const formatTime = (ms) => {
  const totalSeconds = Math.floor(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}
</script>

<template>
  <div class="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
    <h3 class="text-lg font-medium text-gray-800">{{ day }}</h3>
    <span class="text-sm font-mono text-gray-600">{{ formatTime(totalTime) }}</span>
  </div>
</template>
