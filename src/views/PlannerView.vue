<template>
  <div class="space-y-6 animate-fade-in">
    <div class="flex items-center gap-3 border-b border-gilded/10 pb-3">
      <span class="text-2xl">🔮</span>
      <h3 class="text-xl font-extrabold text-gilded tracking-tight">Alchemical Blueprint</h3>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="space-y-4">
        <p class="text-gray-300 leading-relaxed text-sm">
          This scroll details the origin, type, and essential nature of the selected dish. Read its components wisely before initiating the cooking ritual.
        </p>
        
        <div class="flex flex-wrap gap-3 pt-2">
          <div class="bg-void/80 border border-gilded/20 rounded-xl px-4 py-2.5 text-xs font-semibold tracking-wide flex items-center gap-2">
            <span class="text-potion">✨ Category:</span>
            <span class="text-gray-300 uppercase">Unknown Essence</span>
          </div>
          <div class="bg-void/80 border border-gilded/20 rounded-xl px-4 py-2.5 text-xs font-semibold tracking-wide flex items-center gap-2">
            <span class="text-potion">🌍 Origin:</span>
            <span class="text-gray-300 uppercase">Forgotten Realm</span>
          </div>
        </div>
      </div>

      <div class="bg-void/40 border border-gilded/15 p-4 rounded-2xl relative overflow-hidden flex flex-col justify-center">
        <div class="absolute -right-4 -bottom-4 text-gilded/5 text-7xl font-serif pointer-events-none select-none">🗲</div>
        <h4 class="text-xs font-bold uppercase tracking-widest text-ember mb-1">Secret Ledger</h4>
        <p class="text-xs text-gray-400 italic leading-relaxed">
          "The broth must bubble precisely until the vapors turn a deep shade of twilight... disregard this and face the consequences of an empty stomach."
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RecipeInfo'
}
</script>