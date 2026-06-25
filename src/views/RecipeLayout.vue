<template>
  <div class="max-w-6xl mx-auto p-6 space-y-8">
    <div class="relative bg-mystic/20 p-6 rounded-3xl border border-gilded/20 backdrop-blur-md overflow-hidden">
      <div class="absolute -right-10 -top-10 w-32 h-32 bg-potion/20 rounded-full blur-3xl"></div>
      <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span class="text-xs font-bold uppercase tracking-widest text-potion/80 block mb-1">📜 Arcane Formula</span>
          <h2 class="text-3xl font-black text-gilded tracking-tight drop-shadow-md">
            Inspecting Artifact #{{ $route.params.id }}
          </h2>
        </div>
        
        <router-link 
          to="/search" 
          class="inline-flex items-center gap-2 self-start md:self-auto bg-ebony/60 hover:bg-ebony text-gray-400 hover:text-gilded px-4 py-2 rounded-xl border border-gilded/10 transition-all text-sm font-medium"
        >
          <span>✨</span> Return to Cauldron
        </router-link>
      </div>
    </div>
    
    <div class="flex flex-wrap gap-2 md:gap-4 border-b border-gilded/10 pb-px">
      <router-link 
        :to="`/recipe/${$route.params.id}/info`" 
        class="pb-3 px-5 text-gray-400 hover:text-gilded font-bold text-sm tracking-wide transition-all duration-200 border-b-2 border-transparent" 
        active-class="!border-potion text-gilded drop-shadow-[0_0_8px_rgba(var(--color-potion),0.5)]"
      >
        🔮 Essence Info
      </router-link>
      
      <router-link 
        :to="`/recipe/${$route.params.id}/ingredients`" 
        class="pb-3 px-5 text-gray-400 hover:text-gilded font-bold text-sm tracking-wide transition-all duration-200 border-b-2 border-transparent" 
        active-class="!border-potion text-gilded drop-shadow-[0_0_8px_rgba(var(--color-potion),0.5)]"
      >
        🌿 Reagents & Ingredients
      </router-link>
      
      <router-link 
        :to="`/recipe/${$route.params.id}/instructions`" 
        class="pb-3 px-5 text-gray-400 hover:text-gilded font-bold text-sm tracking-wide transition-all duration-200 border-b-2 border-transparent" 
        active-class="!border-potion text-gilded drop-shadow-[0_0_8px_rgba(var(--color-potion),0.5)]"
      >
        📜 Ritual Instructions
      </router-link>
    </div>
    
    <div class="bg-ebony border border-gilded/10 shadow-gilded-glow p-6 md:p-8 rounded-3xl min-h-[400px]">
      <router-view />
    </div>
  </div>
</template>

<script>
export default {
  name: 'RecipeLayout'
}
</script>