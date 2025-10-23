<script setup>
import { ref } from 'vue'
const title = ref('')
const price = ref('')
const emit = defineEmits(['add'])

const handleSubmit = () => {
  if (!title.value || !price.value) return
  const newProduct = {
    id: Date.now(),
    title: title.value,
    price: parseFloat(price.value)
  }
  emit('add', newProduct)
  title.value = ''
  price.value = ''
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="mb-4">
    <div class="row g-2">
      <div class="col-md-5">
        <input v-model="title" placeholder="Product Name" class="form-control" />
      </div>
      <div class="col-md-3">
        <input v-model="price" placeholder="Price" class="form-control" type="number" />
      </div>
      <div class="col-md-2">
        <button class="btn btn-success w-100">Add</button>
      </div>
    </div>
  </form>
</template>
