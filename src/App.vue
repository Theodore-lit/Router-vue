<script setup></script>

<template>
  <main>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/product">Products</RouterLink>
      <RouterLink to="/user">Users</RouterLink>
    </nav>
    <div>
      <RouterView />
    </div>
  </main>
</template>

<style scoped>
main {
  display: flex;
}
nav {
  display: flex;
  flex-direction: column;
  gap: 40px;
  width: 38%;
  padding-block: 40px;
}
</style>
