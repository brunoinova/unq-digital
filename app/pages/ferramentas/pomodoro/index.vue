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
let intervalId

const modeLabel = computed(() => mode.value === 'focus' ? 'Foco' : 'Pausa')

const formattedTime = computed(() => {
  const minutes = Math.floor(remaining.value / 60)
  const seconds = remaining.value % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
})

const setMode = (nextMode) => {
  mode.value = nextMode
  remaining.value = (nextMode === 'focus' ? focusMinutes.value : breakMinutes.value) * 60
}

const tick = () => {
  if (remaining.value > 0) {
    remaining.value -= 1
    return
  }

  setMode(mode.value === 'focus' ? 'break' : 'focus')
}

const start = () => {
  if (isRunning.value) return
  isRunning.value = true
  intervalId = window.setInterval(tick, 1000)
}

const pause = () => {
  isRunning.value = false
  window.clearInterval(intervalId)
}

const reset = () => {
  pause()
  setMode(mode.value)
}

watch([focusMinutes, breakMinutes], () => {
  if (!isRunning.value) {
    setMode(mode.value)
  }
})

onBeforeUnmount(() => {
  window.clearInterval(intervalId)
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
        Um temporizador simples para alternar entre foco e pausa.
      </p>

      <div class="mt-8 sm:mt-12 card-surface responsive-panel text-center">
        <span class="inline-flex px-4 py-2 rounded-full bg-white/10 text-zinc-300">
          {{ modeLabel }}
        </span>

        <div class="tool-time font-black tabular-nums mt-8">
          {{ formattedTime }}
        </div>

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
