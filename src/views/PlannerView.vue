<template>
  <div class="space-y-6 animate-fade-in text-gray-200 p-6 max-w-6xl mx-auto">
    <div class="flex items-center justify-between border-b border-gilded/10 pb-4">
      <div class="flex items-center gap-3">
        <span class="text-3xl">🗓️</span>
        <div>
          <h3 class="text-2xl font-extrabold text-gilded tracking-tight">Weekly Ritual Planner</h3>
          <p class="text-xs text-gray-400">Map out your alchemical culinary schedule across the cycles.</p>
        </div>
      </div>
      <button 
        @click="plannerStore.clearPlanner()"
        class="bg-red-950/40 hover:bg-red-900/60 text-red-300 border border-red-800/30 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
      >
        💥 Reset All Days
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div 
        v-for="(meal, day) in plannerStore.planner" 
        :key="day"
        class="bg-void/40 border border-gilded/15 p-5 rounded-2xl flex flex-col justify-between space-y-4 hover:border-potion/40 transition-all duration-300 backdrop-blur-sm"
      >
        <div>
          <h4 class="text-sm font-bold uppercase tracking-widest text-gilded mb-2 flex items-center justify-between">
            <span>✨ {{ day }}</span>
            <span v-if="meal" class="text-[10px] bg-potion/20 text-potion px-2 py-0.5 rounded-full border border-potion/30 font-sans tracking-normal">Assigned</span>
            <span v-else class="text-[10px] bg-white/5 text-gray-500 px-2 py-0.5 rounded-full font-sans tracking-normal">Empty</span>
          </h4>

          <div v-if="meal" class="space-y-2 bg-ebony/50 p-3 rounded-xl border border-white/5">
            <p class="text-gray-200 text-base font-semibold">
              {{ meal.name }}
            </p>
            <p class="text-xs text-potion italic">Category: {{ meal.category }}</p>
          </div>
          <p v-else class="text-xs text-gray-500 italic p-3 border border-dashed border-white/5 rounded-xl">
            No ritual scheduled...
          </p>
        </div>

        <div class="flex gap-2 pt-2">
          <router-link 
            v-if="meal"
            :to="`/recipe/${meal.id}`" 
            class="flex-1 text-center bg-potion/80 hover:bg-potion text-white text-xs font-bold py-2 rounded-xl transition-all"
          >
            🔮 Inspect Blueprint
          </router-link>
          
          <button 
            v-if="!meal"
            @click="testAssign(day)"
            class="flex-1 bg-ebony/60 hover:bg-ebony text-gray-400 hover:text-gilded text-xs font-semibold py-2 rounded-xl border border-gilded/10 transition-all"
          >
            🧪 Quick Assign Test
          </button>

          <button 
            v-if="meal"
            @click="plannerStore.removeMeal(day)"
            class="px-2.5 text-gray-500 hover:text-red-400 bg-black/20 rounded-xl hover:bg-red-950/20 transition-all text-xs"
            title="Remove Meal"
          >
            ❌
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { usePlannerStore } from '@/stores/Planner'

export default {
  name: 'PlannerView',
  
  computed: {
    plannerStore() {
      return usePlannerStore()
    }
  },

  methods: {
    // FIX: Passing a structured object so the detail view actually has info to display
    testAssign(day) {
      const mockId = Math.floor(Math.random() * 10000) + 100
      this.plannerStore.assignMeal(day, {
        id: mockId,
        name: `Mystical Elixir of ${day.charAt(0).toUpperCase() + day.slice(1)}`,
        category: "Arcane Brew",
        origin: "Cauldron Lab"
      })
    }
  }
}
</script>