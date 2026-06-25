<template>
  <div class="space-y-6 animate-fade-in">
    <div class="flex items-center gap-3 border-b border-gilded/10 pb-3">
      <span class="text-2xl">🔮</span>
      <h3 class="text-xl font-extrabold text-gilded tracking-tight">Alchemical Blueprint</h3>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="space-y-4">
        <p class="text-gray-300 leading-relaxed text-sm">
          This scroll details the origin, classifications, and intrinsic traits of <span class="text-gilded font-semibold">{{ recipe.strMeal }}</span>. Study these aspects before channeling your focus over the workspace.
        </p>
        
        <div class="flex flex-wrap gap-3 pt-2">
          <div class="bg-void/80 border border-gilded/20 rounded-xl px-4 py-2.5 text-xs font-semibold tracking-wide flex items-center gap-2">
            <span class="text-potion">✨ Category:</span>
            <span class="text-gray-300 uppercase">{{ recipe.strCategory || 'Unknown' }}</span>
          </div>
          
          <div class="bg-void/80 border border-gilded/20 rounded-xl px-4 py-2.5 text-xs font-semibold tracking-wide flex items-center gap-2">
            <span class="text-potion">🌍 Origin:</span>
            <span class="text-gray-300 uppercase">{{ recipe.strArea || 'Forgotten Realm' }}</span>
          </div>
        </div>

        <div v-if="recipe.strTags" class="space-y-1.5 pt-2">
          <span class="text-xs font-bold uppercase tracking-widest text-gray-500 block">Identified Runes</span>
          <div class="flex flex-wrap gap-1.5">
            <span 
              v-for="tag in splitTags" 
              :key="tag" 
              class="bg-ebony border border-potion/30 text-potion text-[10px] uppercase font-bold px-2.5 py-1 rounded-md"
            >
              #{{ tag }}
            </span>
          </div>
        </div>
      </div>

      <div class="bg-void/40 border border-gilded/15 p-5 rounded-3xl flex flex-col justify-between space-y-4 relative overflow-hidden">
        <div class="absolute -right-4 -bottom-4 text-gilded/5 text-7xl font-serif pointer-events-none select-none">🗲</div>
        
        <div>
          <h4 class="text-xs font-bold uppercase tracking-widest text-ember mb-1">Visual Projection</h4>
          <p class="text-xs text-gray-400 leading-relaxed">
            An active visual scrying stream is available for this formula. Launching it will reveal the preparation ritual step-by-step.
          </p>
        </div>

        <div class="pt-2">
          <a 
            v-if="recipe.strYoutube" 
            :href="recipe.strYoutube" 
            target="_blank" 
            class="inline-flex items-center gap-2 bg-potion/20 hover:bg-potion text-gilded hover:text-white border border-potion text-xs font-bold px-4 py-2.5 rounded-xl transition duration-300 w-full md:w-auto justify-center"
          >
            <span>📺</span> Summon Visual Guide
          </a>
          <span v-else class="text-xs text-gray-600 italic block">
            No dynamic vision link exists for this recipe.
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RecipeInfo',
  props: {
    // Flows downwards straight from the RecipeLayout view
    recipe: {
      type: Object,
      required: true
    }
  },
  computed: {
    // Splitting the comma-separated tag string into individual elements safely
    splitTags() {
      if (!this.recipe || !this.recipe.strTags) return []
      return this.recipe.strTags.split(',').map(tag => tag.trim())
    }
  }
}
</script>