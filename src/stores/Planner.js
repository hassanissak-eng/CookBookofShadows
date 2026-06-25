import { defineStore } from 'pinia'

export const usePlannerStore = defineStore('planner', {
  state: () => ({
    planner: {
      monday: null,
      tuesday: null,
      wednesday: null,
      thursday: null,
      friday: null,
      saturday: null,
      sunday: null
    }
  }),

  getters: {
    plannedDays(state) {
      return Object.values(state.planner).filter(meal => meal !== null).length
    },
    
    emptyDays(state) {
      return Object.keys(state.planner).filter(day => state.planner[day] === null)
    }
  },

  actions: {
    assignMeal(day, meal) {
      if (day in this.planner) {
        this.planner[day] = meal
      }
    },

    removeMeal(day) {
      if (day in this.planner) {
        this.planner[day] = null
      }
    },

    clearPlanner() {
      this.planner = {
        monday: null,
        tuesday: null,
        wednesday: null,
        thursday: null,
        friday: null,
        saturday: null,
        sunday: null
      }
    }
  }
})