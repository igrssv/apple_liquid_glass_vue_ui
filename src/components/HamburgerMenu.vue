<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  items:   { type: Array, default: () => [] },
  width:   { type: [Number, String], default: 260 },

  /* Позиционирование кнопки: можешь передать любой набор — top/bottom + left/right */
  top:     { type: String, default: '' },
  bottom:  { type: String, default: '' },
  left:    { type: String, default: '' },
  right:   { type: String, default: '' },

  tint:    { type: String, default: '' },
  btnSize: { type: Number, default: 64 },  // размер круглой кнопки (для расчётов)
  offset:  { type: Number, default: 8 }    // отступ меню от кнопки
})

const open = ref(false)
const close = () => (open.value = false)
const toggle = () => (open.value = !open.value)
function onKey(e){ if(e.key === 'Escape') close() }
onMounted(() => document.addEventListener('keydown', onKey))
onBeforeUnmount(() => document.removeEventListener('keydown', onKey))

/* Вычисляем, где открывать меню */
const isTopAnchored    = computed(() => !!props.top || (!props.top && !props.bottom)) // по умолчанию top
const isLeftAnchored   = computed(() => !!props.left || (!props.left && !props.right)) // по умолчанию left

/* стили кнопки */
const btnStyle = computed(() => ({
  position: 'fixed',
  top:    props.top    || null,
  bottom: props.bottom || null,
  left:   props.left   || null,
  right:  props.right  || null,
  width:  props.btnSize + 'px',
  height: props.btnSize + 'px'
}))

/* стили меню: позиция + transform-origin в зависимости от якоря */
const menuStyle = computed(() => {
  const w = typeof props.width === 'number' ? props.width + 'px' : props.width
  const style = { position: 'fixed', width: w }

  // вертикаль: если кнопка у top -> меню вниз; если bottom -> вверх
  if (isTopAnchored.value) {
    style.top = `calc(${props.top || '24px'} + ${props.btnSize + props.offset}px)`
  } else {
    style.bottom = `calc(${props.bottom || '24px'} + ${props.btnSize + props.offset}px)`
  }

  // горизонталь: если кнопка у left -> меню слева; если right -> справа
  if (isLeftAnchored.value) {
    style.left = props.left || '24px'
    style.transformOrigin = `${isLeftAnchored.value ? 'top left' : 'top right'}`
  } else {
    style.right = props.right || '24px'
    style.transformOrigin = `${isLeftAnchored.value ? 'top left' : 'top right'}`
  }

  // точный transform-origin в 4-х вариантах
  if (isTopAnchored.value && isLeftAnchored.value)  style.transformOrigin = 'top left'
  if (isTopAnchored.value && !isLeftAnchored.value) style.transformOrigin = 'top right'
  if (!isTopAnchored.value && isLeftAnchored.value) style.transformOrigin = 'bottom left'
  if (!isTopAnchored.value && !isLeftAnchored.value)style.transformOrigin = 'bottom right'

  return style
})

/* классы анимации в зависимости от якоря */
const menuAnimClass = computed(() => {
  if (isTopAnchored.value && isLeftAnchored.value)  return 'from-top-left'
  if (isTopAnchored.value && !isLeftAnchored.value) return 'from-top-right'
  if (!isTopAnchored.value && isLeftAnchored.value) return 'from-bottom-left'
  return 'from-bottom-right'
})
</script>

<template>
  <!-- КНОПКА -->
  <button
    class="hamburger-btn shape-round"
    :class="{ 'is-open': open }"
    :style="btnStyle"
    aria-haspopup="true"
    :aria-expanded="open"
    aria-controls="menu-panel"
    @click="toggle"
  >
    <div class="glass-filter"></div>
    <div class="glass-overlay" :style="tint ? {'--lg-tint': tint} : null"></div>
    <div class="glass-specular"></div>

    <div class="hamburger-icon" aria-hidden="true">
      <span></span><span></span><span></span>
    </div>
  </button>

  <!-- КЛИК ВНЕ -->
  <div class="menu-backdrop" v-show="open" @click="close"></div>

  <!-- МЕНЮ -->
  <nav
    id="menu-panel"
    class="glass-menu"
    :class="[ open ? 'is-open' : '', menuAnimClass ]"
    :style="menuStyle"
    role="menu"
    aria-label="Навигация"
  >
    <div class="glass-filter"></div>
    <div class="glass-overlay" :style="tint ? {'--lg-tint': tint} : null"></div>
    <div class="glass-specular"></div>

    <div class="menu-inner">
      <template v-for="(it,i) in items" :key="i">
        <component
          :is="it.href && it.href.startsWith('/') ? 'router-link' : 'a'"
          class="menu-item"
          :to="it.href && it.href.startsWith('/') ? it.href : null"
          :href="!it.href || it.href.startsWith('/') ? null : it.href"
          role="menuitem"
          @click="it.href && it.href.startsWith('/') ? (open=false) : null"
        >
          <span class="icon">
            <slot name="icon" :item="it">
              <svg v-if="it.iconSvg" viewBox="0 0 512 512" width="18" height="18" fill="#0b1220" aria-hidden="true">
                <path :d="it.iconSvg"/>
              </svg>
            </slot>
          </span>
          <span>
            {{ it.title }}
            <br v-if="it.subtitle"><span class="sub" v-if="it.subtitle">{{ it.subtitle }}</span>
          </span>
        </component>
        <div class="menu-sep" v-if="i < items.length - 1"></div>
      </template>
    </div>
  </nav>
</template>

<style scoped>
/* кнопка */
.hamburger-btn{
  overflow:hidden;
  display:inline-flex; align-items:center; justify-content:center;
  cursor:pointer; border:0; background: transparent;
  box-shadow: 0 10px 24px rgba(0,0,0,.22);
  transition: transform .2s ease, box-shadow .2s ease;
  z-index: 30;
}
.hamburger-btn:hover{ transform: translateY(-2px) scale(1.03); }
.hamburger-btn:active{ transform: translateY(0) scale(.98); }

.hamburger-icon{ position:relative; z-index:3; width: 28px; height: 20px; }
.hamburger-icon span{
  position:absolute; left:0; right:0; height:3px; border-radius:3px;
  background:#fff; box-shadow:0 1px 0 rgba(0,0,0,.1);
  transition: transform .25s ease, opacity .25s ease, top .25s ease;
}
.hamburger-icon span:nth-child(1){ top:0; }
.hamburger-icon span:nth-child(2){ top:8.5px; }
.hamburger-icon span:nth-child(3){ top:17px; }
.is-open .hamburger-icon span:nth-child(1){ top:8.5px; transform: rotate(45deg); }
.is-open .hamburger-icon span:nth-child(2){ opacity:0; }
.is-open .hamburger-icon span:nth-child(3){ top:8.5px; transform: rotate(-45deg); }

/* фон под меню */
.menu-backdrop{ position:fixed; inset:0; z-index:20; }

/* меню (общие) */
.glass-menu{
  border-radius: 18px; overflow: hidden;
  box-shadow: 0 18px 40px rgba(0,0,0,.28);
  opacity: 0; pointer-events: none;
  transform: scale(.96);
  transition: transform .18s cubic-bezier(.2,.8,.2,1), opacity .18s ease;
  z-index: 25;
}
.glass-menu.is-open{ opacity:1; pointer-events:auto; }

/* направления анимации + origin (дополнительно к вычисленному стилю) */
.from-top-left.is-open     { transform: translate(0, 0) scale(1); }
.from-top-right.is-open    { transform: translate(0, 0) scale(1); }
.from-bottom-left.is-open  { transform: translate(0, 0) scale(1); }
.from-bottom-right.is-open { transform: translate(0, 0) scale(1); }

/* контент */
.menu-inner{ position:relative; z-index:3; color:#0b1220; padding:10px 0; backdrop-filter:saturate(120%); }
.menu-item{ display:flex; align-items:center; gap:10px; padding:12px 16px; font-weight:600; font-size:14px; color:#0b1220; text-decoration:none; }
.menu-item .sub{ opacity:.85; }
.menu-item .icon{ width:18px;height:18px; display:inline-flex;align-items:center;justify-content:center; }
.menu-sep{ height:1px; margin:6px 12px; background: linear-gradient(to right, rgba(255,255,255,.55), rgba(255,255,255,.2)); mix-blend-mode: screen; opacity:.9; }
.menu-item:hover{ background: rgba(255,255,255,.18); }
.menu-item:active{ background: rgba(255,255,255,.25); }
</style>
