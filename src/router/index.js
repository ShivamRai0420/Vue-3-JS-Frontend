import { createRouter, createWebHistory } from 'vue-router';
import RestaurantList from '@/components/RestaurantList.vue';
import AddRestaurant from '@/components/AddRestaurant.vue';
import EditRestaurant from '@/components/EditRestaurant.vue';
import SearchRestaurant from '@/components/SearchRestaurant.vue';

const routes = [
  { path: '/', component: RestaurantList },
  { path: '/add', component: AddRestaurant },
  { path: '/edit/:id', component: EditRestaurant, props: true },
  { path: '/search', component: SearchRestaurant }
];

export default createRouter({
  history: createWebHistory(),
  routes
});
