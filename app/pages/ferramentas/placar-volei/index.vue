<script setup>
useSeoMeta({
  title: 'Placar de volei online gratis',
  description:
    'Placar de volei online gratis para controlar pontos, sets, nomes dos times e troca de lados durante jogos e treinos.',
  ogTitle: 'Placar de volei online gratis',
  ogDescription:
    'Controle pontos e sets de uma partida de volei direto no navegador.',
})

const teamA = ref('Time A')
const teamB = ref('Time B')
const pointsA = ref(0)
const pointsB = ref(0)
const setsA = ref(0)
const setsB = ref(0)
const isLeftTeamA = ref(true)

const leftTeamName = computed({
  get: () => (isLeftTeamA.value ? teamA.value : teamB.value),
  set: (value) => {
    if (isLeftTeamA.value) {
      teamA.value = value
      return
    }
    teamB.value = value
  },
})

const rightTeamName = computed({
  get: () => (isLeftTeamA.value ? teamB.value : teamA.value),
  set: (value) => {
    if (isLeftTeamA.value) {
      teamB.value = value
      return
    }
    teamA.value = value
  },
})

const leftTeamId = computed(() => (isLeftTeamA.value ? 'a' : 'b'))
const rightTeamId = computed(() => (isLeftTeamA.value ? 'b' : 'a'))

const leftPoints = computed(() => (isLeftTeamA.value ? pointsA.value : pointsB.value))
const rightPoints = computed(() => (isLeftTeamA.value ? pointsB.value : pointsA.value))

const leftSets = computed(() => (isLeftTeamA.value ? setsA.value : setsB.value))
const rightSets = computed(() => (isLeftTeamA.value ? setsB.value : setsA.value))

const addPoint = (team) => {
  if (team === 'a') {
    pointsA.value += 1
    return
  }

  pointsB.value += 1
}

const removePoint = (team) => {
  if (team === 'a') {
    pointsA.value = Math.max(0, pointsA.value - 1)
    return
  }

  pointsB.value = Math.max(0, pointsB.value - 1)
}

const addSet = (team) => {
  if (team === 'a') {
    setsA.value += 1
    return
  }

  setsB.value += 1
}

const swapSides = () => {
  isLeftTeamA.value = !isLeftTeamA.value
}

const resetPoints = () => {
  pointsA.value = 0
  pointsB.value = 0
}

const resetGame = () => {
  pointsA.value = 0
  pointsB.value = 0
  setsA.value = 0
  setsB.value = 0
}
</script>

<template>
  <main class="volley-page page-shell">
    <section class="site-container">
      <NuxtLink to="/ferramentas" class="page-back text-zinc-500 hover:text-white transition">
        Voltar para ferramentas
      </NuxtLink>

      <h1 class="page-title page-title-fluid font-black mt-6">
        Placar de Volei
      </h1>

      <p class="page-description text-zinc-400 mt-4 max-w-2xl">
        Controle pontos e sets durante a partida. Ideal para treinos, jogos amadores e campeonatos pequenos.
      </p>

      <div class="scoreboard-grid grid lg:grid-cols-2 gap-4 md:gap-6 mt-8 md:mt-12">
        <article
          :class="[
            'score-card',
            leftTeamId === 'a' ? 'score-card-red' : 'score-card-blue',
            'rounded-[1.25rem] md:rounded-[1.5rem] border border-white/20 p-4 md:p-6 min-w-0',
          ]"
        >
          <input
            v-model="leftTeamName"
            class="team-input w-full bg-black/25 border border-white/20 rounded-2xl px-4 py-3 text-lg sm:text-xl md:text-2xl font-black text-white outline-none focus:border-white/70"
          />

          <div class="score-number font-black text-center tabular-nums leading-none my-5 md:my-10">
            {{ leftPoints }}
          </div>

          <div class="sets-label text-center text-white/85 mb-4 md:mb-6 text-lg md:text-xl">
            Sets: <strong class="text-white">{{ leftSets }}</strong>
          </div>

          <div class="control-grid grid sm:grid-cols-3 gap-2 md:gap-3">
            <button class="primary-control responsive-action bg-white text-black px-3 py-3 md:py-4 rounded-2xl md:rounded-full font-black text-sm md:text-base" @click="addPoint(leftTeamId)">
              + Ponto
            </button>
            <button class="secondary-control responsive-action border border-white/30 bg-black/20 px-3 py-3 md:py-4 rounded-2xl md:rounded-full font-semibold text-sm md:text-base" @click="removePoint(leftTeamId)">
              - Ponto
            </button>
            <button class="secondary-control responsive-action border border-white/30 bg-black/20 px-3 py-3 md:py-4 rounded-2xl md:rounded-full font-semibold text-sm md:text-base" @click="addSet(leftTeamId)">
              + Set
            </button>
          </div>
        </article>

        <article
          :class="[
            'score-card',
            rightTeamId === 'a' ? 'score-card-red' : 'score-card-blue',
            'rounded-[1.25rem] md:rounded-[1.5rem] border border-white/20 p-4 md:p-6 min-w-0',
          ]"
        >
          <input
            v-model="rightTeamName"
            class="team-input w-full bg-black/25 border border-white/20 rounded-2xl px-4 py-3 text-lg sm:text-xl md:text-2xl font-black text-white outline-none focus:border-white/70"
          />

          <div class="score-number font-black text-center tabular-nums leading-none my-5 md:my-10">
            {{ rightPoints }}
          </div>

          <div class="sets-label text-center text-white/85 mb-4 md:mb-6 text-lg md:text-xl">
            Sets: <strong class="text-white">{{ rightSets }}</strong>
          </div>

          <div class="control-grid grid sm:grid-cols-3 gap-2 md:gap-3">
            <button class="primary-control responsive-action bg-white text-black px-3 py-3 md:py-4 rounded-2xl md:rounded-full font-black text-sm md:text-base" @click="addPoint(rightTeamId)">
              + Ponto
            </button>
            <button class="secondary-control responsive-action border border-white/30 bg-black/20 px-3 py-3 md:py-4 rounded-2xl md:rounded-full font-semibold text-sm md:text-base" @click="removePoint(rightTeamId)">
              - Ponto
            </button>
            <button class="secondary-control responsive-action border border-white/30 bg-black/20 px-3 py-3 md:py-4 rounded-2xl md:rounded-full font-semibold text-sm md:text-base" @click="addSet(rightTeamId)">
              + Set
            </button>
          </div>
        </article>
      </div>

      <div class="match-controls flex flex-wrap gap-3 md:gap-4 mt-5 md:mt-8">
        <button class="responsive-action mobile-full-action border border-white/20 px-5 md:px-6 py-3 md:py-4 rounded-full hover:bg-white/10 transition font-semibold" @click="swapSides">
          Trocar lados
        </button>
        <button class="responsive-action mobile-full-action border border-white/20 px-5 md:px-6 py-3 md:py-4 rounded-full hover:bg-white/10 transition font-semibold" @click="resetPoints">
          Zerar pontos
        </button>
        <button class="responsive-action mobile-full-action border border-white/20 px-5 md:px-6 py-3 md:py-4 rounded-full hover:bg-white/10 transition font-semibold" @click="resetGame">
          Zerar jogo
        </button>
      </div>

      <section class="seo-content mt-12 sm:mt-16 grid md:grid-cols-2 gap-4 sm:gap-6">
        <article class="card-surface p-5 sm:p-6">
          <h2 class="text-2xl font-bold">Placar para jogos e treinos</h2>
          <p class="text-zinc-400 mt-3 leading-relaxed">
            Use o placar para acompanhar jogos de volei em quadras, escolas, campeonatos pequenos ou partidas entre amigos.
          </p>
        </article>

        <article class="card-surface p-5 sm:p-6">
          <h2 class="text-2xl font-bold">Controles principais</h2>
          <p class="text-zinc-400 mt-3 leading-relaxed">
            Edite os nomes dos times, some ou remova pontos, marque sets, troque os lados e zere a partida quando precisar.
          </p>
        </article>
      </section>
    </section>
  </main>
</template>

<style scoped>
.score-card {
  box-shadow: 0 24px 80px rgb(0 0 0 / 35%);
}

.score-card-red {
  background:
    radial-gradient(circle at top left, rgb(255 255 255 / 18%), transparent 38%),
    linear-gradient(135deg, #b91c1c, #7f1d1d 48%, #3f0909);
}

.score-card-blue {
  background:
    radial-gradient(circle at top left, rgb(255 255 255 / 18%), transparent 38%),
    linear-gradient(135deg, #1d4ed8, #1e3a8a 48%, #071a45);
}

.score-number {
  font-size: clamp(8rem, 30vw, 18rem);
  text-shadow: 0 10px 35px rgb(0 0 0 / 35%);
}

.team-input::selection {
  background: rgb(255 255 255 / 25%);
}

@media (orientation: landscape) and (max-height: 620px) {
  .volley-page {
    padding-top: 4.75rem;
    padding-bottom: 1rem;
  }

  .page-back,
  .page-description,
  .seo-content {
    display: none;
  }

  .page-title {
    margin-top: 0;
    font-size: clamp(1.5rem, 4vw, 2.5rem);
  }

  .scoreboard-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.75rem;
    margin-top: 0.75rem;
  }

  .score-card {
    border-radius: 1.25rem;
    padding: 0.75rem;
  }

  .team-input {
    border-radius: 0.875rem;
    padding: 0.55rem 0.75rem;
    font-size: clamp(1rem, 2.5vw, 1.35rem);
  }

  .score-number {
    font-size: clamp(6rem, 27vh, 10rem);
    margin-top: 0.35rem;
    margin-bottom: 0.35rem;
  }

  .sets-label {
    margin-bottom: 0.5rem;
    font-size: clamp(0.9rem, 2.2vw, 1.15rem);
  }

  .control-grid {
    gap: 0.45rem;
  }

  .primary-control,
  .secondary-control {
    min-height: 3rem;
    border-radius: 0.875rem;
    padding-top: 0.65rem;
    padding-bottom: 0.65rem;
    font-size: clamp(0.78rem, 2vw, 1rem);
  }

  .match-controls {
    justify-content: center;
    margin-top: 0.75rem;
  }

  .match-controls button {
    min-height: 2.75rem;
    padding: 0.65rem 1rem;
  }
}
</style>
