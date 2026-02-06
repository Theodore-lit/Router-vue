<script setup>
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
</script>

<template>
  <div>
    <h1>All users</h1>
    <div class="container">
      <div v-for="user in users" :key="user.id">
        <p>Nom: {{ user.name }}</p>
        <p>Email: {{ user.email }}</p>
        <p>Status: {{ user.status }}</p>
        <RouterLink :to="`/user/${user.id}`">Details</RouterLink>
      </div>
    </div>
  </div>
  <RouterView />
</template>

<style scoped>
.container {
  display: flex;
  gap: 60px;
}
</style>
