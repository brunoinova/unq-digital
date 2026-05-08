<template>
  <section class="relative overflow-hidden bg-black">
    <div class="relative w-full">
      <picture>
        <source
          media="(min-width: 768px)"
          srcset="/images/card.png"
        />
        <img
          src="/images/card2.png"
          alt="UNQ Digital"
          class="h-auto w-full"
        />
      </picture>

      <div class="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent"></div>
    </div>

    <div class="site-container py-12 sm:py-14 md:py-16">
      <div class="max-w-3xl">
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
    </div>
  </section>
</template>
