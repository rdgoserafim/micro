<script setup>
import RecordsSummary from '../molecules/RecordsSummary.vue'
import DayHeader from '../molecules/DayHeader.vue'
import RecordItem from '../molecules/RecordItem.vue'

const props = defineProps({
  recordsByDay: Object,
  totalTime: Number
})

const emit = defineEmits(['clearAll', 'deleteRecord'])

const getTotalByDay = (records) => {
  return records.reduce((sum, record) => sum + record.duration, 0)
}
</script>

<template>
  <div v-if="Object.keys(recordsByDay).length > 0" class="space-y-4">
    <!-- Summary -->
    <RecordsSummary 
      :totalTime="totalTime"
      @clearAll="emit('clearAll')"
    />

    <!-- Lista de dias -->
    <div v-for="(records, day) in recordsByDay" :key="day" class="bg-white rounded-lg shadow-sm p-4">
      <DayHeader 
        :day="day"
        :totalTime="getTotalByDay(records)"
      />
      
      <div class="space-y-2">
        <RecordItem
          v-for="record in records"
          :key="record.id"
          :record="record"
          @delete="emit('deleteRecord', $event)"
        />
      </div>
    </div>
  </div>

  <!-- Mensagem quando não há registros -->
  <div v-else class="bg-white rounded-lg shadow-sm p-8 text-center">
    <p class="text-gray-400">Nenhum período registrado ainda</p>
  </div>
</template>
