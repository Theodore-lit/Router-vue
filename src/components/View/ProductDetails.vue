<script setup>
import { useRoute } from 'vue-router';
const route= useRoute()


const products = [
  { id: 1, name: "Laptop", price: 1522 },
  { id: 2, name: "Telephone", price: 892 },
  { id: 3, name: "Tablette", price: 932 },
];

const product = products.find(p => p.id === Number(route.params.id))
</script>

<template>
    <h1>Details de produits</h1>
    <div v-if="product">
        <p>Nom:  {{ product.name }}</p>
        <p>Prix:  $ {{ product.price }}</p>
    </div>
    <div v-else>Produit introuvable ...</div>
    <button @click="$router.back()">Retour</button>
</template>

<style scoped></style>
