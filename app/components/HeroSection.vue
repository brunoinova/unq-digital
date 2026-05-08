<template>
  <section class="hero-section relative overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-900 opacity-95"></div>

    <div class="site-container relative z-10 grid gap-10">
      <div class="hero-banner-full relative">
        <div class="hero-glow absolute left-1/2 top-1/2 bg-white/10 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2"></div>

        <div class="banner-card relative z-10 w-full rounded-[1.75rem] bg-transparent p-0 shadow-2xl sm:p-0">
          <div class="overflow-hidden rounded-[1.25rem]">
            <picture>
              <source media="(max-width: 767px)" srcset="/images/card2.png" />
              <img src="/images/card.png" alt="UNQ Digital banner" class="w-full h-auto" />
            </picture>
          </div>

        
        </div>
      </div>

      <div class="max-w-3xl mx-auto text-center">
        <span class="eyebrow text-zinc-400">Desenvolvimento • Tecnologia • Soluções Digitais</span>

        <h1 class="hero-title font-black mt-5 sm:mt-6">
          Soluções digitais modernas para negócios reais.
        </h1>

        <p class="text-zinc-400 text-base sm:text-lg mt-6 sm:mt-8 leading-relaxed">
          Desenvolvemos sites, sistemas personalizados, aplicações web e ferramentas online com foco em performance,
          experiência e crescimento.
        </p>

        <div class="flex flex-wrap gap-3 sm:gap-4 mt-8 sm:mt-10 justify-center">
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
    </div>
  </section>
</template>

<style scoped>
.hero-banner-full {
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  width: 100vw;
}

.banner-card {
  max-width: none;
}
</style>
