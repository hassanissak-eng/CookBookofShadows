<template>
  <div class="space-y-6 animate-fade-in">
    <!-- Loading Screen -->
    <div v-if="loading" class="text-center py-12">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-potion/80 mx-auto"></div>
      <p class="text-potion text-sm mt-4 animate-pulse">Summoning scroll details...</p>
    </div>

    <!-- Main Content Grid -->
    <div v-else-if="recipe" class="space-y-6">
      <div class="flex flex-col md:flex-row gap-6 items-start border-b border-gilded/10 pb-6">
        <!-- Recipe Image Display -->
        <div class="w-full md:w-64 h-64 rounded-2xl overflow-hidden border border-gilded/20 bg-void shrink-0">
          <img :src="recipe.strMealThumb" :alt="recipe.strMeal" class="w-full h-full object-cover" />
        </div>
        
        <div class="space-y-4 flex-1">
          <div class="flex items-center gap-3">
            <span class="text-2xl">🔮</span>
            <h3 class="text-2xl font-extrabold text-gilded tracking-tight">
              {{ recipe.strMeal }}
            </h3>
          </div>
          
          <div class="flex flex-wrap gap-3">
            <div class="bg-void/80 border border-gilded/20 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide text-gray-300">
              <span class="text-potion">✨ Category:</span> {{ recipe.strCategory || 'Unknown' }}
            </div>
            <div class="bg-void/80 border border-gilded/20 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide text-gray-300">
              <span class="text-potion">🌍 Origin:</span> {{ recipe.strArea || 'Forgotten' }}
            </div>
          </div>
        </div>
      </div>

      <!-- Instructions Section -->
      <div class="bg-void/40 border border-gilded/15 p-6 rounded-2xl relative overflow-hidden">
        <h4 class="text-xs font-bold uppercase tracking-widest text-ember mb-3">Secret Ledger / Instructions</h4>
        <p class="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
          {{ recipe.strInstructions || 'No instructions specified for this formula.' }}
        </p>
      </div>
    </div>

    <!-- Error/Fallback Screen -->
    <div v-else class="text-center py-12 border border-dashed border-gilded/10 rounded-2xl">
      <p class="text-gray-400 italic text-sm">Select a ritual meal via your Search panel to discover its core properties.</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RecipeInfo',
  data() {
    return {
      recipe: null,
      loading: false
    }
  },
  methods: {
    async fetchRecipeDetails() {
      const id = this.$route.params.id
      if (!id) return

      this.loading = true
      try {
        // Fetch detailed record by ID directly from the API endpoint
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
        const data = await response.json()
        if (data.meals && data.meals.length > 0) {
          this.recipe = data.meals[0]
        } else {
          this.recipe = null
        }
      } catch (error) {
        console.error("Failed to read recipe detail records:", error)
        this.recipe = null
      } finally {
        this.loading = false
      }
    }
  },
  mounted() {
    this.fetchRecipeDetails()
  },
  watch: {
    // Re-fetch the data instantly if the route ID changes without reloading the layout
    '$route.params.id': {
      handler() {
        this.fetchRecipeDetails()
      }
    }
  }
}
</script>