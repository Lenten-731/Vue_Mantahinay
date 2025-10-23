<script setup>
import { ref } from 'vue'
import { fetchProducts } from '../services/productService.js'
import ProductCard from '../components/ProductCard.vue'

const search = ref('')
const products = ref([])

const searchProducts = async () => {
  products.value = await fetchProducts(search.value)
}
</script>

<template>
  <div>
    <div class="input-group mb-3">
      <input v-model="search" class="form-control" placeholder="Search product..." />
      <button @click="searchProducts" class="btn btn-primary">Search</button>
    </div>

    <div class="row">
      <ProductCard
        v-for="p in products"
        :key="p.id"
        :product="p"
        @add-product="$emit('add-product', p)"
      />
    </div>
  </div>
</template>
