<script setup>
const props = defineProps({ products: Array })
const emit = defineEmits(['update', 'delete'])
</script>

<template>
  <div class="list-group">
    <div
      v-for="product in products"
      :key="product.id"
      class="list-group-item d-flex justify-content-between align-items-center"
    >
      <div>
        <strong>{{ product.title }}</strong> — ₱{{ product.price }}
      </div>
      <div>
        <button
          @click="emit('update', { ...product, title: prompt('Edit name', product.title) })"
          class="btn btn-sm btn-warning me-2">Edit</button>
        <button
          @click="emit('delete', product.id)"
          class="btn btn-sm btn-danger">Delete</button>
      </div>
    </div>
  </div>
</template>
