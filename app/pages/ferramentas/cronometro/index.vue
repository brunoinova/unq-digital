<script setup>
useSeoMeta({
  title: 'Cronometro online gratis',
  description:
    'Cronometro online gratis com iniciar, pausar, zerar e registrar voltas para treinos, estudos, jogos e tarefas.',
  ogTitle: 'Cronometro online gratis',
  ogDescription:
    'Meça o tempo no navegador com um cronometro simples, leve e gratuito.',
})

const elapsed = ref(0)
const isRunning = ref(false)
const laps = ref([])
let intervalId

const formattedTime = computed(() => {
  const milliseconds = Math.floor((elapsed.value % 1000) / 10)
  const totalSeconds = Math.floor(elapsed.value / 1000)
  const seconds = totalSeconds % 60
  const minutes = Math.floor(totalSeconds / 60) % 60
  const hours = Math.floor(totalSeconds / 3600)

  return [hours, minutes, seconds]
    .map((value) => String(value).padStart(2, '0'))
    .join(':') + `.${String(milliseconds).padStart(2, '0')}`
})

const start = () => {
  if (isRunning.value) return

  isRunning.value = true
  const startedAt = Date.now() - elapsed.value

  intervalId = window.setInterval(() => {
    elapsed.value = Date.now() - startedAt
  }, 10)
}

const pause = () => {
  isRunning.value = false
  window.clearInterval(intervalId)
}

const reset = () => {
  pause()
  elapsed.value = 0
  laps.value = []
}

const addLap = () => {
  if (!elapsed.value) return
  laps.value = [formattedTime.value, ...laps.value].slice(0, 10)
}

onBeforeUnmount(() => {
  window.clearInterval(intervalId)
})
</script>

<template>
  <main class="min-h-screen pt-40 pb-20">
    <section class="max-w-4xl mx-auto px-6">
      <NuxtLink to="/ferramentas" class="text-zinc-500 hover:text-white transition">
        Voltar para ferramentas
      </NuxtLink>

      <h1 class="text-5xl md:text-6xl font-black mt-6">
        Cronometro Online
      </h1>

      <div class="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12 text-center">
        <div class="text-5xl md:text-7xl font-black tabular-nums">
          {{ formattedTime }}
        </div>

        <div class="flex flex-wrap justify-center gap-4 mt-10">
          <button v-if="!isRunning" class="bg-white text-black px-7 py-4 rounded-full font-semibold" @click="start">
            Iniciar
          </button>
          <button v-else class="bg-white text-black px-7 py-4 rounded-full font-semibold" @click="pause">
            Pausar
          </button>
          <button class="border border-white/20 px-7 py-4 rounded-full hover:bg-white/10 transition" @click="addLap">
            Volta
          </button>
          <button class="border border-white/20 px-7 py-4 rounded-full hover:bg-white/10 transition" @click="reset">
            Zerar
          </button>
        </div>
      </div>

      <div v-if="laps.length" class="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
        <h2 class="text-xl font-bold mb-4">
          Voltas
        </h2>

        <ol class="space-y-3">
          <li v-for="(lap, index) in laps" :key="`${lap}-${index}`" class="flex justify-between text-zinc-300">
            <span>Volta {{ laps.length - index }}</span>
            <span class="font-mono">{{ lap }}</span>
          </li>
        </ol>
      </div>

      <section class="mt-16 grid md:grid-cols-2 gap-6">
        <article class="p-6 rounded-3xl border border-white/10 bg-white/5">
          <h2 class="text-2xl font-bold">Para que serve</h2>
          <p class="text-zinc-400 mt-3 leading-relaxed">
            Use o cronometro para medir treinos, estudos, tarefas, reunioes, jogos e qualquer atividade que precise de controle de tempo.
          </p>
        </article>

        <article class="p-6 rounded-3xl border border-white/10 bg-white/5">
          <h2 class="text-2xl font-bold">Registro de voltas</h2>
          <p class="text-zinc-400 mt-3 leading-relaxed">
            O botao de volta salva tempos intermediarios para comparar etapas sem interromper a contagem principal.
          </p>
        </article>
      </section>
    </section>
  </main>
</template>
