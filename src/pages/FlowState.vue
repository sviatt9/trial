<template>
  <div class="fs">
    <!-- NAV -->
    <header class="fs-nav">
      <div class="fs-nav-inner">
        <a class="fs-brand" href="#top" aria-label="FlowState home">
          <span class="fs-mark" aria-hidden="true"></span>
          <span class="fs-wordmark">FLOWSTATE</span>
        </a>
        <nav class="fs-links" aria-label="Primary">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#method">Method</a>
        </nav>
        <div class="fs-nav-cta">
          <a class="fs-login" href="#">Log in</a>
          <a class="fs-btn fs-btn--solid fs-btn--sm" href="#pricing">Start free</a>
        </div>
      </div>
    </header>

    <!-- HERO -->
    <section id="top" class="fs-hero">
      <canvas ref="wave" class="fs-wave" aria-hidden="true"></canvas>
      <div class="fs-hero-inner">
        <p class="fs-eyebrow">Adaptive training system</p>
        <h1 class="fs-h1">
          FIND YOUR <span class="fs-accent">FLOW</span>.<br />
          THEN HOLD IT.
        </h1>
        <p class="fs-lede">
          FlowState reads your tempo in real time and reshapes every session around it —
          so you train at the exact edge where effort turns into momentum.
        </p>
        <div class="fs-cta-row">
          <a class="fs-btn fs-btn--solid" href="#pricing">Start free — no card</a>
          <a class="fs-btn fs-btn--ghost" href="#method">
            Watch the method
            <span class="fs-arrow" aria-hidden="true">→</span>
          </a>
        </div>
        <dl class="fs-telemetry">
          <div class="fs-stat">
            <dt>Avg output</dt>
            <dd>192<span class="fs-unit">bpm</span></dd>
          </div>
          <span class="fs-dot" aria-hidden="true"></span>
          <div class="fs-stat">
            <dt>Longest streak</dt>
            <dd>47<span class="fs-unit">days</span></dd>
          </div>
          <span class="fs-dot" aria-hidden="true"></span>
          <div class="fs-stat">
            <dt>Adaptive programs</dt>
            <dd>12<span class="fs-unit">live</span></dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- FEATURES -->
    <section id="features" class="fs-section">
      <div class="fs-section-head">
        <p class="fs-kicker">What it does</p>
        <h2 class="fs-h2">Training that keeps pace with you</h2>
      </div>
      <div class="fs-grid">
        <article class="fs-card" v-for="f in features" :key="f.tag">
          <div class="fs-card-glyph" v-html="f.glyph" aria-hidden="true"></div>
          <p class="fs-card-tag">{{ f.tag }}</p>
          <h3 class="fs-card-title">{{ f.title }}</h3>
          <p class="fs-card-body">{{ f.body }}</p>
        </article>
      </div>
    </section>

    <!-- PRICING -->
    <section id="pricing" class="fs-section fs-section--pricing">
      <div class="fs-section-head">
        <p class="fs-kicker">Pick your tempo</p>
        <h2 class="fs-h2">Plans that scale with your training</h2>
      </div>

      <div class="fs-toggle" role="group" aria-label="Billing period">
        <button
          type="button"
          class="fs-toggle-opt"
          :class="{ 'is-active': !annual }"
          :aria-pressed="!annual"
          @click="annual = false"
        >
          Monthly
        </button>
        <button
          type="button"
          class="fs-toggle-opt"
          :class="{ 'is-active': annual }"
          :aria-pressed="annual"
          @click="annual = true"
        >
          Annual
          <span class="fs-save">−20%</span>
        </button>
      </div>

      <div class="fs-price-grid">
        <article
          v-for="tier in tiers"
          :key="tier.name"
          class="fs-tier"
          :class="{ 'fs-tier--featured': tier.featured }"
        >
          <div class="fs-tier-top">
            <div class="fs-tier-nameline">
              <h3 class="fs-tier-name">{{ tier.name }}</h3>
              <span v-if="tier.featured" class="fs-tier-badge">Most popular</span>
            </div>
            <p class="fs-tier-tagline">{{ tier.tagline }}</p>
          </div>

          <div class="fs-tier-price">
            <span class="fs-currency">$</span>
            <span class="fs-amount">{{ annual ? tier.annual : tier.monthly }}</span>
            <span class="fs-cadence">/ mo</span>
          </div>
          <p class="fs-tier-billing">
            {{ tier.monthly === 0
              ? 'Free forever'
              : annual
                ? 'Billed $' + tier.annual * 12 + ' yearly'
                : 'Billed monthly' }}
          </p>

          <a
            class="fs-btn fs-btn--block"
            :class="tier.featured ? 'fs-btn--solid' : 'fs-btn--ghost'"
            href="#"
          >
            {{ tier.cta }}
          </a>

          <ul class="fs-tier-list">
            <li v-for="item in tier.features" :key="item">
              <span class="fs-check" aria-hidden="true"></span>
              {{ item }}
            </li>
          </ul>
        </article>
      </div>
    </section>

    <!-- FOOTER -->
    <footer id="method" class="fs-footer">
      <div class="fs-footer-inner">
        <div class="fs-footer-brand">
          <a class="fs-brand" href="#top" aria-label="FlowState home">
            <span class="fs-mark" aria-hidden="true"></span>
            <span class="fs-wordmark">FLOWSTATE</span>
          </a>
          <p class="fs-footer-tag">Train at the edge of effort and ease.</p>
        </div>
        <nav class="fs-footer-links" aria-label="Footer">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#">Method</a>
          <a href="#">Support</a>
        </nav>
      </div>
      <div class="fs-footer-base">
        <span>© 2026 FlowState Labs</span>
        <span class="fs-footer-status"><span class="fs-live-dot"></span>All systems nominal</span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import '../flowstate.css'

const annual = ref(true)

const features = [
  {
    tag: 'Adapt',
    title: 'Sessions that read the room',
    body: 'Every set recalibrates to your live heart rate and cadence, nudging load up or down so you stay in the productive zone instead of grinding or coasting.',
    glyph: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18h5l3 8 6-20 3 12 3-6h5"/></svg>`,
  },
  {
    tag: 'Track',
    title: 'One glanceable dashboard',
    body: 'Output, recovery, and streaks live on a single instrument panel. No scrolling through charts — the number that matters right now is the biggest thing on screen.',
    glyph: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="12"/><path d="M16 16l7-4"/><circle cx="16" cy="16" r="1.6" fill="currentColor" stroke="none"/></svg>`,
  },
  {
    tag: 'Recover',
    title: 'Momentum, not burnout',
    body: 'The streak engine protects your rhythm — it schedules deload days before you stall and keeps week-over-week progress honest with real readiness scores.',
    glyph: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 27S5 20 5 12.5A6.5 6.5 0 0 1 16 8a6.5 6.5 0 0 1 11 4.5C27 20 16 27 16 27z"/></svg>`,
  },
]

const tiers = [
  {
    name: 'Base',
    tagline: 'For getting into rhythm',
    monthly: 0,
    annual: 0,
    cta: 'Start free',
    featured: false,
    features: ['3 adaptive programs', 'Live heart-rate tracking', 'Streak calendar', 'Community challenges'],
  },
  {
    name: 'Pro',
    tagline: 'For staying in flow',
    monthly: 18,
    annual: 14,
    cta: 'Start 14-day trial',
    featured: true,
    features: [
      'Everything in Base',
      'Unlimited adaptive programs',
      'Real-time load recalibration',
      'Readiness & recovery scores',
      'Wearable sync',
    ],
  },
  {
    name: 'Elite',
    tagline: 'For serious performance',
    monthly: 32,
    annual: 26,
    cta: 'Talk to a coach',
    featured: false,
    features: [
      'Everything in Pro',
      '1:1 monthly coach review',
      'Custom periodization',
      'Priority telemetry export',
    ],
  },
]

const wave = ref<HTMLCanvasElement | null>(null)
let raf = 0
let cleanupResize: (() => void) | null = null

onMounted(() => {
  document.documentElement.classList.add('flowstate-active')

  const canvas = wave.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let width = 0
  let height = 0
  const dpr = Math.min(window.devicePixelRatio || 1, 2)

  const resize = () => {
    const rect = canvas.getBoundingClientRect()
    width = rect.width
    height = rect.height
    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    if (reduce) draw(0)
  }

  // Layered travelling waveform — an EKG-ish "flow line" across the hero.
  const draw = (t: number) => {
    ctx.clearRect(0, 0, width, height)
    const mid = height * 0.62
    const layers = [
      { amp: height * 0.16, k: 0.0075, speed: 0.0012, alpha: 0.9, w: 2 },
      { amp: height * 0.1, k: 0.013, speed: -0.0018, alpha: 0.35, w: 1.5 },
      { amp: height * 0.05, k: 0.022, speed: 0.0026, alpha: 0.18, w: 1 },
    ]
    for (const l of layers) {
      ctx.beginPath()
      for (let x = 0; x <= width; x += 4) {
        const env = Math.sin((x / width) * Math.PI) // fade at both edges
        const y =
          mid +
          Math.sin(x * l.k + t * l.speed) * l.amp * env +
          Math.sin(x * l.k * 2.3 + t * l.speed * 1.7) * l.amp * 0.3 * env
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.strokeStyle = `rgba(204, 255, 51, ${l.alpha * (reduce ? 0.5 : 1)})`
      ctx.lineWidth = l.w
      ctx.shadowColor = 'rgba(204, 255, 51, 0.55)'
      ctx.shadowBlur = l.w === 2 ? 12 : 0
      ctx.stroke()
      ctx.shadowBlur = 0
    }
  }

  const loop = (t: number) => {
    draw(t)
    raf = requestAnimationFrame(loop)
  }

  resize()
  window.addEventListener('resize', resize)
  cleanupResize = () => window.removeEventListener('resize', resize)
  if (!reduce) raf = requestAnimationFrame(loop)
})

onBeforeUnmount(() => {
  document.documentElement.classList.remove('flowstate-active')
  if (raf) cancelAnimationFrame(raf)
  if (cleanupResize) cleanupResize()
})
</script>

<style scoped>
.fs {
  background: var(--ink);
  color: var(--paper);
  font-family: 'Hanken Grotesk', system-ui, sans-serif;
  min-height: 100vh;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

.fs *,
.fs *::before,
.fs *::after {
  box-sizing: border-box;
}

.fs a {
  color: inherit;
  text-decoration: none;
}

/* ---------- shared button ---------- */
.fs-btn {
  --pad: 0 26px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 52px;
  padding: var(--pad);
  border-radius: 999px;
  font-family: 'Hanken Grotesk', sans-serif;
  font-weight: 600;
  font-size: 16px;
  letter-spacing: -0.01em;
  cursor: pointer;
  border: 1px solid transparent;
  transition:
    transform 0.16s ease,
    background-color 0.16s ease,
    border-color 0.16s ease,
    color 0.16s ease;
}
.fs-btn--sm {
  height: 40px;
  font-size: 14px;
  padding: 0 18px;
}
.fs-btn--block {
  width: 100%;
}
.fs-btn--solid {
  background: var(--volt);
  color: #0a0d07;
}
.fs-btn--solid:hover {
  background: #d8ff5c;
  transform: translateY(-1px);
}
.fs-btn--solid:active {
  background: var(--volt-deep);
  transform: translateY(0);
}
.fs-btn--ghost {
  background: transparent;
  color: var(--paper);
  border-color: var(--line);
}
.fs-btn--ghost:hover {
  border-color: var(--volt);
  color: var(--volt);
  transform: translateY(-1px);
}
.fs-btn .fs-arrow {
  transition: transform 0.16s ease;
}
.fs-btn--ghost:hover .fs-arrow {
  transform: translateX(3px);
}
.fs-btn:focus-visible {
  outline: 2px solid var(--volt);
  outline-offset: 3px;
}

/* ---------- brand mark ---------- */
.fs-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.fs-mark {
  width: 14px;
  height: 14px;
  border-radius: 4px;
  background: var(--volt);
  box-shadow: 0 0 14px var(--volt-glow);
  transform: rotate(45deg);
}
.fs-wordmark {
  font-family: 'Anton', sans-serif;
  font-size: 20px;
  letter-spacing: 0.06em;
  color: var(--paper);
}

/* ---------- nav ---------- */
.fs-nav {
  position: sticky;
  top: 0;
  z-index: 50;
  background: color-mix(in srgb, var(--ink) 82%, transparent);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--line-soft);
}
.fs-nav-inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 16px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}
.fs-links {
  display: flex;
  gap: 30px;
  font-size: 15px;
  color: var(--muted);
}
.fs-links a {
  transition: color 0.15s ease;
}
.fs-links a:hover {
  color: var(--paper);
}
.fs-nav-cta {
  display: flex;
  align-items: center;
  gap: 18px;
}
.fs-login {
  font-size: 15px;
  color: var(--muted);
  transition: color 0.15s ease;
}
.fs-login:hover {
  color: var(--paper);
}

/* ---------- hero ---------- */
.fs-hero {
  position: relative;
  max-width: 1180px;
  margin: 0 auto;
  padding: 96px 28px 104px;
  overflow: hidden;
}
.fs-wave {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: 0.9;
  mask-image: linear-gradient(to bottom, transparent, #000 30%, #000 78%, transparent);
}
.fs-hero-inner {
  position: relative;
  z-index: 1;
  max-width: 720px;
}
.fs-eyebrow {
  font-family: 'Plex Mono', monospace;
  font-weight: 500;
  font-size: 13px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--volt);
  margin: 0 0 26px;
  display: inline-flex;
  align-items: center;
}
.fs-eyebrow::before {
  content: '';
  width: 26px;
  height: 1px;
  background: var(--volt);
  margin-right: 14px;
  display: inline-block;
}
.fs-h1 {
  font-family: 'Anton', sans-serif;
  font-weight: 400;
  font-size: clamp(52px, 9vw, 108px);
  line-height: 0.92;
  letter-spacing: 0.005em;
  margin: 0;
  text-transform: uppercase;
  text-wrap: balance;
}
.fs-accent {
  color: var(--volt);
}
.fs-lede {
  margin: 30px 0 0;
  max-width: 46ch;
  font-size: clamp(17px, 2vw, 20px);
  line-height: 1.55;
  color: var(--muted);
}
.fs-cta-row {
  margin-top: 40px;
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}
.fs-telemetry {
  margin: 56px 0 0;
  display: flex;
  align-items: center;
  gap: 22px;
  flex-wrap: wrap;
}
.fs-stat {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.fs-stat dt {
  font-family: 'Plex Mono', monospace;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-dim);
}
.fs-stat dd {
  margin: 0;
  font-family: 'Anton', sans-serif;
  font-size: 30px;
  line-height: 1;
  color: var(--paper);
  display: flex;
  align-items: baseline;
  gap: 6px;
}
.fs-unit {
  font-family: 'Plex Mono', monospace;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}
.fs-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--volt);
  opacity: 0.6;
}

/* ---------- sections ---------- */
.fs-section {
  max-width: 1180px;
  margin: 0 auto;
  padding: 92px 28px;
  border-top: 1px solid var(--line-soft);
}
.fs-section-head {
  margin-bottom: 52px;
}
.fs-kicker {
  font-family: 'Plex Mono', monospace;
  font-weight: 500;
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--volt);
  margin: 0 0 16px;
}
.fs-h2 {
  font-family: 'Anton', sans-serif;
  font-weight: 400;
  font-size: clamp(34px, 5vw, 56px);
  line-height: 1.0;
  letter-spacing: 0.01em;
  text-transform: uppercase;
  margin: 0;
  max-width: 18ch;
  text-wrap: balance;
}

/* ---------- features ---------- */
.fs-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
.fs-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 30px 28px 34px;
  transition:
    transform 0.18s ease,
    border-color 0.18s ease,
    background-color 0.18s ease;
}
.fs-card:hover {
  transform: translateY(-4px);
  border-color: var(--volt);
  background: var(--surface-2);
}
.fs-card-glyph {
  width: 44px;
  height: 44px;
  color: var(--volt);
  margin-bottom: 26px;
}
.fs-card-glyph :deep(svg) {
  width: 100%;
  height: 100%;
}
.fs-card-tag {
  font-family: 'Plex Mono', monospace;
  font-weight: 600;
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
  margin: 0 0 12px;
}
.fs-card-title {
  font-family: 'Hanken Grotesk', sans-serif;
  font-weight: 700;
  font-size: 22px;
  line-height: 1.15;
  letter-spacing: -0.01em;
  margin: 0 0 12px;
}
.fs-card-body {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.6;
  color: var(--muted);
}

/* ---------- pricing ---------- */
.fs-toggle {
  display: inline-flex;
  padding: 4px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  margin-bottom: 40px;
}
.fs-toggle-opt {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 22px;
  border: none;
  background: transparent;
  border-radius: 999px;
  font-family: 'Hanken Grotesk', sans-serif;
  font-weight: 600;
  font-size: 14px;
  color: var(--muted);
  cursor: pointer;
  transition:
    background-color 0.18s ease,
    color 0.18s ease;
}
.fs-toggle-opt.is-active {
  background: var(--volt);
  color: #0a0d07;
}
.fs-toggle-opt:focus-visible {
  outline: 2px solid var(--volt);
  outline-offset: 3px;
}
.fs-save {
  font-family: 'Plex Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  padding: 2px 6px;
  border-radius: 5px;
  background: rgba(10, 13, 7, 0.18);
}
.fs-toggle-opt:not(.is-active) .fs-save {
  background: var(--volt-glow);
  color: var(--volt);
}

.fs-price-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  align-items: start;
}
.fs-tier {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 32px 28px 34px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.fs-tier--featured {
  border-color: var(--volt);
  background: linear-gradient(180deg, rgba(204, 255, 51, 0.07), transparent 42%), var(--surface-2);
  box-shadow: 0 0 0 1px var(--volt) inset, 0 24px 60px -30px var(--volt-glow);
}
.fs-tier-top {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.fs-tier-nameline {
  display: flex;
  align-items: center;
  gap: 12px;
}
.fs-tier-name {
  font-family: 'Anton', sans-serif;
  font-weight: 400;
  font-size: 26px;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  margin: 0;
}
.fs-tier-badge {
  font-family: 'Plex Mono', monospace;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #0a0d07;
  background: var(--volt);
  padding: 4px 9px;
  border-radius: 6px;
}
.fs-tier-tagline {
  margin: 0;
  font-size: 14.5px;
  color: var(--muted);
}
.fs-tier-price {
  display: flex;
  align-items: baseline;
  gap: 2px;
  font-family: 'Anton', sans-serif;
  color: var(--paper);
}
.fs-currency {
  font-size: 26px;
  color: var(--muted);
  align-self: flex-start;
  margin-top: 6px;
}
.fs-amount {
  font-size: 68px;
  line-height: 0.9;
  font-variant-numeric: tabular-nums;
}
.fs-cadence {
  font-family: 'Plex Mono', monospace;
  font-size: 14px;
  letter-spacing: 0.04em;
  color: var(--muted);
  margin-left: 6px;
}
.fs-tier-billing {
  margin: -10px 0 0;
  font-family: 'Plex Mono', monospace;
  font-size: 12px;
  letter-spacing: 0.03em;
  color: var(--muted-dim);
}
.fs-tier-list {
  list-style: none;
  margin: 6px 0 0;
  padding: 22px 0 0;
  border-top: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  gap: 13px;
  font-size: 15px;
  color: var(--paper);
}
.fs-tier-list li {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  line-height: 1.4;
}
.fs-check {
  flex: none;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  border-radius: 5px;
  background: var(--volt-glow);
  position: relative;
}
.fs-check::after {
  content: '';
  position: absolute;
  left: 5px;
  top: 2px;
  width: 4px;
  height: 8px;
  border: solid var(--volt);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

/* ---------- footer ---------- */
.fs-footer {
  max-width: 1180px;
  margin: 0 auto;
  padding: 64px 28px 40px;
  border-top: 1px solid var(--line-soft);
}
.fs-footer-inner {
  display: flex;
  justify-content: space-between;
  gap: 32px;
  flex-wrap: wrap;
  padding-bottom: 40px;
  border-bottom: 1px solid var(--line-soft);
}
.fs-footer-tag {
  margin: 16px 0 0;
  font-size: 15px;
  color: var(--muted);
  max-width: 30ch;
}
.fs-footer-links {
  display: flex;
  gap: 28px;
  flex-wrap: wrap;
  font-size: 15px;
  color: var(--muted);
  height: fit-content;
}
.fs-footer-links a:hover {
  color: var(--paper);
}
.fs-footer-base {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 26px;
  font-family: 'Plex Mono', monospace;
  font-size: 12px;
  letter-spacing: 0.04em;
  color: var(--muted-dim);
}
.fs-footer-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.fs-live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--volt);
  box-shadow: 0 0 8px var(--volt);
}

/* ---------- responsive ---------- */
@media (max-width: 860px) {
  .fs-grid,
  .fs-price-grid {
    grid-template-columns: 1fr;
  }
  .fs-links {
    display: none;
  }
  .fs-tier--featured {
    order: -1;
  }
}
@media (max-width: 520px) {
  .fs-login {
    display: none;
  }
  .fs-hero {
    padding-top: 64px;
  }
  .fs-telemetry {
    gap: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fs-btn,
  .fs-card,
  .fs-arrow {
    transition: none;
  }
}
</style>

