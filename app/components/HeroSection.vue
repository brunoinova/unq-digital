<template>
  <section class="min-h-screen flex items-center relative overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-900 opacity-95"></div>

    <div class="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
      <div>
        <span class="text-zinc-400 uppercase tracking-[0.3em] text-sm">
          Desenvolvimento • Tecnologia • Soluções Digitais
        </span>

        <h1 class="text-5xl md:text-7xl font-black leading-tight mt-6">
          Soluções digitais modernas para negócios reais.
        </h1>

        <p class="text-zinc-400 text-lg mt-8 leading-relaxed max-w-xl">
          Desenvolvemos sites, sistemas personalizados, aplicações web e ferramentas online com foco em performance, experiência e crescimento.
        </p>

        <div class="flex flex-wrap gap-4 mt-10">
          <a
            href="https://wa.me/551639645919"
            target="_blank"
            class="bg-white text-black px-7 py-4 rounded-full font-semibold hover:scale-105 transition"
          >
            Solicitar orçamento
          </a>

          <NuxtLink
            to="/ferramentas"
            class="border border-white/20 px-7 py-4 rounded-full hover:bg-white/10 transition"
          >
            Explorar ferramentas
          </NuxtLink>
        </div>
      </div>

      <div class="relative flex justify-center">
        <div class="absolute w-96 h-96 bg-white/10 blur-3xl rounded-full"></div>

        <img
          src="/images/bruno.jpeg"
          alt="Bruno Oliveira"
          class="relative z-10 w-[420px] rounded-3xl border border-white/10 shadow-2xl"
        />
      </div>
    </div>
  </section>
</template>