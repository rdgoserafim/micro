<script setup>
import TimerCard from './components/organisms/TimerCard.vue'
import TimeRecordsList from './components/organisms/TimeRecordsList.vue'
import { useTimeTracker } from './composables/useTimeTracker'

const {
  isRunning,
  elapsedTime,
  recordsByDay,
  totalTime,
  toggleTimer,
  saveRecord,
  resetTimer,
  clearAllRecords,
  deleteRecord
} = useTimeTracker()
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-8 px-4">
    <div class="max-w-2xl mx-auto">
      <!-- Cabeçalho -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-light text-gray-800 mb-2">Cronômetro</h1>
        <p class="text-gray-500 text-sm">Controle seus períodos de tempo</p>
      </div>

      <!-- Componente do Cronômetro -->
      <TimerCard 
        :isRunning="isRunning"
        :elapsedTime="elapsedTime"
        @toggle="toggleTimer"
        @save="saveRecord"
        @reset="resetTimer"
        class="mb-6"
      />

      <!-- Componente de Registros -->
      <TimeRecordsList 
        :recordsByDay="recordsByDay"
        :totalTime="totalTime"
        @clearAll="clearAllRecords"
        @deleteRecord="deleteRecord"
      />
    </div>
  </div>
</template>
