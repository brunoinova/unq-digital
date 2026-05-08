<script setup>
const isMenuOpen = ref(false)
const route = useRoute()

watch(
  () => route.fullPath,
  () => {
    isMenuOpen.value = false
  },
)
</script>

<template>
  <header class="site-navbar">
    <div class="site-container">
      <div class="navbar-inner">
        <NuxtLink to="/" class="navbar-brand">
          UNQ DIGITAL
        </NuxtLink>

        <button
          type="button"
          class="navbar-toggler"
          :aria-expanded="isMenuOpen ? 'true' : 'false'"
          aria-controls="site-navigation"
          aria-label="Abrir menu"
          @click="isMenuOpen = !isMenuOpen"
        >
          <span class="navbar-toggler-icon" aria-hidden="true"></span>
        </button>

        <div
          id="site-navigation"
          class="navbar-collapse"
          :class="{ 'is-open': isMenuOpen }"
        >
          <nav class="navbar-nav" aria-label="Navegação principal">
            <NuxtLink to="/" class="navbar-link">
              Início
            </NuxtLink>
            <NuxtLink to="/sobre" class="navbar-link">
              Sobre
            </NuxtLink>
            <NuxtLink to="/ferramentas" class="navbar-link">
              Ferramentas
            </NuxtLink>
            <NuxtLink to="/contato" class="navbar-link">
              Contato
            </NuxtLink>
          </nav>

          <a
            href="https://wa.me/551639645919"
            target="_blank"
            class="navbar-cta mt-3"
          >
            Solicitar orçamento
          </a>
        </div>
      </div>
    </div>
  </header>
</template>
