<script setup>
import { RouterView } from 'vue-router';

const products = [
  { id: 1, name: "Laptop", price: 1522 },
  { id: 2, name: "Telephone", price: 892 },
  { id: 3, name: "Tablette", price: 932 },
];
</script>

<template>
  <h1>Yours products</h1>
  <ul>
    <li v-for="product in products" :key="product.id">
      {{ product.name }} -- ${{ product.price }}
      <RouterLink :to="`/product/${product.id}`">Voir plus</RouterLink>
    </li>
  </ul>
    <RouterView />
</template>

<style scoped></style>
