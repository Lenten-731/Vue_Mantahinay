<script>
import AddProduct from '../components/AddProduct.vue'
import ProductList from '../components/ProductList.vue'

export default {
  components: { AddProduct, ProductList },
  data() {
    return {
      products: JSON.parse(localStorage.getItem('myProducts') || '[]')
    }
  },
  methods: {
    addProduct(product) {
      this.products.push(product)
      this.save()
    },
    updateProduct(updated) {
      const index = this.products.findIndex(p => p.id === updated.id)
      this.products.splice(index, 1, updated)
      this.save()
    },
    deleteProduct(id) {
      this.products = this.products.filter(p => p.id !== id)
      this.save()
    },
    save() {
      localStorage.setItem('myProducts', JSON.stringify(this.products))
    }
  }
}
</script>

<template>
  <div>
    <AddProduct @add="addProduct" />
    <ProductList
      :products="products"
      @update="updateProduct"
      @delete="deleteProduct"
    />
  </div>
</template>
