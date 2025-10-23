import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import MyProducts from '../views/MyProducts.vue'

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/my-products', name: 'MyProducts', component: MyProducts }
]

export default createRouter({
    history: createWebHistory(),
    routes
})