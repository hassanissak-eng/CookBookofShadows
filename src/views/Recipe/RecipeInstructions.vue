<template>
  <div class="space-y-6 animate-fade-in">
    <div class="flex items-center gap-3 border-b border-gilded/10 pb-3">
      <span class="text-2xl">📜</span>
      <h3 class="text-xl font-extrabold text-gilded tracking-tight">Ritual Incantations</h3>
    </div>

    <div v-if="loading" class="text-gray-400 animate-pulse text-sm">
      <span>🔮</span> Unrolling the ancient text blocks...
    </div>

    <div v-else-if="formattedInstructions.length" class="space-y-4 max-w-3xl">
      <div 
        v-for="(step, index) in formattedInstructions" 
        :key="index" 
        class="flex gap-4 p-4 rounded-2xl bg-void/30 border border-gilded/5 hover:border-potion/30 transition-all duration-200"
      >
        <div class="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-xl bg-potion/20 text-potion font-black text-sm">
          {{ index + 1 }}
        </div>
        
        <p class="text-gray-300 leading-relaxed text-sm pt-0.5">
          {{ step }}
        </p>
      </div>
    </div>

    <div v-else>
      <p class="text-gray-500 italic text-sm">No specific incantations were captured on this parchment scroll.</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RecipeInstructions',
  data() {
    return {
      recipe: null,   // Fetching and saving the recipe data locally here
      loading: false
    }
  },
  computed: {
    formattedInstructions() {
      if (!this.recipe || !this.recipe.strInstructions) return []
      
      // Clean up and split the massive text block into readable stages
      return this.recipe.strInstructions
        .split(/\r?\n|\.\s+/)        // Splits by linebreaks OR periods followed by spaces
        .map(step => step.trim())    // Clean off trailing white spaces
        .filter(step => step.length > 3) // Discard empty lines or stray markers
        .map(step => {
          // If the string doesn't end with punctuation, append a clean period
          return /[.,\/#!$%\^&\*;:{}=\-_`~()]$/.test(step) ? step : step + '.'
        })
    }
  },
  methods: {
    async fetchRecipeDetails() {
      const id = this.$route.params.id
      if (!id) return

      this.loading = true
      try {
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
    '$route.params.id': {
      handler() {
        this.fetchRecipeDetails()
      }
    }
  }
}
</script>