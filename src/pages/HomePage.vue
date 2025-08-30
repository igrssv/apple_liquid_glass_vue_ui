<script setup>
import GlassButton from '../components/GlassButton.vue'
import GlassClock from '../components/GlassClock.vue'
</script>

<template>
  <main style="display:flex;flex-direction:column;gap:24px;align-items:center;justify-content:center;min-height:100vh">
    <h1>Главная</h1>

    <section style="display:flex;gap:16px">
      <GlassButton shape="round" size="md" href="https://t.me/your_username">
        <svg viewBox="0 0 496 512"><path d="M248 8C111..."/></svg>
      </GlassButton>

      <GlassClock :with-seconds="true" size="120px"/>
    </section>
  </main>
</template>
