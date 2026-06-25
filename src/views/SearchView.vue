<template>
  <div class="space-y-10">
    <div class="text-center md:text-left relative">
      <div class="absolute -left-6 top-0 w-16 h-16 bg-potion/30 rounded-full blur-2xl"></div>
      <h2 class="text-5xl font-extrabold text-gilded tracking-tighter drop-shadow-lg relative">
        Search and forage for a good broth to heal the bones, or whatever your putrid heart desires.
      </h2>
      <p class="text-gray-400 mt-2 max-w-lg">speak through the keyboard and add some keywords to summon forbidden knowledge of meals, ingredients, and forgotten dishes. they will appear on your magic screen below</p>
    </div>

    <div class="space-y-4">
      <div class="bg-mystic/40 p-6 rounded-3xl shadow-inner border border-potion/30 flex flex-col sm:flex-row gap-4 backdrop-blur-lg">
        <div class="relative flex-1">
          <input 
            v-model="searchQuery" 
            @keyup.enter="searchRecipes"
            type="text" 
            placeholder="Type an ancient keyword (chicken, beef, arcane)..." 
            class="w-full pl-6 pr-4 py-4 bg-ebony text-gray-100 border border-gilded/30 rounded-2xl focus:ring-2 focus:ring-potion/80 focus:border-potion outline-none transition shadow-mystic-glow placeholder:text-gray-600"
          />
          <span class="absolute right-5 top-4 text-gilded/60 text-xl">✨</span>
        </div>
        <button 
          @click="searchRecipes"
          class="bg-potion hover:bg-potion/80 text-gilded font-bold text-lg px-10 py-4 rounded-2xl shadow-mystic-glow hover:scale-105 transition-all duration-300"
        >
          Summon the Cauldron
        </button>
      </div>

      <div class="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-potion/20">
        <button
          v-for="cat in quickCategories"
          :key="cat"
          @click="searchQuery = cat; searchRecipes()"
          class="text-xs font-medium border border-gilded/10 bg-ebony/60 text-gray-400 hover:text-gilded hover:border-potion px-4 py-2 rounded-full transition whitespace-nowrap active:scale-95 duration-150"
        >
          🔮 {{ cat }}
        </button>
      </div>
    </div>

    <div v-if="loading" class="text-center py-20 bg-ebony/40 rounded-3xl border border-gilded/10">
      <div class="animate-spin rounded-full h-16 w-16 border-b-4 border-potion/80 mx-auto shadow-mystic-glow"></div>
      <p class="text-potion mt-6 font-medium text-xl animate-pulse">Brewing the knowledge...</p>
    </div>

    <div v-if="!loading && (meals === null || meals.length === 0)" class="text-center py-16 bg-ebony/20 rounded-3xl border-2 border-dashed border-ember/20">
      <p class="text-ember text-xl font-bold">this search turned an Empty pot. Sorry</p>
      <p class="text-gray-600 mt-2">No, didn't work, try again, or don't.</p>
    </div>

    <div v-if="!loading && meals && meals.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      <div 
        v-for="meal in meals" 
        :key="meal.idMeal" 
        class="bg-ebony border-2 border-gilded/20 rounded-3xl overflow-hidden shadow-gilded-glow hover:border-potion/80 hover:scale-105 transition-all duration-300 flex flex-col group"
      >
        <div class="relative h-60 overflow-hidden bg-void border-b border-gilded/30">
          <img :src="`${meal.strMealThumb}/preview`" :alt="meal.strMeal" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
          
          <span class="absolute top-4 left-4 bg-gilded/80 text-ebony text-xs font-extrabold px-3 py-1.5 rounded-full shadow-md backdrop-blur-sm border border-gilded/60">
            {{ meal.strCategory }}
          </span>
          
          <span class="absolute top-4 right-4 bg-void/80 text-gray-400 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg border border-gilded/30 uppercase tracking-wider">
            {{ meal.strArea }}
          </span>
        </div>

        <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
          <div>
            <h3 class="font-extrabold text-xl text-gilded leading-tight line-clamp-2 min-h-[56px]">
              {{ meal.strMeal }}
            </h3>
          </div>

          <div class="space-y-3 pt-4 border-t border-gilded/10">
            <router-link 
              :to="`/recipe/${meal.idMeal}`" 
              class="block text-center w-full bg-mystic border border-potion/50 text-gilded font-semibold py-2.5 px-4 rounded-xl hover:bg-potion hover:text-white hover:shadow-mystic-glow transition duration-200 text-sm"
            >
              Have a Closer Look
            </router-link>

            <div class="flex flex-col gap-2 w-full bg-void/40 p-2 rounded-2xl border border-gilded/10">
              <select 
                v-model="selectedDays[meal.idMeal]"
                class="w-full text-sm bg-ebony text-gray-100 border border-gilded/20 rounded-xl px-3 py-2.5 focus:ring-1 focus:ring-potion focus:border-potion outline-none transition"
              >
                <option value="" disabled selected>Choose day for binding...</option>
                <option value="monday">Monday</option>
                <option value="tuesday">Tuesday</option>
                <option value="wednesday">Wednesday</option>
                <option value="thursday">Thursday</option>
                <option value="friday">Friday</option>
                <option value="saturday">Saturday</option>
                <option value="sunday">Sunday</option>
              </select>
              
              <button 
                @click="addToPlanner(meal)"
                class="w-full bg-essence text-void font-black text-xs uppercase py-3 px-4 rounded-xl hover:bg-essence/90 hover:scale-[1.02] active:scale-95 transition-all duration-200 shadow-md flex items-center justify-center gap-1.5"
                title="Schedule for the Ritual"
              >
                <span>🔮</span> Bind to Schedule
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { usePlannerStore } from '../stores/Planner'

export default {
  name: 'SearchView',
  data() {
    return {
      searchQuery: '',
      meals: [],
      loading: false,
      selectedDays: {},
      // Seeded categories arrays so the v-for directive renders immediately
      quickCategories: ['Chicken', 'Beef', 'Seafood', 'Pork', 'Vegetarian', 'Dessert', 'Pasta']
    }
  },
  methods: {
    async searchRecipes() {
      if (!this.searchQuery.trim()) return
      
      this.loading = true
      try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${this.searchQuery}`)
        const data = await response.json()
        this.meals = data.meals
        
        const daysMap = {}
        if (this.meals) {
          this.meals.forEach(meal => {
            daysMap[meal.idMeal] = ''
          })
        }
        this.selectedDays = daysMap 

      } catch (error) {
        console.error("Error fetching recipes:", error)
        this.meals = null 
      } finally {
        this.loading = false
      }
    },
    async addToPlanner(meal) { 
      const chosenDay = this.selectedDays[meal.idMeal]
      if (!chosenDay) {
        alert('Please select a day of the week first!')
        return
      }

      try {
        const store = usePlannerStore()
        
        await store.assignMeal(chosenDay, {
          id: meal.idMeal,
          name: meal.strMeal,
          image: meal.strMealThumb,
          category: meal.strCategory
        })
        
        alert(`The ritual is complete! '${meal.strMeal}' has been bound to ${chosenDay.toUpperCase()}.`)
        this.selectedDays[meal.idMeal] = ''

      } catch (error) {
        console.error("The binding ritual failed:", error)
        alert("The dark magic faltered. Could not bind meal to schedule.")
      }
    }
  },
  mounted() {
    this.searchQuery = 'cake' 
    this.searchRecipes()
  }
}
</script>