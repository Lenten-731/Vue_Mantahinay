<template>
  <div class="container mt-4">
    <h1 class="text-center mb-4">🛒 Product List Manager</h1>
    <nav class="nav justify-content-center mb-3">
      <router-link to="/" class="nav-link">Home</router-link>
      <router-link to="/my-products" class="nav-link">My Products</router-link>
    </nav>
    <router-view />
  </div>
</template>
