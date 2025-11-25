<template>
  <div>
    <h2>Add Restaurant</h2>

    <input v-model="form.name" placeholder="Name" />
    <input v-model="form.city" placeholder="City" />
    <input v-model="form.type" placeholder="Type" />

    <button @click="saveData">Save</button>
    <button @click="$router.push('/')">Back</button>
  </div>
</template>

<script>
import { saveRestaurant } from '@/services/restaurantService';

export default {
  data() {
    return {
      form: 
        {
         name: "", 
         city: "", 
         type: "" 
        }
    };
  },

  methods: {
    async saveData() {
      await saveRestaurant(this.form);
      alert("Restaurant added!");
      this.$router.push("/");
    }
  }
};
</script>
