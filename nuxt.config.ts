export default defineNuxtConfig({
  devtools: { enabled: false },

  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/sitemap'],

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://unq.digital',
    name: 'UNQ Digital',
  },

  sitemap: {
    discoverImages: false,
  },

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
      script: [
        {
          innerHTML: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-T8HRNL8S');`,
        },
      ],
      noscript: [
        {
          tagPosition: 'bodyOpen',
          innerHTML:
            '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-T8HRNL8S" height="0" width="0" style="display:none;visibility:hidden"></iframe>',
        },
      ],
    },
  },

  css: ['~~/assets/css/main.css'],
})
