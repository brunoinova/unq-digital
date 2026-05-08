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
  <section class="py-32 bg-zinc-950">
    <div class="max-w-7xl mx-auto px-6">
      <div class="max-w-2xl mb-16">
        <span class="text-zinc-500 uppercase tracking-[0.3em] text-sm">
          Soluções
        </span>

        <h2 class="text-5xl font-black mt-4">
          Desenvolvimento pensado para crescimento.
        </h2>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="service in services"
          :key="service.title"
          class="p-8 rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
        >
          <h3 class="text-2xl font-bold mb-4">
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