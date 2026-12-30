<template>
  <div class="fixed inset-0 pointer-events-none z-[5] overflow-hidden" aria-hidden="true">

    <!-- Olive Leaf Particles -->
    <div
      v-for="leaf in leaves"
      :key="leaf.id"
      :ref="el => { if (el) leafEls[leaf.id] = el }"
      class="absolute"
      :style="leaf.initStyle"
    >
      <svg
        :width="leaf.size"
        :height="Math.round(leaf.size * 2.8)"
        viewBox="0 0 20 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <!--
          Realistic olive leaf:
          – Narrow ellipse with pointed top + rounded base
          – Thin central vein
        -->
        <path
          d="M10 1 C13.5 7 15 16 15 26 C15 38 13 48 10 55 C7 48 5 38 5 26 C5 16 6.5 7 10 1 Z"
          :fill="leaf.color"
        />
        <line
          x1="10" y1="3"
          x2="10" y2="53"
          stroke="rgba(44,53,37,0.2)"
          stroke-width="0.5"
          stroke-linecap="round"
        />
      </svg>
    </div>

    <!-- Golden pollen motes (CSS-only, no JS) -->
    <div
      v-for="mote in motes"
      :key="'mote-' + mote.id"
      class="absolute rounded-full"
      :style="mote.style"
    />

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'

// ─── Leaf data ───────────────────────────────────────────────────────────────

const leafColors = [
  '#596C42',  // olive
  '#4A5C35',  // deep olive
  '#6F8752',  // light olive
  '#3D5228',  // forest green
  '#A9B79B',  // sage (lighter leaf)
]

const LEAF_COUNT = 13

const leaves = ref(
  Array.from({ length: LEAF_COUNT }, (_, i) => ({
    id: i,
    size:    10 + (i % 6) * 3,                         // 10–25px
    color:   leafColors[i % leafColors.length],
    opacity: 0.10 + (i % 5) * 0.025,                  // 0.10–0.20
    startX:  Math.round((i * 7.69) % 100),             // spread across vw
    initStyle: {
      left: `${Math.round((i * 7.69) % 100)}%`,
      top: '-70px',
      opacity: 0,
      willChange: 'transform, opacity',
    }
  }))
)

// ─── Pollen motes (CSS animation only) ──────────────────────────────────────

const motes = ref(
  Array.from({ length: 9 }, (_, i) => ({
    id: i,
    style: {
      width:    `${2 + (i % 3)}px`,
      height:   `${2 + (i % 3)}px`,
      left:     `${(i * 11 + 5) % 100}%`,
      top:      `${(i * 13 + 8) % 85}%`,
      background: 'rgba(212,175,55,0.18)',
      animationName:     'moteFloat',
      animationDuration: `${6 + i * 1.1}s`,
      animationDelay:    `${i * 0.7}s`,
      animationTimingFunction: 'ease-in-out',
      animationIterationCount: 'infinite',
    }
  }))
)

// ─── GSAP leaf animations ────────────────────────────────────────────────────

const leafEls = ref({})
let timelines = []

const animateLeaf = (el, leaf) => {
  const fallDuration = 24 + Math.random() * 18      // 24–42 s per cycle
  const xDrift       = -55 + Math.random() * 110    // lateral wind: -55 to +55 px
  const rotStart     = -40 + Math.random() * 80
  const rotEnd       = rotStart + (-180 + Math.random() * 360)
  const startDelay   = leaf.id * 3.1 + Math.random() * 4

  gsap.set(el, { opacity: 0, y: 0, x: 0, rotation: rotStart })

  const tl = gsap.timeline({ repeat: -1, delay: startDelay })

  tl
    // Fade in gently at the top
    .to(el, {
      opacity: leaf.opacity,
      duration: 1.8,
      ease: 'power1.in'
    })
    // Fall down with x drift and rotation (overlaps with fade-in)
    .to(el, {
      y: '108vh',
      x: xDrift,
      rotation: rotEnd,
      duration: fallDuration,
      ease: 'none',
    }, '<')
    // Fade out near the bottom
    .to(el, {
      opacity: 0,
      duration: 2.5,
      ease: 'power1.out',
    }, `-=2.5`)
    // Teleport back to top (invisible, so seamless)
    .set(el, {
      y: 0,
      x: (Math.random() - 0.5) * 20,
      rotation: -40 + Math.random() * 80,
      opacity: 0,
    })

  timelines.push(tl)
}

onMounted(() => {
  // Small tick to let v-for refs populate
  setTimeout(() => {
    leaves.value.forEach(leaf => {
      const el = leafEls.value[leaf.id]
      if (el) animateLeaf(el, leaf)
    })
  }, 80)
})

onUnmounted(() => {
  timelines.forEach(tl => tl.kill())
  timelines = []
})
</script>

<style scoped>
@keyframes moteFloat {
  0%, 100% { transform: translateY(0)    translateX(0);    opacity: 0.12; }
  33%       { transform: translateY(-14px) translateX(7px);  opacity: 0.22; }
  66%       { transform: translateY(-7px)  translateX(-9px); opacity: 0.16; }
}
</style>
