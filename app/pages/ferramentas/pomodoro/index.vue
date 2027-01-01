<script setup>
useSeoMeta({
  title: 'Pomodoro online gratis',
  description:
    'Pomodoro online gratis para organizar ciclos de foco e pausa com tempos configuraveis direto no navegador.',
  ogTitle: 'Pomodoro online gratis',
  ogDescription:
    'Temporizador Pomodoro simples para foco, estudos, trabalho e produtividade.',
})

const focusMinutes = ref(25)
const breakMinutes = ref(5)
const mode = ref('focus')
const isRunning = ref(false)
const remaining = ref(focusMinutes.value * 60)
const alarmStatus = ref('')
let intervalId
let endsAt = 0
let audioContext
let scheduledAlarm = []

const modeLabel = computed(() => mode.value === 'focus' ? 'Foco' : 'Pausa')
const nextModeLabel = computed(() => mode.value === 'focus' ? 'pausa' : 'foco')

const formattedTime = computed(() => {
  const minutes = Math.floor(remaining.value / 60)
  const seconds = remaining.value % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
})

const setMode = (nextMode) => {
  mode.value = nextMode
  alarmStatus.value = ''
  remaining.value = (nextMode === 'focus' ? focusMinutes.value : breakMinutes.value) * 60
  if (isRunning.value) {
    endsAt = Date.now() + (remaining.value * 1000)
    scheduleAlarm()
  }
}

const getCurrentDuration = () => (mode.value === 'focus' ? focusMinutes.value : breakMinutes.value) * 60

const ensureAudioContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)()
  }

  if (audioContext.state === 'suspended') {
    audioContext.resume()
  }

  return audioContext
}

const clearScheduledAlarm = () => {
  scheduledAlarm.forEach((oscillator) => {
    try {
      oscillator.stop()
    } catch {
      // The oscillator may already have played.
    }
  })
  scheduledAlarm = []
}

const scheduleAlarm = (cancelCurrent = true) => {
  const context = ensureAudioContext()
  const startsAt = context.currentTime + Math.max(0, (endsAt - Date.now()) / 1000)
  const gain = audioContext.createGain()
  gain.connect(audioContext.destination)
  gain.gain.setValueAtTime(0.0001, startsAt)
  gain.gain.exponentialRampToValueAtTime(0.2, startsAt + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.0001, startsAt + 1.1)

  if (cancelCurrent) {
    clearScheduledAlarm()
  }

  scheduledAlarm = [0, 0.28, 0.56].map((offset) => {
    const oscillator = audioContext.createOscillator()
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(880, startsAt + offset)
    oscillator.connect(gain)
    oscillator.start(startsAt + offset)
    oscillator.stop(startsAt + offset + 0.18)
    return oscillator
  })
}

const switchCycle = () => {
  const nextMode = mode.value === 'focus' ? 'break' : 'focus'
  mode.value = nextMode
  remaining.value = getCurrentDuration()
  endsAt = Date.now() + (remaining.value * 1000)
  scheduleAlarm(false)
  alarmStatus.value = `Tempo encerrado. Alternando para ${modeLabel.value.toLowerCase()}.`
}

const tick = () => {
  if (!isRunning.value) return

  const secondsLeft = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000))
  remaining.value = secondsLeft

  if (secondsLeft > 0) {
    return
  }

  switchCycle()
}

const start = () => {
  if (isRunning.value) return
  isRunning.value = true
  alarmStatus.value = ''
  endsAt = Date.now() + (remaining.value * 1000)
  scheduleAlarm()
  tick()
  intervalId = window.setInterval(tick, 1000)
}

const pause = () => {
  tick()
  isRunning.value = false
  window.clearInterval(intervalId)
  intervalId = undefined
  clearScheduledAlarm()
}

const reset = () => {
  pause()
  alarmStatus.value = ''
  setMode(mode.value)
}

watch([focusMinutes, breakMinutes], () => {
  if (!isRunning.value) {
    setMode(mode.value)
  }
})

onMounted(() => {
  document.addEventListener('visibilitychange', tick)
  window.addEventListener('focus', tick)
})

onBeforeUnmount(() => {
  window.clearInterval(intervalId)
  clearScheduledAlarm()
  document.removeEventListener('visibilitychange', tick)
  window.removeEventListener('focus', tick)
  audioContext?.close()
})
</script>

<template>
  <main class="page-shell">
    <section class="site-container max-w-4xl">
      <NuxtLink to="/ferramentas" class="text-zinc-500 hover:text-white transition">
        Voltar para ferramentas
      </NuxtLink>

      <h1 class="page-title-fluid font-black mt-6">
        Pomodoro
      </h1>

      <p class="text-zinc-400 mt-4 max-w-2xl">
        Um temporizador simples para alternar entre foco e pausa, mesmo quando voce troca de aba.
      </p>

      <div class="mt-8 sm:mt-12 card-surface responsive-panel text-center">
        <span class="inline-flex px-4 py-2 rounded-full bg-white/10 text-zinc-300">
          {{ modeLabel }}
        </span>

        <div class="tool-time font-black tabular-nums mt-8">
          {{ formattedTime }}
        </div>

        <p class="text-zinc-400 mt-4 min-h-6" role="status" aria-live="polite">
          <span v-if="alarmStatus">{{ alarmStatus }}</span>
          <span v-else-if="isRunning">Ao zerar, o alarme toca e o timer alterna para {{ nextModeLabel }}.</span>
        </p>

        <div class="flex flex-wrap justify-center gap-3 sm:gap-4 mt-8 sm:mt-10">
          <button v-if="!isRunning" class="responsive-action mobile-full-action bg-white text-black px-6 sm:px-7 py-3 sm:py-4 rounded-full font-semibold" @click="start">
            Iniciar
          </button>
          <button v-else class="responsive-action mobile-full-action bg-white text-black px-6 sm:px-7 py-3 sm:py-4 rounded-full font-semibold" @click="pause">
            Pausar
          </button>
          <button class="responsive-action mobile-full-action border border-white/20 px-6 sm:px-7 py-3 sm:py-4 rounded-full hover:bg-white/10 transition" @click="reset">
            Reiniciar
          </button>
        </div>

        <div class="grid sm:grid-cols-2 gap-4 mt-10 text-left">
          <label>
            <span class="text-sm text-zinc-400">Minutos de foco</span>
            <input v-model.number="focusMinutes" min="1" max="120" type="number" class="mt-2 w-full bg-black/30 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-white/40">
          </label>

          <label>
            <span class="text-sm text-zinc-400">Minutos de pausa</span>
            <input v-model.number="breakMinutes" min="1" max="60" type="number" class="mt-2 w-full bg-black/30 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-white/40">
          </label>
        </div>

        <div class="flex flex-wrap justify-center gap-3 mt-6">
          <button class="responsive-action mobile-full-action border border-white/20 px-5 py-3 rounded-full hover:bg-white/10 transition" @click="setMode('focus')">
            Ir para foco
          </button>
          <button class="responsive-action mobile-full-action border border-white/20 px-5 py-3 rounded-full hover:bg-white/10 transition" @click="setMode('break')">
            Ir para pausa
          </button>
        </div>
      </div>

      <section class="mt-12 sm:mt-16 grid md:grid-cols-2 gap-4 sm:gap-6">
        <article class="card-surface p-5 sm:p-6">
          <h2 class="text-2xl font-bold">Como funciona</h2>
          <p class="text-zinc-400 mt-3 leading-relaxed">
            O metodo Pomodoro alterna blocos de foco com pausas curtas. Ajuste os minutos conforme sua rotina e inicie o temporizador.
          </p>
        </article>

        <article class="card-surface p-5 sm:p-6">
          <h2 class="text-2xl font-bold">Quando usar</h2>
          <p class="text-zinc-400 mt-3 leading-relaxed">
            Use para estudar, programar, escrever, organizar tarefas ou manter concentracao em atividades longas.
          </p>
        </article>
      </section>
    </section>
  </main>
</template>
