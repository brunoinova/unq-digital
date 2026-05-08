<script setup>
useSeoMeta({
  title: 'Sobre',
  description:
    'Conheça a UNQ Digital, um projeto focado em criar sites, sistemas e ferramentas digitais simples, úteis e acessíveis.',
  ogTitle: 'Sobre a UNQ Digital',
  ogDescription:
    'Sites, sistemas e ferramentas digitais com foco em performance, clareza e resultado para negócios reais.',
})
</script>

<template>
  <section class="page-shell">
    <div class="site-container">
      <div class="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,24rem)] lg:gap-14 lg:items-center">
        <div>
          <span class="eyebrow">
            Sobre
          </span>

          <h1 class="page-title-fluid font-black mt-4">
            Sobre a UNQ Digital
          </h1>

          <p class="text-zinc-400 text-base sm:text-lg mt-6 max-w-3xl leading-relaxed">
            Criamos sites, sistemas e ferramentas digitais com foco em performance,
            clareza e resultado para negócios reais.
          </p>

          <p class="text-zinc-400 text-base sm:text-lg mt-4 max-w-3xl leading-relaxed">
            A UNQ Digital é conduzida unindo desenvolvimento,
            produto e comunicação para transformar ideias em experiências simples
            de usar e fáceis de manter.
          </p>
        </div>

        <div class="relative justify-self-center lg:justify-self-end">
          <div class="absolute inset-6 rounded-full bg-white/10 blur-3xl"></div>

          <img
            src="/images/bruno.jpeg"
            alt="Bruno Oliveira"
            class="relative z-10 w-full max-w-[20rem] rounded-2xl border border-white/10 shadow-2xl"
          />
        </div>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-12 sm:mt-16">
        <article class="card-surface p-5 sm:p-6">
          <h2 class="text-xl font-bold">Performance</h2>
          <p class="text-zinc-400 mt-3 leading-relaxed">
            Projetos leves, objetivos e preparados para carregar bem em diferentes dispositivos.
          </p>
        </article>

        <article class="card-surface p-5 sm:p-6">
          <h2 class="text-xl font-bold">Utilidade</h2>
          <p class="text-zinc-400 mt-3 leading-relaxed">
            Ferramentas gratuitas e páginas pensadas para resolver tarefas práticas do dia a dia.
          </p>
        </article>

        <article class="card-surface p-5 sm:p-6">
          <h2 class="text-xl font-bold">Clareza</h2>
          <p class="text-zinc-400 mt-3 leading-relaxed">
            Interfaces diretas, conteúdo claro e foco no que realmente ajuda o usuário.
          </p>
        </article>
      </div>
    </div>
  </section>
</template>
