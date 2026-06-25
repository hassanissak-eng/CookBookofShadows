<template>
  <div class="min-h-screen bg-void text-gray-200 font-sans antialiased flex flex-col justify-between">
    
    <nav class="bg-ebony border-b-2 border-gilded/40 shadow-mystic-glow sticky top-0 z-50 backdrop-blur-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        
        <router-link to="/" class="flex items-center gap-2 group">
          <span class="text-xl sm:text-2xl text-gilded font-black tracking-tight transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(var(--color-potion),0.6)]">
            🔮 CookBook of Shadows
          </span>
          <span class="text-[10px] uppercase tracking-wider text-potion bg-potion/10 border border-potion/30 px-2 py-0.5 rounded hidden sm:inline-block animate-pulse">
            Eat at your own risk
          </span>
        </router-link>
        
        <div class="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm tracking-wide font-medium">
          <router-link 
            to="/" 
            class="text-gray-400 hover:text-potion transition-colors duration-200 py-1" 
            active-class="text-gilded !font-bold border-b border-gilded/60"
            exact
          >
            House of Goblets
          </router-link>
          
          <router-link 
            to="/search" 
            class="text-gray-400 hover:text-potion transition-colors duration-200 py-1" 
            active-class="text-gilded !font-bold border-b border-gilded/60"
          >
            Are you Curious?
          </router-link>
          
          <router-link 
            to="/planner" 
            class="text-gray-400 hover:text-potion transition-colors duration-200 py-1" 
            active-class="text-gilded !font-bold border-b border-gilded/60"
          >
            Mystic Moon Planner
          </router-link>
        </div>
      </div>
    </nav>

    <main class="flex-grow max-w-7xl w-full mx-auto p-4 sm:p-6 md:p-10">
      <router-view />
    </main>
    
    <footer class="text-center py-8 text-gray-600 border-t border-gilded/10 w-full bg-ebony/20">
      <p class="text-sm">All recipes fetched by consulting ancient forces via <a href="https://www.themealdb.com" target="_blank" class="hover:text-potion text-gray-500 transition">TheMealDB</a>.</p>
      <p class="text-[10px] tracking-widest uppercase mt-1 text-gray-700">Property of the CookBook of Shadows.</p>
    </footer>
  </div>
</template>

<script>
export default { 
  name: 'App' 
}
</script>