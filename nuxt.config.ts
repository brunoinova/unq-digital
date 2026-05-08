export default defineNuxtConfig({
  devtools: { enabled: false },

  modules: ['@nuxtjs/tailwindcss'],

  vite: {
    build: {
      target: ['es2019', 'chrome64', 'edge79', 'firefox67', 'safari12'],
    },
    esbuild: {
      target: 'es2019',
    },
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'pt-BR',
      },
      title: 'UNQ Digital',
      titleTemplate: '%s | UNQ Digital',
      meta: [
        {
          name: 'description',
          content:
            'Desenvolvimento de sites, sistemas e ferramentas online gratuitas para facilitar o dia a dia.',
        },
        { name: 'theme-color', content: '#0b0b0d' },
        { property: 'og:site_name', content: 'UNQ Digital' },
        { property: 'og:type', content: 'website' },
        {
          property: 'og:title',
          content: 'UNQ Digital - Sites, sistemas e ferramentas online',
        },
        {
          property: 'og:description',
          content:
            'Desenvolvimento de sites, sistemas e ferramentas online gratuitas para facilitar o dia a dia.',
        },
        { property: 'og:image', content: '/images/card.png' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
    },
  },

  css: ['~~/assets/css/main.css'],
})
