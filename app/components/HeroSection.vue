<template>
  <section class="hero-section flex items-center relative overflow-hidden py-14 md:py-20">
    <div class="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-900 opacity-95"></div>

    <div class="site-container grid gap-10 items-center relative z-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(16rem,0.95fr)] lg:gap-12">
      <div>
        <span class="eyebrow text-zinc-400">
          Desenvolvimento • Tecnologia • Soluções Digitais
        </span>

        <h1 class="hero-title font-black mt-5 sm:mt-6">
          Soluções digitais modernas para negócios reais.
        </h1>

        <p class="text-zinc-400 text-base sm:text-lg mt-6 sm:mt-8 leading-relaxed max-w-xl">
          Desenvolvemos sites, sistemas personalizados, aplicações web e ferramentas online com foco em performance, experiência e crescimento.
        </p>

        <div class="flex flex-wrap gap-3 sm:gap-4 mt-8 sm:mt-10">
          <a
            href="https://wa.me/551639645919"
            target="_blank"
            class="responsive-action mobile-full-action bg-white text-black px-6 sm:px-7 py-3 sm:py-4 rounded-full font-semibold hover:scale-105 transition"
          >
            Solicitar orçamento
          </a>

          <NuxtLink
            to="/ferramentas"
            class="responsive-action mobile-full-action border border-white/20 px-6 sm:px-7 py-3 sm:py-4 rounded-full hover:bg-white/10 transition"
          >
            Explorar ferramentas
          </NuxtLink>
        </div>
      </div>

      <div class="relative flex justify-center lg:justify-end">
        <div class="hero-glow absolute bg-white/10 blur-3xl rounded-full"></div>

        <img
          src="/images/bruno.jpeg"
          alt="Bruno Oliveira"
          class="relative z-10 w-full max-w-[22rem] lg:max-w-[26.25rem] rounded-[1.5rem] border border-white/10 shadow-2xl"
        />
      </div>
    </div>
  </section>
</template>
