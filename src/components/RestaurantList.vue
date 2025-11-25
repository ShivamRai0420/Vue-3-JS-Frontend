<template>
  <div>
    <h2>Restaurant List</h2>

    <button @click="$router.push('/add')">Add Restaurant</button>
    <button @click="$router.push('/search')">Search by City</button>

    <button @click="loadData">Load Restaurants</button>

    <ul v-if="restaurants.length > 0">
      <li v-for="rest in restaurants" :key="rest.id">
        <b>{{ rest.name }}</b> ({{ rest.city }} - {{ rest.type }})
        <br>
        <button @click="$router.push('/edit/' + rest.id)">Edit</button>
      </li>
    </ul>

    <p v-else>No Data</p>
  </div>
</template>

<script>
import { getAllRestaurants } from "@/services/restaurantService";

export default {
  data() {
    return {
      restaurants: []
    };
  },

  methods: {
    async loadData() {
      const res = await getAllRestaurants();
      this.restaurants = res.data;
      console.log(res.data);
    },
  },

  mounted() {
    this.loadData();
  }
};
</script>
