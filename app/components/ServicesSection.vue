<script setup>
const services = [
  {
    title: 'Sites Institucionais',
    text: 'Sites modernos, rápidos e preparados para SEO.',
  },
  {
    title: 'Sistemas Personalizados',
    text: 'Soluções sob medida para empresas e negócios.',
  },
  {
    title: 'Ferramentas Online',
    text: 'Aplicações úteis e inteligentes para usuários.',
  },
  {
    title: 'Landing Pages',
    text: 'Páginas otimizadas para conversão.',
  },
]
</script>

<template>
  <section class="section-shell bg-zinc-950">
    <div class="site-container">
      <div class="max-w-2xl mb-10 sm:mb-16">
        <span class="eyebrow">
          Soluções
        </span>

        <h2 class="section-title-fluid font-black mt-4">
          Desenvolvimento pensado para crescimento.
        </h2>
      </div>

      <div class="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
        <div
          v-for="service in services"
          :key="service.title"
          class="card-surface p-5 sm:p-6 lg:p-8 hover:bg-white/10 transition"
        >
          <h3 class="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
            {{ service.title }}
          </h3>

          <p class="text-zinc-400 leading-relaxed">
            {{ service.text }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
