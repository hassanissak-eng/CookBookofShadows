import { createRouter, createWebHashHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import SearchView from "../views/SearchView.vue";
import PlannerView from "../views/PlannerView.vue";
import RecipeLayout from "../views/RecipeLayout.vue";
import RecipeInfo from "../views/Recipe/RecipeInfo.vue";
import RecipeIngredients from "../views/Recipe/RecipeIngredients.vue";
import RecipeInstructions from "../views/Recipe/RecipeInstructions.vue";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/search",
      name: "search",
      component: SearchView,
    },
    {
      path: "/planner",
      name: "planner",
      component: PlannerView,
    },

    {
      path: "/recipe/:id",
      component: RecipeLayout,
      // ✨ Add this redirect line right hre:
      redirect: (to) => `/recipe/${to.params.id}/info`,
      children: [
        {
          path: "info",
          name: "recipe-info",
          component: RecipeInfo,
          props: true,
        },
        {
          path: "ingredients",
          name: "recipe-ingredients",
          component: RecipeIngredients,
          props: true,
        },
        {
          path: "instructions",
          name: "recipe-instructions",
          component: RecipeInstructions,
          props: true,
        },
      ],
    },
  ],
});

export default router;
