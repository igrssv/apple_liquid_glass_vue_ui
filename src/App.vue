<script setup>
import GlassFilterDefs from './components/GlassFilterDefs.vue'
</script>

<template>
  <!-- SVG фильтр всегда один -->
  <GlassFilterDefs />

  <!-- Меню/гамбургер можно вынести сюда, чтобы было на всех страницах -->
  <router-view />
</template>
