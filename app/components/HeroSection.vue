<template>
  <section class="hero-section flex items-center relative overflow-hidden py-14 md:py-20">
    <div class="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-900 opacity-95"></div>

    <div
      class="site-container grid gap-10 items-center relative z-10 lg:grid-cols-[minmax(0,0.86fr)_minmax(22rem,1.14fr)] lg:gap-14">
      <div>
        <span class="eyebrow text-zinc-400">
          Desenvolvimento • Tecnologia • Soluções Digitais
        </span>

        <h1 class="hero-title font-black mt-5 sm:mt-6">
          Soluções digitais modernas para negócios reais.
        </h1>

        <p class="text-zinc-400 text-base sm:text-lg mt-6 sm:mt-8 leading-relaxed max-w-xl">
          Desenvolvemos sites, sistemas personalizados, aplicações web e ferramentas online com foco em performance,
          experiência e crescimento.
        </p>

        <div class="flex flex-wrap gap-3 sm:gap-4 mt-8 sm:mt-10">
          <a href="https://wa.me/551639645919" target="_blank"
            class="responsive-action mobile-full-action bg-white text-black px-6 sm:px-7 py-3 sm:py-4 rounded-full font-semibold hover:scale-105 transition">
            Solicitar orçamento
          </a>

          <NuxtLink to="/ferramentas"
            class="responsive-action mobile-full-action border border-white/20 px-6 sm:px-7 py-3 sm:py-4 rounded-full hover:bg-white/10 transition">
            Explorar ferramentas
          </NuxtLink>
        </div>
      </div>

      <div class="relative lg:-mr-10 xl:-mr-16">
        <div
          class="hero-glow absolute left-1/2 top-1/2 bg-white/10 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2">
        </div>

        <div class="relative z-10 rounded-[1.75rem] border border-white/15 bg-white/[0.06] p-2 shadow-2xl sm:p-3">
          <div class="overflow-hidden rounded-[1.25rem] border border-white/10 bg-black">
            <img src="/images/card.png" alt="UNQ Digital" class="aspect-[16/9] w-full object-cover" />
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3 px-3 py-4 sm:px-4">
            <div>
              <p class="text-sm font-semibold text-white">UNQ Digital</p>
              <p class="mt-1 text-xs text-zinc-400">Sites, sistemas e ferramentas online</p>
            </div>

            <NuxtLink to="/sobre"
              class="responsive-action border border-white/15 px-4 py-2 text-sm font-semibold text-white rounded-full hover:bg-white/10 transition">
              Conhecer projeto
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
