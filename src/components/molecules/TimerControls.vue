<script setup>
import BaseButton from '../atoms/BaseButton.vue'

const props = defineProps({
  isRunning: Boolean,
  elapsedTime: Number
})

const emit = defineEmits(['toggle', 'save', 'reset'])
</script>

<template>
  <div class="flex gap-3 justify-center">
    <BaseButton
      @click="emit('toggle')"
      :variant="isRunning ? 'danger' : 'primary'"
    >
      {{ isRunning ? 'Pausar' : 'Iniciar' }}
    </BaseButton>
    
    <BaseButton
      @click="emit('save')"
      variant="success"
      :disabled="elapsedTime === 0"
    >
      Registrar
    </BaseButton>
    
    <BaseButton
      @click="emit('reset')"
      variant="secondary"
      :disabled="elapsedTime === 0 && !isRunning"
    >
      Resetar
    </BaseButton>
  </div>
</template>
