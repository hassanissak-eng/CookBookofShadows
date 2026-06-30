<template>
  <div class="space-y-6 animate-fade-in">
    <div class="flex items-center gap-3 border-b border-gilded/10 pb-3">
      <span class="text-2xl">🌿</span>
      <h3 class="text-xl font-extrabold text-gilded tracking-tight">Required Reagents</h3>
    </div>

    <div v-if="loading" class="text-gray-400 animate-pulse text-sm">
      <span>🔮</span> Scouring the archive for alchemical reagents...
    </div>

    <div v-else-if="parsedIngredients.length" class="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-3xl">
      <div 
        v-for="(item, index) in parsedIngredients" 
        :key="index"
        class="flex items-center justify-between p-3 rounded-xl bg-void/30 border border-gilded/5 hover:border-potion/20 transition-all duration-200 group"
      >
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg bg-ebony/80 border border-gilded/10 p-1 flex items-center justify-center relative overflow-hidden group-hover:border-potion/50 transition">
            <span class="absolute text-sm select-none z-0">🔮</span>
            
            <img 
              :src="`https://www.themealdb.com/images/ingredients/${item.name}-small.png`" 
              :alt="item.name"
              @error="(e) => e.target.style.display = 'none'" 
              class="w-full h-full object-contain relative z-10"
            />
          </div>
          <span class="text-gray-200 font-medium text-sm capitalize">{{ item.name }}</span>
        </div>
        
        <span class="bg-mystic/40 text-gilded border border-gilded/20 text-xs font-semibold px-3 py-1 rounded-lg">
          {{ item.measure }}
        </span>
      </div>
    </div>

    <div v-else>
      <p class="text-gray-500 italic text-sm">No alchemical components found on this parchment scroll.</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RecipeIngredients',
  data() {
    return {
      recipe: null,   // Fetching and saving the recipe locally here
      loading: false
    }
  },
  computed: {
    parsedIngredients() {
      if (!this.recipe) return []
      
      const ingredientsList = []
      
      for (let i = 1; i <= 20; i++) {
        const name = this.recipe[`strIngredient${i}`]
        const measure = this.recipe[`strMeasure${i}`]
        
        if (name && name.trim() !== '') {
          ingredientsList.push({
            name: name.trim(),
            measure: measure && measure.trim() !== '' ? measure.trim() : 'As required'
          })
        }
      }
      
      return ingredientsList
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
    // Ensures components re-render cleanly when swapping tabs or recipe pages
    '$route.params.id': {
      handler() {
        this.fetchRecipeDetails()
      }
    }
  }
}
</script>