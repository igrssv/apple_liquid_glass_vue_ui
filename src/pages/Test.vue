<script setup>
import GlassClock from '../components/GlassClock.vue'
import GlassButton from '../components/GlassButton.vue'
import GlassShimmerLabel from '../components/GlassShimmerLabel.vue'
import HamburgerMenu from '../components/HamburgerMenu.vue'


const menuItems = [
  { title: 'Главная',  href: '/' },
  { title: 'О проекте', href: '/about' },
  { title: 'Связаться',    href: 'https://ya.ru' }
]
</script>



<template>
  <main style="min-height:100vh;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:24px">
    <h1>В разработке</h1>

    <!-- Часы -->
    <GlassClock :with-seconds="false" size="120px" 
    style="position:fixed; top:40px;  z-index:10" />

    <GlassButton
        shape="round"
        size="lg"
        aria-label="Custom"
        :style="{ position: 'fixed', right: '24px', bottom: '24px', zIndex: 50 }"
        href="https://ya.ru"
        >
        <img src="/content/tgm.svg" alt="Telegram" class="btn-icon-img" />
    </GlassButton>
   
    <HamburgerMenu :items="menuItems" :left="'24px'" :bottom="'24px'" />
    
    <div style="
    position:fixed; left:0; right:0; bottom:32px;
    display:flex; justify-content:center; z-index:12;
    pointer-events:none;           
    ">
    <GlassShimmerLabel
        text="Подробнее"
        :speed="2.2"
        :pill="true"
        class="glass-shimmer-no-arrows"
        style="pointer-events:auto" 
    />
    </div>

  </main>
</template>

