<script setup>
import IconButton from '../atoms/IconButton.vue'
import TimeDisplay from '../atoms/TimeDisplay.vue'

const props = defineProps({
  record: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['delete'])

const formatDateTime = (isoString) => {
  const date = new Date(isoString)
  return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
}
</script>

<template>
  <div class="flex items-center justify-between py-2 px-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors">
    <div class="flex items-center gap-3">
      <span class="text-sm text-gray-500">{{ formatDateTime(record.timestamp) }}</span>
      <TimeDisplay :time="record.duration" size="small" class="text-lg" />
    </div>
    <IconButton @click="emit('delete', record.id)">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
      </svg>
    </IconButton>
  </div>
</template>
