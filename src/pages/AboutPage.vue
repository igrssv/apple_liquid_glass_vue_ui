<script setup>
import HamburgerMenu from '../components/HamburgerMenu.vue'

const menuItems = [
  { title: 'О проекте', subtitle: 'Glass UI Kit' },
  { title: 'GitHub', href: 'https://github.com/yourname' }
]
</script>

<template>
  <main style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh">
    <h1>О проекте</h1>
    <HamburgerMenu :items="menuItems" :right="'24px'" :top="'24px'" />
  </main>
</template>
