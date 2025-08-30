import { createRouter, createWebHistory } from 'vue-router'

// Страницы
import HomePage from '../pages/HomePage.vue'
import AboutPage from '../pages/AboutPage.vue'
import TestPage from '../pages/Test.vue'
const routes = [
  { path: '/', component: TestPage  }, 
  { path: '/home', component: HomePage },
  { path: '/about', component: AboutPage }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
