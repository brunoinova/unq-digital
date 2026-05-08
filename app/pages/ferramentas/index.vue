<script setup>
useSeoMeta({
  title: 'Ferramentas online gratis',
  description:
    'Ferramentas online gratuitas da UNQ Digital: placar de volei, cara ou coroa, cronometro, sorteador e pomodoro.',
  ogTitle: 'Ferramentas online gratis',
  ogDescription:
    'Use ferramentas simples e gratuitas para jogos, sorteios, foco, tempo e produtividade.',
})

const tools = [
  {
    title: 'Placar de Volei',
    text: 'Placar gratuito para jogos de volei, com sets e troca de lados.',
    href: '/ferramentas/placar-volei',
  },
  {
    title: 'Cara ou Coroa',
    text: 'Sorteio rapido para decisoes simples.',
    href: '/ferramentas/cara-ou-coroa',
  },
  {
    title: 'Cronometro Online',
    text: 'Cronometro pratico com registro de voltas.',
    href: '/ferramentas/cronometro',
  },
  {
    title: 'Sorteador',
    text: 'Sorteie nomes ou numeros em poucos cliques.',
    href: '/ferramentas/sorteador',
  },
  {
    title: 'Pomodoro',
    text: 'Temporizador para ciclos de foco e pausa.',
    href: '/ferramentas/pomodoro',
  },
]
</script>

<template>
  <section class="page-shell">
    <div class="site-container">
      <span class="eyebrow">
        Ferramentas
      </span>

      <h1 class="page-title-fluid font-black mt-4">
        Ferramentas Online
      </h1>

      <p class="text-zinc-400 text-base sm:text-lg mt-6 max-w-2xl leading-relaxed">
        Aplicacoes gratuitas desenvolvidas para facilitar o dia a dia.
      </p>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-10 sm:mt-14">
        <NuxtLink
          v-for="tool in tools"
          :key="tool.href"
          :to="tool.href"
          class="card-surface p-5 sm:p-6 lg:p-8 hover:bg-white/10 transition"
        >
          <h2 class="text-xl sm:text-2xl font-bold">
            {{ tool.title }}
          </h2>

          <p class="text-zinc-400 mt-4 leading-relaxed">
            {{ tool.text }}
          </p>
        </NuxtLink>
      </div>

      <section class="mt-14 sm:mt-20 max-w-3xl">
        <h2 class="text-2xl sm:text-3xl font-black">
          Ferramentas simples, gratuitas e diretas
        </h2>

        <p class="text-zinc-400 mt-4 leading-relaxed">
          Esta area reune ferramentas online criadas para resolver tarefas comuns sem cadastro, sem instalacao e sem complexidade. A ideia e oferecer recursos leves para quem precisa marcar pontos, sortear nomes, controlar tempo ou organizar ciclos de foco.
        </p>
      </section>
    </div>
  </section>
</template>
