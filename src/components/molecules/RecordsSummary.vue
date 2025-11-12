<script setup>
import Badge from '../atoms/Badge.vue'
import BaseButton from '../atoms/BaseButton.vue'
import TimeDisplay from '../atoms/TimeDisplay.vue'

const props = defineProps({
  totalTime: Number
})

const emit = defineEmits(['clearAll'])

const formatTime = (ms) => {
  const totalSeconds = Math.floor(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}
</script>

<template>
  <div class="flex items-center justify-between bg-white rounded-lg shadow-sm p-4">
    <Badge label="Total Geral" :value="formatTime(totalTime)" />
    <BaseButton 
      @click="emit('clearAll')"
      variant="danger"
      class="px-4 py-2 text-sm"
    >
      Limpar Tudo
    </BaseButton>
  </div>
</template>
