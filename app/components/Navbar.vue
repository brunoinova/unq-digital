<template>
  <header class="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur border-b border-white/10">
    <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      <NuxtLink to="/" class="text-2xl font-bold tracking-wide">
        UNQ DIGITAL
      </NuxtLink>

      <nav class="hidden md:flex gap-8 text-sm text-zinc-300">
        <NuxtLink to="/">Início</NuxtLink>
        <NuxtLink to="/sobre">Sobre</NuxtLink>
        <NuxtLink to="/ferramentas">Ferramentas</NuxtLink>
        <NuxtLink to="/contato">Contato</NuxtLink>
      </nav>

      <a
        href="https://wa.me/551639645919"
        target="_blank"
        class="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:scale-105 transition"
      >
        Solicitar orçamento
      </a>
    </div>
  </header>
</template>