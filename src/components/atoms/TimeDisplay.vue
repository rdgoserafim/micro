<script setup>
const props = defineProps({
  time: {
    type: Number,
    required: true
  },
  size: {
    type: String,
    default: 'large',
    validator: (value) => ['small', 'medium', 'large'].includes(value)
  }
})

const formatTime = (ms) => {
  const totalSeconds = Math.floor(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

const sizeClasses = {
  small: 'text-sm',
  medium: 'text-2xl',
  large: 'text-6xl'
}
</script>

<template>
  <div class="font-light text-gray-800 font-mono" :class="sizeClasses[size]">
    {{ formatTime(time) }}
  </div>
</template>
