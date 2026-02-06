import { createRouter, createWebHistory } from "vue-router";

import HomeView from "@/components/View/HomeView.vue";
import ProductView from "@/components/View/ProductView.vue";
import UserView from "@/components/View/UserView.vue";
import ProductDetails from "@/components/View/ProductDetails.vue";
import UserDetails from "@/components/UserDetails.vue";
const routes = [
  { path: "/", component: HomeView },
  { path: "/product", component: ProductView },
  { path: "/user", component: UserView },
  { path: "/product/:id", component: ProductDetails },
  { path: "/user/:id", component: UserDetails },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
