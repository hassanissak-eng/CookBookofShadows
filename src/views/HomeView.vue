<template>
  <div class="relative min-h-[70vh] flex flex-col justify-center items-center text-center px-4 py-12 overflow-hidden select-none">
    
    <div class="absolute top-1/4 left-1/4 w-72 h-72 bg-potion/20 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
    <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-ember/10 rounded-full blur-[120px] pointer-events-none animate-pulse duration-700"></div>

    <div class="relative mb-8 group cursor-pointer">
      <div class="absolute inset-0 bg-potion/40 rounded-full blur-xl scale-75 group-hover:scale-110 transition-transform duration-750 animate-ping"></div>
      
      <div class="relative w-28 h-28 bg-void border-4 border-gilded rounded-full flex items-center justify-center shadow-mystic-glow group-hover:border-potion transition-colors duration-500">
        <span class="text-5xl drop-shadow-[0_0_8px_rgba(189,166,98,0.8)] group-hover:rotate-180 transition-transform duration-700">🔮</span>
      </div>
      <div class="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-gilded text-void font-serif text-[10px] font-extrabold px-2 py-0.5 rounded tracking-widest border border-black uppercase">
        Vol. I
      </div>
    </div>

    <div class="max-w-2xl space-y-4 relative z-10">
      <h1 class="font-serif text-5xl md:text-6xl font-black text-gilded tracking-tight uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
        CookBook <span class="text-gray-100 font-sans tracking-normal lowercase font-light italic">of</span> Shadows
      </h1>
      
      <div class="flex items-center justify-center gap-4 my-2">
        <div class="h-[1px] w-20 bg-gradient-to-r from-transparent to-gilded/60"></div>
        <span class="text-gilded/60 text-xs">🜁 🜃 🜄 🜂</span>
        <div class="h-[1px] w-20 bg-gradient-to-l from-transparent to-gilded/60"></div>
      </div>

      <p class="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-xl mx-auto italic">
        "Within these dark parchment fibers lie the properties of thousand-year-old dishes. Bind ingredients to your cosmic calendar, or suffer eternal hunger."
      </p>
    </div>

    <div class="mt-12 grid grid-cols-2 gap-4 max-w-md w-full bg-void/80 p-5 rounded-2xl border border-gilded/20 shadow-gilded-glow backdrop-blur">
      <div class="text-center p-3 border-r border-gilded/10">
        <span class="block text-3xl font-extrabold text-essence drop-shadow-[0_0_6px_rgba(34,181,115,0.4)]">
          {{ plannedDaysCount }}
        </span>
        <span class="text-xs uppercase text-gray-500 font-semibold tracking-wider block mt-1">Active Rituals Bound</span>
      </div>
      <div class="text-center p-3">
        <span class="block text-3xl font-extrabold" :class="emptyDaysCount === 0 ? 'text-ember' : 'text-gilded'">
          {{ emptyDaysCount }}
        </span>
        <span class="text-xs uppercase text-gray-500 font-semibold tracking-wider block mt-1">Empty Astral Days</span>
      </div>
    </div>

    <div class="mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 z-10 w-full max-w-2xl px-6 sm:px-0">
      
      <router-link 
        to="/search" 
        class="relative group px-6 py-4 bg-gradient-to-b from-mystic to-ebony border-2 border-gilded text-gilded hover:text-white font-bold tracking-wide uppercase rounded-xl shadow-md transition-all duration-300 hover:shadow-mystic-glow overflow-hidden text-center flex-1 min-w-[200px]"
      >
        <span class="absolute inset-0 bg-potion/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
        <span class="relative">✨ Summon New Arcana</span>
      </router-link>

      <button 
        @click="summonUnstableArcana"
        class="px-6 py-4 bg-void/40 border border-ember/40 hover:border-ember text-gray-400 hover:text-ember font-bold tracking-wide uppercase rounded-xl transition-all duration-300 shadow-sm flex items-center justify-center gap-2 flex-1 min-w-[200px]"
      >
        <span>☄️</span> Unstable Catalyst
      </button>

      <router-link 
        to="/planner" 
        class="px-6 py-4 bg-void/50 border border-gray-700 hover:border-gilded text-gray-400 hover:text-gilded font-bold tracking-wide uppercase rounded-xl transition duration-300 text-center flex-1 min-w-[200px]"
      >
        Consult the Calendar
      </router-link>
    </div>

  </div>
</template>

<script>
import { usePlannerStore } from '../stores/Planner'

export default {
  name: 'HomeView',
  computed: {
    plannerStore() {
      return usePlannerStore()
    },
    plannedDaysCount() {
      return this.plannerStore.plannedDays || 0
    },
    emptyDaysCount() {
      return this.plannerStore.emptyDays ? this.plannerStore.emptyDays.length : 7
    }
  },
  // 2. Created the proper Vue methods block to handle callbacks correctly
  methods: {
    async summonUnstableArcana() {
      try {
        const res = await fetch('https://www.themealdb.com/api/json/v1/1/random.php')
        const data = await res.json()
        if (data.meals) {
          // Point directly to the info sub-route of your dynamic route
          this.$router.push(`/recipe/${data.meals[0].idMeal}/info`)
        }
      } catch (err) {
        console.error("The cosmic currents are unstable.", err)
      }
    }
  }
}
</script>