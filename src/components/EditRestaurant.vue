<template>
  <div>
    <h2>Edit Restaurant</h2>

    <input v-model="form.name" placeholder="Name" />
    <input v-model="form.city" placeholder="City" />
    <input v-model="form.type" placeholder="Type" />

    <button @click="updateData">Update</button>
    <button @click="$router.push('/')">Back</button>
  </div>
</template>

<script>
import { getRestaurantById, updateRestaurant } from '@/services/restaurantService';

export default {
  props: ["id"],

  data() {
    return {
      form: { name: "", city: "", type: "" }
    };
  },

  async mounted() {
    const res = await getRestaurantById(this.id);
    this.form = res.data;
  },

  methods: {
    async updateData() {
      await updateRestaurant(this.id, this.form);
      alert("Updated!");
      this.$router.push("/");
    }
  }
};
</script>
