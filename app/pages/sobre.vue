<script setup>
useSeoMeta({
  title: 'Sobre',
  description:
    'Conheca a UNQ Digital, um projeto focado em criar sites, sistemas e ferramentas digitais simples, uteis e acessiveis.',
  ogTitle: 'Sobre a UNQ Digital',
  ogDescription:
    'Sites, sistemas e ferramentas digitais com foco em performance, clareza e resultado para negocios reais.',
})
</script>

<template>
  <section class="min-h-screen pt-40 pb-20">
    <div class="max-w-7xl mx-auto px-6">
      <span class="text-zinc-500 uppercase tracking-[0.3em] text-sm">
        Sobre
      </span>

      <h1 class="text-5xl md:text-6xl font-black mt-4">
        Sobre a UNQ Digital
      </h1>

      <p class="text-zinc-400 text-lg mt-6 max-w-3xl leading-relaxed">
        Criamos sites, sistemas e ferramentas digitais com foco em performance,
        clareza e resultado para negocios reais.
      </p>

      <div class="grid md:grid-cols-3 gap-6 mt-14">
        <article class="p-6 rounded-3xl border border-white/10 bg-white/5">
          <h2 class="text-xl font-bold">Performance</h2>
          <p class="text-zinc-400 mt-3 leading-relaxed">
            Projetos leves, objetivos e preparados para carregar bem em diferentes dispositivos.
          </p>
        </article>

        <article class="p-6 rounded-3xl border border-white/10 bg-white/5">
          <h2 class="text-xl font-bold">Utilidade</h2>
          <p class="text-zinc-400 mt-3 leading-relaxed">
            Ferramentas gratuitas e paginas pensadas para resolver tarefas praticas do dia a dia.
          </p>
        </article>

        <article class="p-6 rounded-3xl border border-white/10 bg-white/5">
          <h2 class="text-xl font-bold">Clareza</h2>
          <p class="text-zinc-400 mt-3 leading-relaxed">
            Interfaces diretas, conteudo claro e foco no que realmente ajuda o usuario.
          </p>
        </article>
      </div>
    </div>
  </section>
</template>
