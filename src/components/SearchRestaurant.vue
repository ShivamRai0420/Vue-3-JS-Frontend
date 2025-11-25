<template>
  <div>
    <h2>Search Restaurant by City</h2>

    <input v-model="city" placeholder="Enter city" />
    <button @click="searchData">Search</button>
    <button @click="$router.push('/')">Back</button>

    <ul v-if="restaurants.length > 0">
      <li v-for="rest in restaurants" :key="rest.id">
        <b>{{ rest.name }}</b> - {{ rest.city }} ({{ rest.type }})
      </li>
    </ul>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      city: "",
      restaurants: []
    };
  },

  methods: {
    async searchData() {
      const res = await axios.get(`http://localhost:8089/search?city=${this.city}`);
      this.restaurants = res.data;
    }
  }
};
</script>
