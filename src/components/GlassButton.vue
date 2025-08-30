<script setup>
import { computed } from 'vue';
const props = defineProps({
  shape: { type: String, default: 'round' },
  size:  { type: [String, Number], default: 'md' },
  tint:  { type: String, default: '' },
  iconSize: { type: Number, default: 0 },
  href: { type: String, default: '' },
  target: { type: String, default: '_self' },
  ariaLabel: { type: String, default: '' }
});
const isLink = computed(() => !!props.href);
const styleVars = computed(() => {
  const vars = {};
  if (typeof props.size === 'number') vars['--btn-size'] = props.size + 'px';
  if (props.iconSize) vars['--btn-icon'] = props.iconSize + 'px';
  if (props.tint) vars['--btn-tint'] = props.tint;
  return vars;
});
const shapeClass = computed(() => ({
  'shape-round': props.shape === 'round',
  'shape-square': props.shape === 'square',
  'shape-pill': props.shape === 'pill'
}));
const sizeClass = computed(() => (typeof props.size === 'string' ? `size-${props.size}` : ''));
</script>

<template>
  <component
    :is="isLink ? 'a' : 'button'"
    class="glass-button"
    :class="[shapeClass, sizeClass]"
    :style="styleVars"
    :href="isLink ? href : null"
    :target="isLink ? target : null"
    :aria-label="ariaLabel"
  >
    <div class="glass-filter"></div>
    <div class="glass-overlay" :style="tint ? {'--lg-tint': tint} : null"></div>
    <div class="glass-specular"></div>
    <span class="icon">
      <slot />
    </span>
  </component>
</template>

<style scoped>
.glass-button{
  --btn-size: 72px;
  --btn-icon: 36px;
  position: relative;
  width: var(--btn-size);
  height: var(--btn-size);
  overflow: hidden;
  display:inline-flex;align-items:center;justify-content:center;
  text-decoration:none; cursor:pointer; border:0; background:transparent;
  transition: transform .2s ease, box-shadow .2s ease;
  box-shadow: 0 8px 16px rgba(0,0,0,.25);
}
.glass-button:hover{ transform: translateY(-2px) scale(1.02); }
.glass-button:active{ transform: translateY(0) scale(.98); }
.icon{ position:relative; z-index:3; display:inline-flex; }
.icon :where(svg,img){ width: var(--btn-icon); height: var(--btn-icon); fill: #fff; }
</style>
