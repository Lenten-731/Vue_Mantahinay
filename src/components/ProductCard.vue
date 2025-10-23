<script setup>
const props = defineProps({ product: Object })
const emit = defineEmits(['add-product'])
</script>

<template>
  <div class="col-md-3 mb-3">
    <div class="card h-100">
      <img :src="product.image" class="card-img-top" :alt="product.title">
      <div class="card-body">
        <h5 class="card-title">{{ product.title }}</h5>
        <p class="card-text">₱{{ product.price }}</p>
        <button
          @click="emit('add-product', product)"
          :class="['btn', 'btn-sm', product.added ? 'btn-success' : 'btn-outline-primary']"
        >
          {{ product.added ? 'Added' : 'Add to My List' }}
        </button>
      </div>
    </div>
  </div>
</template>
