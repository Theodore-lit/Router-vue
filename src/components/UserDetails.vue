<script setup>
import { useRoute } from 'vue-router';

const route = useRoute()

const users = [
  {
    id: 1,
    name: "Alice",
    role: "Admin",
    email: "alice@example.com",
    status: "Actif",
    createdAt: "2024-01-10",
  },
  {
    id: 2,
    name: "Bob",
    role: "User",
    email: "bob@example.com",
    status: "Inactif",
    createdAt: "2024-02-05",
  },
  {
    id: 3,
    name: "Charlie",
    role: "Editor",
    email: "charlie@example.com",
    status: "Actif",
    createdAt: "2024-03-12",
  },
];

const user = users.find(x => x.id == Number(route.params.id))
</script>

<template>
  <div>
    <h1>User's details</h1>
      <div>
        <p>Name: {{ user.name }}</p>
        <p>Email: {{ user.email }}</p>
        <p>Role: {{ user.role }}</p>
        <p>Status: {{ user.status }}</p>
        <p>Date de créaction: {{ user.createdAt }}</p>
      </div>
      <button @click="$router.back()">Retour</button>
  </div>
</template>

<style scoped>

</style>
