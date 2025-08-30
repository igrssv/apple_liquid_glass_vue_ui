<script setup>
/**
 * Переливающаяся надпись в стиле iOS "slide to unlock"
 * Props:
 *  - text: строка (текст внутри)
 *  - hint: строка (маленький сабтекст справа, можно отключить пустой строкой)
 *  - speed: число в секундах — скорость перелива (меньше = быстрее)
 *  - tint: rgba — плотность стеклянной подложки
 *  - pill: boolean — если true, форма «пилюля», иначе скруглённый прямоугольник
 */
const props = defineProps({
  text:  { type: String, default: 'Подробнее' },
  hint:  { type: String, default: '' },
  speed: { type: Number, default: 2.6 },
  tint:  { type: String, default: 'rgba(255,255,255,.22)' },
  pill:  { type: Boolean, default: true }
});
</script>

<template>
  <div
    class="gs-wrap"
    :class="{ 'is-pill': pill }"
    :style="{ '--tint': tint, '--speed': speed + 's' }"
    role="button"
    tabindex="0"
    aria-label="Подробнее"
  >
    <!-- стеклянные слои -->
    <div class="glass-filter"></div>
    <div class="glass-overlay"></div>
    <div class="glass-specular"></div>

    <!-- содержимое -->
    <div class="gs-content">
      <!-- стрелки как в iOS (chevrons) -->
     

      <span class="gs-text">
        {{ text }}
        <small v-if="hint" class="gs-hint">{{ hint }}</small>
      </span>
    </div>
  </div>
</template>

<style scoped>
/* контейнер-пилюля */
.gs-wrap{
  --radius: 9999px;
  position: relative;
  display: inline-block;
  min-width: 220px;
  max-width: 90vw;
  padding: 10px 18px;
  border-radius: 16px;
  overflow: hidden;
  isolation: isolate;
  box-shadow: 0 8px 18px rgba(0,0,0,.25);
  /* стекло-прелоад */
  background: transparent;
  user-select: none;
  cursor: pointer;
}
.gs-wrap.is-pill{ border-radius: var(--radius); }

/* стеклянные слои (берут фон из глобального --page-bg) */
.glass-filter{
  position:absolute; inset:0; z-index:0;
  background: var(--page-bg);
  background-attachment: fixed;
  background-size: cover; background-position: center;
  backdrop-filter: blur(3px);
  filter: url(#lg-dist);
}
.glass-overlay{
  position:absolute; inset:0; z-index:1; background: var(--tint, rgba(255,255,255,.22));
}
.glass-specular{
  position:absolute; inset:0; z-index:2; border-radius:inherit;
  box-shadow: inset 1px 1px 0 rgba(255,255,255,.65), inset 0 0 6px rgba(255,255,255,.6);
}

/* содержимое */
.gs-content{
  position: relative; z-index: 3;
  display: inline-flex; align-items: center; gap: 10px;
  color: #ffffff;
}

/* стрелки iOS */
.gs-chevrons{
  width: 34px; height: 14px;
  opacity: .9;
  color: #ffffff;
  /* лёгкая анимация смещения влево-вправо */
  animation: chevrons var(--speed, 2.6s) ease-in-out infinite;
  filter: drop-shadow(0 0 2px rgba(0,0,0,.25));
}

/* текст с «переливом» */
.gs-text{
  position: relative;
  font-weight: 500;
  letter-spacing: .1em;
  line-height: 1.15;
  /* shimmer: градиент в тексте */
  background:
    linear-gradient(90deg,
      rgba(255,255,255,.35),
      rgba(255,255,255,.95),
      rgba(255,255,255,.35)) 0 0 / 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  animation: shimmer var(--speed, 3.6s) linear infinite;
  text-shadow: 0 0 1px rgba(0,0,0,.25);
}
.gs-hint{
  font-weight: 600;
  font-size: 0.8em;
  opacity: .9;
  margin-left: .5em;
}

/* ховеры/нажатие */
.gs-wrap:hover .glass-overlay{ background: color-mix(in srgb, var(--tint, rgba(255,255,255,.22)) 80%, rgba(255,255,255,.3)); }
.gs-wrap:active{ transform: translateY(1px); }

/* keyframes */
@keyframes shimmer{
  from{ background-position: 200% 0; }
  to  { background-position: -200% 0; }
}
@keyframes chevrons{
  0%,100%{ transform: translateX(0); opacity: .9; }
  50%    { transform: translateX(6px); opacity: 1; }
}

/* адаптив: ужимаем чуть-чуть */
@media (max-width: 480px){
  .gs-wrap{ min-width: 180px; padding: 9px 14px; }
  .gs-chevrons{ width: 28px; }
}
</style>
