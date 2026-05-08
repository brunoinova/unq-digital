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
  <main class="min-h-screen pt-40 pb-20">
    <section class="max-w-4xl mx-auto px-6">
      <NuxtLink to="/ferramentas" class="text-zinc-500 hover:text-white transition">
        Voltar para ferramentas
      </NuxtLink>

      <h1 class="text-5xl md:text-6xl font-black mt-6">
        Cara ou Coroa
      </h1>

      <p class="text-zinc-400 mt-4 max-w-2xl">
        Uma decisao simples, gratuita e sem enrolacao.
      </p>

      <div class="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12 text-center">
        <div class="mx-auto w-44 h-44 rounded-full border border-white/20 bg-gradient-to-br from-white to-zinc-500 text-black flex items-center justify-center text-3xl font-black shadow-2xl">
          {{ result }}
        </div>

        <div class="flex flex-wrap justify-center gap-4 mt-10">
          <button class="bg-white text-black px-7 py-4 rounded-full font-semibold hover:scale-105 transition" @click="flipCoin">
            Sortear
          </button>

          <button class="border border-white/20 px-7 py-4 rounded-full hover:bg-white/10 transition" @click="clearHistory">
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

      <section class="mt-16 grid md:grid-cols-2 gap-6">
        <article class="p-6 rounded-3xl border border-white/10 bg-white/5">
          <h2 class="text-2xl font-bold">Como usar</h2>
          <p class="text-zinc-400 mt-3 leading-relaxed">
            Clique em sortear para gerar um resultado aleatorio entre cara e coroa. Use quando precisar escolher entre duas opcoes de forma imparcial.
          </p>
        </article>

        <article class="p-6 rounded-3xl border border-white/10 bg-white/5">
          <h2 class="text-2xl font-bold">Quando ajuda</h2>
          <p class="text-zinc-400 mt-3 leading-relaxed">
            A ferramenta e util para decisoes rapidas, brincadeiras, sorteios simples e combinados do dia a dia.
          </p>
        </article>
      </section>
    </section>
  </main>
</template>
