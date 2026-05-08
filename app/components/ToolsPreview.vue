<script setup>
const tools = [
  {
    title: 'Placar de Volei',
    text: 'Controle pontos, sets e lados da partida.',
    href: '/ferramentas/placar-volei',
  },
  {
    title: 'Cara ou Coroa',
    text: 'Decida rapido com um sorteio simples.',
    href: '/ferramentas/cara-ou-coroa',
  },
  {
    title: 'Cronometro Online',
    text: 'Marque tempo com voltas e controles diretos.',
    href: '/ferramentas/cronometro',
  },
  {
    title: 'Sorteador',
    text: 'Sorteie nomes ou numeros sem cadastro.',
    href: '/ferramentas/sorteador',
  },
  {
    title: 'Pomodoro',
    text: 'Organize foco e pausas de forma simples.',
    href: '/ferramentas/pomodoro',
  },
]
</script>

<template>
  <section class="py-32">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex items-center justify-between mb-12">
        <div>
          <span class="text-zinc-500 uppercase tracking-[0.3em] text-sm">
            Ferramentas
          </span>

          <h2 class="text-5xl font-black mt-4">
            Aplicacoes uteis para o dia a dia.
          </h2>
        </div>

        <NuxtLink
          to="/ferramentas"
          class="hidden md:flex border border-white/20 px-6 py-3 rounded-full hover:bg-white/10 transition"
        >
          Ver todas
        </NuxtLink>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <NuxtLink
          v-for="tool in tools"
          :key="tool.href"
          :to="tool.href"
          class="p-8 rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 to-black hover:scale-[1.02] transition"
        >
          <h3 class="text-2xl font-bold">
            {{ tool.title }}
          </h3>

          <p class="text-zinc-400 mt-4 leading-relaxed">
            {{ tool.text }}
          </p>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
