
<script setup>
useSeoMeta({
  title: 'Sorteador online gratis',
  description:
    'Sorteador online gratis para sortear nomes ou numeros de forma rapida, simples e sem cadastro.',
  ogTitle: 'Sorteador online gratis',
  ogDescription:
    'Sorteie nomes ou numeros diretamente no navegador, sem instalar nada.',
})

const mode = ref('names')
const namesText = ref('Escreva um nome por linha')

const minNumber = ref(1)
const maxNumber = ref(100)

const result = ref('')
const history = ref([])

const preventRepeatNumbers = ref(false)
const usedNumbers = ref([])

const draw = () => {
  if (mode.value === 'names') {
    const names = namesText.value
      .split('\n')
      .map((name) => name.trim())
      .filter(Boolean)

    if (!names.length) {
      result.value = 'Adicione pelo menos um nome'
      return
    }

    result.value = names[Math.floor(Math.random() * names.length)]
  } else {
    const min = Math.ceil(Number(minNumber.value))
    const max = Math.floor(Number(maxNumber.value))

    if (min > max) {
      result.value = 'Intervalo invalido'
      return
    }

    const totalNumbers = max - min + 1

    if (
      preventRepeatNumbers.value &&
      usedNumbers.value.length >= totalNumbers
    ) {
      result.value = 'Todos os numeros ja foram sorteados'
      return
    }

    let randomNumber

    do {
      randomNumber =
        Math.floor(Math.random() * (max - min + 1)) + min
    } while (
      preventRepeatNumbers.value &&
      usedNumbers.value.includes(randomNumber)
    )

    if (preventRepeatNumbers.value) {
      usedNumbers.value.push(randomNumber)
    }

    result.value = String(randomNumber)
  }

  history.value = [result.value, ...history.value].slice(0, 8)
}

const clear = () => {
  result.value = ''
  history.value = []
  usedNumbers.value = []
}
</script>

<template>
  <main class="page-shell">
    <section class="site-container max-w-5xl">
      <NuxtLink
        to="/ferramentas"
        class="text-zinc-500 hover:text-white transition"
      >
        Voltar para ferramentas
      </NuxtLink>

      <h1 class="page-title-fluid font-black mt-6">
        Sorteador
      </h1>

      <p class="text-zinc-400 mt-4 max-w-2xl">
        Sorteie nomes ou numeros de forma simples, gratuita e sem cadastro.
      </p>

      <div
        class="grid lg:grid-cols-[minmax(0,1fr)_minmax(18rem,22.5rem)] gap-4 sm:gap-6 mt-8 sm:mt-12"
      >
        <div class="card-surface p-5 sm:p-6 min-w-0">
          <div class="flex flex-wrap gap-3 mb-6">
            <button
              class="responsive-action px-5 py-3 rounded-full border transition"
              :class="
                mode === 'names'
                  ? 'bg-white text-black border-white'
                  : 'border-white/20 hover:bg-white/10'
              "
              @click="mode = 'names'"
            >
              Nomes
            </button>

            <button
              class="responsive-action px-5 py-3 rounded-full border transition"
              :class="
                mode === 'numbers'
                  ? 'bg-white text-black border-white'
                  : 'border-white/20 hover:bg-white/10'
              "
              @click="mode = 'numbers'"
            >
              Numeros
            </button>
          </div>

          <textarea
            v-if="mode === 'names'"
            v-model="namesText"
            rows="9"
            class="w-full bg-black/30 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-white/40"
            placeholder="Um nome por linha"
          />

          <div v-else>
            <div class="grid sm:grid-cols-2 gap-4">
              <label class="block">
                <span class="text-sm text-zinc-400">
                  Minimo
                </span>

                <input
                  v-model.number="minNumber"
                  type="number"
                  class="mt-2 w-full bg-black/30 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-white/40"
                >
              </label>

              <label class="block">
                <span class="text-sm text-zinc-400">
                  Maximo
                </span>

                <input
                  v-model.number="maxNumber"
                  type="number"
                  class="mt-2 w-full bg-black/30 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-white/40"
                >
              </label>
            </div>

            <label
              class="flex items-center gap-3 mt-5 cursor-pointer select-none"
            >
              <input
                v-model="preventRepeatNumbers"
                type="checkbox"
                class="w-5 h-5 rounded border-white/20 bg-black/30"
              >

              <span class="text-sm text-zinc-300">
                Nao repetir numeros ja sorteados
              </span>
            </label>

            <p
              v-if="preventRepeatNumbers && usedNumbers.length"
              class="text-xs text-zinc-500 mt-3"
            >
              Numeros usados:
              {{ usedNumbers.join(', ') }}
            </p>
          </div>

          <div class="flex flex-wrap gap-3 sm:gap-4 mt-6">
            <button
              class="responsive-action mobile-full-action bg-white text-black px-6 sm:px-7 py-3 sm:py-4 rounded-full font-semibold"
              @click="draw"
            >
              Sortear
            </button>

            <button
              class="responsive-action mobile-full-action border border-white/20 px-6 sm:px-7 py-3 sm:py-4 rounded-full hover:bg-white/10 transition"
              @click="clear"
            >
              Limpar
            </button>
          </div>
        </div>

        <aside class="card-surface p-5 sm:p-6 min-w-0">
          <span class="eyebrow text-xs">
            Resultado
          </span>

          <div
            class="mt-6 min-h-32 flex items-center justify-center text-3xl sm:text-4xl font-black text-center break-all"
          >
            {{ result || '---' }}
          </div>

          <div v-if="history.length" class="mt-8">
            <h2 class="font-bold">
              Historico
            </h2>

            <div class="flex flex-wrap gap-2 mt-4">
              <span
                v-for="(item, index) in history"
                :key="`${item}-${index}`"
                class="px-3 py-2 rounded-full bg-white/10 text-sm text-zinc-300"
              >
                {{ item }}
              </span>
            </div>
          </div>
        </aside>
      </div>

      <section class="mt-12 sm:mt-16 grid md:grid-cols-2 gap-4 sm:gap-6">
        <article class="card-surface p-5 sm:p-6">
          <h2 class="text-2xl font-bold">
            Sorteio de nomes
          </h2>

          <p class="text-zinc-400 mt-3 leading-relaxed">
            Cole uma lista com um nome por linha e clique em sortear para
            escolher uma pessoa aleatoriamente.
          </p>
        </article>

        <article class="card-surface p-5 sm:p-6">
          <h2 class="text-2xl font-bold">
            Sorteio de numeros
          </h2>

          <p class="text-zinc-400 mt-3 leading-relaxed">
            Defina um numero minimo e maximo para gerar um resultado dentro do
            intervalo escolhido.
          </p>
        </article>
      </section>
    </section>
  </main>
</template>
