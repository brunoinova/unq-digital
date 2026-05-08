<script setup>
useSeoMeta({
  title: 'Cara ou Coroa online gratis',
  description:
    'Jogue cara ou coroa online gratis para tomar decisoes rapidas, com sorteio simples e historico dos ultimos resultados.',
  ogTitle: 'Cara ou Coroa online gratis',
  ogDescription:
    'Sorteie cara ou coroa de forma simples, gratuita e sem cadastro.',
})

const result = ref('Clique para sortear')
const history = ref([])

const flipCoin = () => {
  result.value = Math.random() < 0.5 ? 'Cara' : 'Coroa'
  history.value = [result.value, ...history.value].slice(0, 8)
}

const clearHistory = () => {
  result.value = 'Clique para sortear'
  history.value = []
}
</script>

<template>
  <main class="page-shell">
    <section class="site-container max-w-4xl">
      <NuxtLink to="/ferramentas" class="text-zinc-500 hover:text-white transition">
        Voltar para ferramentas
      </NuxtLink>

      <h1 class="page-title-fluid font-black mt-6">
        Cara ou Coroa
      </h1>

      <p class="text-zinc-400 mt-4 max-w-2xl">
        Uma decisao simples, gratuita e sem enrolacao.
      </p>

      <div class="mt-8 sm:mt-12 card-surface responsive-panel text-center">
        <div class="mx-auto size-36 sm:size-44 rounded-full border border-white/20 bg-gradient-to-br from-white to-zinc-500 text-black flex items-center justify-center text-2xl sm:text-3xl font-black shadow-2xl text-center px-4">
          {{ result }}
        </div>

        <div class="flex flex-wrap justify-center gap-3 sm:gap-4 mt-8 sm:mt-10">
          <button class="responsive-action mobile-full-action bg-white text-black px-6 sm:px-7 py-3 sm:py-4 rounded-full font-semibold hover:scale-105 transition" @click="flipCoin">
            Sortear
          </button>

          <button class="responsive-action mobile-full-action border border-white/20 px-6 sm:px-7 py-3 sm:py-4 rounded-full hover:bg-white/10 transition" @click="clearHistory">
            Limpar
          </button>
        </div>
      </div>

      <div v-if="history.length" class="mt-8">
        <h2 class="text-xl font-bold">
          Ultimos resultados
        </h2>

        <div class="flex flex-wrap gap-3 mt-4">
          <span
            v-for="(item, index) in history"
            :key="`${item}-${index}`"
            class="px-4 py-2 rounded-full bg-white/10 text-zinc-300"
          >
            {{ item }}
          </span>
        </div>
      </div>

      <section class="mt-12 sm:mt-16 grid md:grid-cols-2 gap-4 sm:gap-6">
        <article class="card-surface p-5 sm:p-6">
          <h2 class="text-2xl font-bold">Como usar</h2>
          <p class="text-zinc-400 mt-3 leading-relaxed">
            Clique em sortear para gerar um resultado aleatorio entre cara e coroa. Use quando precisar escolher entre duas opcoes de forma imparcial.
          </p>
        </article>

        <article class="card-surface p-5 sm:p-6">
          <h2 class="text-2xl font-bold">Quando ajuda</h2>
          <p class="text-zinc-400 mt-3 leading-relaxed">
            A ferramenta e util para decisoes rapidas, brincadeiras, sorteios simples e combinados do dia a dia.
          </p>
        </article>
      </section>
    </section>
  </main>
</template>
