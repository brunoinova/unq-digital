<script setup>
const tools = [
  {
    title: 'Placar de Vôlei',
    text: 'Controle pontos, sets e lados da partida.',
    href: '/ferramentas/placar-volei',
  },
  {
    title: 'Cara ou Coroa',
    text: 'Decida rápido com um sorteio simples.',
    href: '/ferramentas/cara-ou-coroa',
  },
  {
    title: 'Cronômetro Online',
    text: 'Marque tempo com voltas e controles diretos.',
    href: '/ferramentas/cronometro',
  },
  {
    title: 'Sorteador',
    text: 'Sorteie nomes ou números sem cadastro.',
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
  <section class="section-shell">
    <div class="site-container">
      <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-10 sm:mb-12">
        <div class="max-w-3xl">
          <span class="eyebrow">
            Ferramentas
          </span>

          <h2 class="section-title-fluid font-black mt-4">
            Aplicações úteis para o dia a dia.
          </h2>
        </div>

        <NuxtLink
          to="/ferramentas"
          class="responsive-action hidden md:flex border border-white/20 px-6 py-3 rounded-full hover:bg-white/10 transition shrink-0"
        >
          Ver todas
        </NuxtLink>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <NuxtLink
          v-for="tool in tools"
          :key="tool.href"
          :to="tool.href"
          class="card-surface p-5 sm:p-6 lg:p-8 bg-gradient-to-br from-zinc-900 to-black hover:scale-[1.02] transition"
        >
          <h3 class="text-xl sm:text-2xl font-bold">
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
