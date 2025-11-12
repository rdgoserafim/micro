import { ref, computed, onMounted, watch } from 'vue'

export function useTimeTracker() {
  // Estado do cronômetro
  const isRunning = ref(false)
  const elapsedTime = ref(0)
  const startTime = ref(null)
  let intervalId = null

  // Períodos de tempo registrados
  const timeRecords = ref([])

  // Carregar dados do localStorage
  onMounted(() => {
    const saved = localStorage.getItem('timeRecords')
    if (saved) {
      timeRecords.value = JSON.parse(saved)
    }
  })

  // Salvar no localStorage sempre que houver mudança
  watch(timeRecords, (newRecords) => {
    localStorage.setItem('timeRecords', JSON.stringify(newRecords))
  }, { deep: true })

  // Iniciar/pausar cronômetro
  const toggleTimer = () => {
    if (isRunning.value) {
      // Pausar
      clearInterval(intervalId)
      isRunning.value = false
    } else {
      // Iniciar
      startTime.value = Date.now() - elapsedTime.value
      isRunning.value = true
      intervalId = setInterval(() => {
        elapsedTime.value = Date.now() - startTime.value
      }, 10)
    }
  }

  // Registrar período
  const saveRecord = () => {
    if (elapsedTime.value > 0) {
      timeRecords.value.push({
        id: Date.now(),
        duration: elapsedTime.value,
        timestamp: new Date().toISOString()
      })
      resetTimer()
    }
  }

  // Resetar cronômetro
  const resetTimer = () => {
    clearInterval(intervalId)
    isRunning.value = false
    elapsedTime.value = 0
    startTime.value = null
  }

  // Limpar todos os registros
  const clearAllRecords = () => {
    if (confirm('Tem certeza que deseja limpar todas as marcações?')) {
      timeRecords.value = []
    }
  }

  // Deletar registro específico
  const deleteRecord = (id) => {
    timeRecords.value = timeRecords.value.filter(record => record.id !== id)
  }

  // Formatar tempo em HH:MM:SS
  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000)
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60
    
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }

  // Agrupar registros por dia
  const recordsByDay = computed(() => {
    const grouped = {}
    
    timeRecords.value.forEach(record => {
      const date = new Date(record.timestamp).toLocaleDateString('pt-BR')
      if (!grouped[date]) {
        grouped[date] = []
      }
      grouped[date].push(record)
    })
    
    return grouped
  })

  // Calcular total por dia
  const getTotalByDay = (records) => {
    return records.reduce((sum, record) => sum + record.duration, 0)
  }

  // Total geral
  const totalTime = computed(() => {
    return timeRecords.value.reduce((sum, record) => sum + record.duration, 0)
  })

  // Formatar data e hora
  const formatDateTime = (isoString) => {
    const date = new Date(isoString)
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  }

  return {
    // Estado
    isRunning,
    elapsedTime,
    timeRecords,
    recordsByDay,
    totalTime,
    
    // Métodos
    toggleTimer,
    saveRecord,
    resetTimer,
    clearAllRecords,
    deleteRecord,
    formatTime,
    getTotalByDay,
    formatDateTime
  }
}
