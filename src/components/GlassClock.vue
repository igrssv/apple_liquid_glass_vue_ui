<script setup>
import { onMounted, onBeforeUnmount, ref, computed } from 'vue';
const props = defineProps({
  size: { type: String, default: 'clamp(56px, 12vw, 160px)' },
  withSeconds: { type: Boolean, default: false }
});
const time = ref('00:00');
const styleVars = computed(() => ({ '--clock-size': props.size }));
const pad = (n) => String(n).padStart(2,'0');
const tick = () => {
  const now = new Date();
  const t = props.withSeconds
    ? `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
    : `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  time.value = t;
};
let id;
onMounted(() => { tick(); id = setInterval(tick, 1000); });
onBeforeUnmount(() => clearInterval(id));
</script>

<template>
  <div class="glass-clock" :data-time="time" :aria-label="time" :style="styleVars"></div>
</template>

<style scoped>
.glass-clock{
  position: relative;
  display: inline-block;
  line-height: 1;
  font-weight: 800;
  font-size: var(--clock-size);
  letter-spacing: .04em;
  color: transparent;
  -webkit-text-fill-color: transparent;
  background: var(--page-bg);
}
.glass-clock::before{
  content: attr(data-time);
  display:block;
  background: var(--page-bg);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  background-attachment: fixed;
  filter: url(#lg-dist);
}
.glass-clock::after{
  content: attr(data-time);
  position:absolute; inset:0;
  color: rgba(255,255,255,.28);
  -webkit-text-stroke: 1px rgba(255,255,255,.55);
  text-shadow: 0 0 6px rgba(255,255,255,.35), 0 0 1px rgba(0,0,0,.25);
  pointer-events:none;
}
</style>
