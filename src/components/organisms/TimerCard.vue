<script setup>
import TimeDisplay from '../atoms/TimeDisplay.vue'
import TimerControls from '../molecules/TimerControls.vue'

const props = defineProps({
  isRunning: Boolean,
  elapsedTime: Number
})

const emit = defineEmits(['toggle', 'save', 'reset'])
</script>

<template>
  <div class="bg-white rounded-lg shadow-sm p-8">
    <div class="text-center mb-6">
      <TimeDisplay :time="elapsedTime" size="large" class="mb-6" />
      
      <TimerControls 
        :isRunning="isRunning"
        :elapsedTime="elapsedTime"
        @toggle="emit('toggle')"
        @save="emit('save')"
        @reset="emit('reset')"
      />
    </div>
  </div>
</template>
