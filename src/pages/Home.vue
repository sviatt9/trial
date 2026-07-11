<template>
  <div class="site">
    <!-- ===================== NAV ===================== -->
    <header class="nav" :class="{ 'nav--scrolled': scrolled }">
      <div class="nav__inner">
        <a href="#top" class="brand">
          <span class="brand__mark">✦</span>
          <span class="brand__word">AURELIA<em>ESTATES</em></span>
        </a>
        <nav class="nav__links">
          <a href="#collection">Collection</a>
          <a href="#voices">Voices</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="#contact" class="btn btn--ghost nav__cta">Private Viewing</a>
      </div>
    </header>

    <!-- ===================== HERO ===================== -->
    <section id="top" class="hero">
      <div class="hero__media" aria-hidden="true"></div>
      <div class="hero__scrim" aria-hidden="true"></div>

      <div class="hero__content">
        <p class="eyebrow eyebrow--light">
          <span class="rule"></span> Curated residences · Est. 1998
        </p>
        <h1 class="hero__title">
          Where architecture<br />
          becomes <em>legacy.</em>
        </h1>
        <p class="hero__lede">
          An invitation-only portfolio of the world's most exceptional homes —
          acquired, appraised and delivered with absolute discretion.
        </p>
        <div class="hero__actions">
          <a href="#collection" class="btn btn--gold">View the Collection</a>
          <a href="#contact" class="btn btn--outline">Arrange a Consultation</a>
        </div>
      </div>

      <div class="hero__meta">
        <div class="stat">
          <span class="stat__num">$4.2B</span>
          <span class="stat__label">In closed acquisitions</span>
        </div>
        <div class="stat">
          <span class="stat__num">27</span>
          <span class="stat__label">Global markets</span>
        </div>
        <div class="stat">
          <span class="stat__num">140+</span>
          <span class="stat__label">Signature residences</span>
        </div>
      </div>
    </section>

    <!-- ===================== COLLECTION ===================== -->
    <section id="collection" class="collection">
      <div class="section-head">
        <p class="eyebrow"><span class="rule"></span> The Collection</p>
        <h2 class="section-title">
          A selection reserved<br />for the discerning few.
        </h2>
        <p class="section-sub">
          Each residence is hand-chosen for its provenance, its craft and the
          quiet confidence of its address.
        </p>
      </div>

      <div class="grid">
        <article
          v-for="(p, i) in properties"
          :key="p.name"
          class="card"
          :class="{ 'card--wide': i === 0 }"
        >
          <div class="card__media">
            <div class="card__img" :style="{ backgroundImage: `url(${p.img})` }"></div>
            <span class="card__tag">{{ p.tag }}</span>
          </div>
          <div class="card__body">
            <div class="card__row">
              <h3 class="card__name">{{ p.name }}</h3>
              <span class="card__price">{{ p.price }}</span>
            </div>
            <p class="card__loc">{{ p.location }}</p>
            <ul class="card__specs">
              <li>{{ p.beds }} Bed</li>
              <li>{{ p.baths }} Bath</li>
              <li>{{ p.area }}</li>
            </ul>
            <a href="#contact" class="card__link">Enquire <span>→</span></a>
          </div>
        </article>
      </div>
    </section>

    <!-- ===================== TESTIMONIALS ===================== -->
    <section id="voices" class="voices">
      <div class="section-head section-head--center">
        <p class="eyebrow eyebrow--center"><span class="rule"></span> In Their Words</p>
        <h2 class="section-title">Trusted with the extraordinary.</h2>
      </div>

      <div class="voices__grid">
        <figure v-for="t in testimonials" :key="t.name" class="quote">
          <span class="quote__mark">&ldquo;</span>
          <blockquote>{{ t.text }}</blockquote>
          <figcaption>
            <span class="quote__name">{{ t.name }}</span>
            <span class="quote__role">{{ t.role }}</span>
          </figcaption>
        </figure>
      </div>
    </section>

    <!-- ===================== CONTACT ===================== -->
    <section id="contact" class="contact">
      <div class="contact__inner">
        <div class="contact__intro">
          <p class="eyebrow eyebrow--light"><span class="rule"></span> Contact Us</p>
          <h2 class="section-title section-title--light">
            Begin a<br />private conversation.
          </h2>
          <p class="contact__sub">
            Share a few details and a senior advisor will reach out within one
            business day — with complete confidentiality.
          </p>
          <ul class="contact__details">
            <li><span>Private line</span> +1 (212) 555 0198</li>
            <li><span>Correspondence</span> concierge@aureliaestates.com</li>
            <li><span>Atelier</span> 9 Rue Saint-Honoré, Paris · New York · Dubai</li>
          </ul>
        </div>

        <form class="form" @submit.prevent="submit">
          <div class="form__row">
            <label class="field">
              <span>Full name</span>
              <input v-model="lead.name" type="text" placeholder="Your name" required />
            </label>
            <label class="field">
              <span>Email</span>
              <input v-model="lead.email" type="email" placeholder="you@email.com" required />
            </label>
          </div>
          <label class="field">
            <span>Interest</span>
            <select v-model="lead.interest">
              <option>Acquiring a residence</option>
              <option>Selling a property</option>
              <option>Private portfolio advisory</option>
            </select>
          </label>
          <label class="field">
            <span>Message</span>
            <textarea v-model="lead.message" rows="4" placeholder="Tell us what you're looking for…"></textarea>
          </label>
          <button type="submit" class="btn btn--gold btn--block">
            {{ sent ? 'Received — thank you ✦' : 'Request a Consultation' }}
          </button>
        </form>
      </div>
    </section>

    <!-- ===================== FOOTER ===================== -->
    <footer class="foot">
      <div class="foot__inner">
        <span class="brand__word brand__word--foot">AURELIA<em>ESTATES</em></span>
        <p>© {{ year }} Aurelia Estates. A private residential atelier.</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, reactive, ref } from 'vue'

const year = new Date().getFullYear()
const scrolled = ref(false)
const sent = ref(false)

const lead = reactive({
  name: '',
  email: '',
  interest: 'Acquiring a residence',
  message: '',
})

function submit() {
  sent.value = true
  setTimeout(() => (sent.value = false), 4000)
}

function onScroll() {
  scrolled.value = window.scrollY > 24
}
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))

const properties = [
  {
    name: 'Villa Lumière',
    location: 'Cap Ferrat, Côte d’Azur',
    price: '€38,500,000',
    beds: 7,
    baths: 9,
    area: '1,240 m²',
    tag: 'Signature',
    img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80',
  },
  {
    name: 'The Onyx Penthouse',
    location: 'Tribeca, New York',
    price: '$24,900,000',
    beds: 4,
    baths: 5,
    area: '620 m²',
    tag: 'New',
    img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Casa Serena',
    location: 'Marbella, Andalucía',
    price: '€12,750,000',
    beds: 6,
    baths: 7,
    area: '910 m²',
    tag: 'Exclusive',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Maison Verte',
    location: 'Île Saint-Louis, Paris',
    price: '€18,200,000',
    beds: 5,
    baths: 6,
    area: '480 m²',
    tag: 'Heritage',
    img: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80',
  },
]

const testimonials = [
  {
    text: 'They understood what I could not put into words — and found a home that felt inevitable. The process was seamless, private and utterly without pressure.',
    name: 'Eleanor V.',
    role: 'Private collector · London',
  },
  {
    text: 'A level of discretion and taste I had not encountered before. Every property presented was worthy of the visit. Nothing was left to chance.',
    name: 'Marc-Antoine D.',
    role: 'Managing partner · Geneva',
  },
  {
    text: 'From first conversation to the keys in hand, it felt like being cared for by people who genuinely love architecture. An extraordinary standard.',
    name: 'Priya & James R.',
    role: 'Acquired in Marbella',
  },
]
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500&display=swap');

/* ---------- tokens ---------- */
.site {
  --ink: #16130f;
  --ink-soft: #4b463f;
  --paper: #f6f4ef;
  --paper-2: #efece5;
  --line: #e0dccf;
  --gold: #b08d4f;
  --gold-bright: #c9a86a;
  --serif: 'Cormorant Garamond', Georgia, serif;
  --sans: 'Jost', system-ui, sans-serif;

  background: var(--paper);
  color: var(--ink);
  font-family: var(--sans);
  font-weight: 300;
  letter-spacing: 0.02em;
  overflow-x: hidden;
}

.site :is(h1, h2, h3) {
  font-family: var(--serif);
  font-weight: 500;
  letter-spacing: 0.005em;
}
.site em {
  font-style: italic;
}

/* ---------- shared bits ---------- */
.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  font-family: var(--sans);
  font-size: 0.72rem;
  font-weight: 400;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: var(--gold);
  margin: 0 0 26px;
}
.eyebrow--light { color: var(--gold-bright); }
.eyebrow--center { justify-content: center; }
.rule {
  width: 42px;
  height: 1px;
  background: currentColor;
  opacity: 0.6;
  display: inline-block;
}

.section-title {
  font-size: clamp(2.1rem, 4.4vw, 3.6rem);
  line-height: 1.06;
  margin: 0;
}
.section-title--light { color: #f4f1ea; }

.section-head { max-width: 720px; margin: 0 auto 64px; padding: 0; }
.section-head--center { text-align: center; }
.section-sub, .contact__sub {
  color: var(--ink-soft);
  font-size: 1.02rem;
  line-height: 1.7;
  margin: 22px 0 0;
  max-width: 46ch;
}

/* ---------- buttons ---------- */
.btn {
  --pad: 15px 30px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--pad);
  font-family: var(--sans);
  font-size: 0.74rem;
  font-weight: 400;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.35s ease;
}
.btn--gold {
  background: var(--gold);
  color: #fff;
  border-color: var(--gold);
}
.btn--gold:hover { background: var(--ink); border-color: var(--ink); }
.btn--outline {
  background: transparent;
  color: #f4f1ea;
  border-color: rgba(255, 255, 255, 0.4);
}
.btn--outline:hover { border-color: var(--gold-bright); color: var(--gold-bright); }
.btn--ghost {
  background: transparent;
  color: inherit;
  border-color: currentColor;
  padding: 11px 22px;
}
.btn--ghost:hover { background: var(--ink); color: #fff; border-color: var(--ink); }
.btn--block { width: 100%; padding: 17px; }

/* ---------- nav ---------- */
.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 40;
  transition: all 0.4s ease;
  color: #f4f1ea;
}
.nav--scrolled {
  background: rgba(246, 244, 239, 0.9);
  backdrop-filter: blur(14px);
  color: var(--ink);
  border-bottom: 1px solid var(--line);
}
.nav__inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 22px 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.brand { display: inline-flex; align-items: center; gap: 12px; text-decoration: none; color: inherit; }
.brand__mark { color: var(--gold-bright); font-size: 0.9rem; }
.brand__word {
  font-family: var(--serif);
  font-size: 1.35rem;
  font-weight: 600;
  letter-spacing: 0.08em;
}
.brand__word em { font-style: normal; font-weight: 400; letter-spacing: 0.28em; margin-left: 6px; font-size: 0.7em; opacity: 0.8; }
.nav__links { display: flex; gap: 40px; }
.nav__links a {
  color: inherit;
  text-decoration: none;
  font-size: 0.78rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  opacity: 0.85;
  transition: opacity 0.3s, color 0.3s;
}
.nav__links a:hover { opacity: 1; color: var(--gold-bright); }
.nav--scrolled .nav__links a:hover { color: var(--gold); }

/* ---------- hero ---------- */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 160px 40px 60px;
  max-width: 1280px;
  margin: 0 auto;
  color: #f4f1ea;
}
.hero__media {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100vw;
  left: 50%;
  transform: translateX(-50%);
  background-color: #1a1712;
  background-image:
    radial-gradient(120% 120% at 70% 20%, rgba(60, 50, 36, 0.55), rgba(12, 10, 8, 0) 55%),
    url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80');
  background-size: cover;
  background-position: center;
}
.hero__scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100vw;
  left: 50%;
  transform: translateX(-50%);
  background:
    linear-gradient(105deg, rgba(12, 10, 8, 0.82) 0%, rgba(12, 10, 8, 0.5) 45%, rgba(12, 10, 8, 0.2) 100%),
    linear-gradient(0deg, rgba(12, 10, 8, 0.55), rgba(12, 10, 8, 0));
}
.hero__content { max-width: 760px; position: relative; z-index: 2; }
.hero__title {
  font-size: clamp(3rem, 8vw, 6.4rem);
  line-height: 0.98;
  margin: 0;
  font-weight: 500;
}
.hero__title em { color: var(--gold-bright); }
.hero__lede {
  max-width: 46ch;
  margin: 32px 0 44px;
  font-size: 1.12rem;
  line-height: 1.7;
  color: rgba(244, 241, 234, 0.85);
}
.hero__actions { display: flex; flex-wrap: wrap; gap: 16px; }
.hero__meta {
  position: relative;
  z-index: 2;
  margin-top: auto;
  padding-top: 56px;
  display: flex;
  flex-wrap: wrap;
  gap: 56px;
}
.stat { display: flex; flex-direction: column; gap: 6px; }
.stat__num { font-family: var(--serif); font-size: 2.2rem; font-weight: 500; color: #fff; }
.stat__label { font-size: 0.72rem; letter-spacing: 0.22em; text-transform: uppercase; color: rgba(244, 241, 234, 0.6); }

/* ---------- collection ---------- */
.collection { max-width: 1280px; margin: 0 auto; padding: 130px 40px; }
.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;
}
.card {
  background: #fff;
  border: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  transition: transform 0.5s ease, box-shadow 0.5s ease;
}
.card:hover { transform: translateY(-6px); box-shadow: 0 30px 60px -30px rgba(22, 19, 15, 0.35); }
.card--wide { grid-column: 1 / -1; flex-direction: row; }
.card__media { position: relative; overflow: hidden; }
.card--wide .card__media { flex: 1.3; min-height: 460px; }
.card__img {
  width: 100%;
  height: 100%;
  min-height: 300px;
  background-color: #ded9cd;
  background-size: cover;
  background-position: center;
  transition: transform 0.9s ease;
}
.card:hover .card__img { transform: scale(1.05); }
.card__tag {
  position: absolute;
  top: 20px;
  left: 20px;
  background: rgba(22, 19, 15, 0.72);
  color: var(--gold-bright);
  font-size: 0.64rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  padding: 8px 14px;
  backdrop-filter: blur(4px);
}
.card__body {
  padding: 34px 34px 30px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  flex: 1;
}
.card--wide .card__body { justify-content: center; padding: 54px; }
.card__row { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; }
.card__name { font-size: 1.7rem; margin: 0; }
.card--wide .card__name { font-size: 2.4rem; }
.card__price { font-family: var(--serif); font-size: 1.15rem; color: var(--gold); white-space: nowrap; }
.card__loc { color: var(--ink-soft); font-size: 0.9rem; letter-spacing: 0.1em; margin: 0; }
.card__specs {
  display: flex;
  gap: 22px;
  list-style: none;
  padding: 16px 0 0;
  margin: 6px 0 0;
  border-top: 1px solid var(--line);
  font-size: 0.8rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-soft);
}
.card__link {
  margin-top: auto;
  padding-top: 18px;
  text-decoration: none;
  color: var(--ink);
  font-size: 0.74rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  display: inline-flex;
  gap: 10px;
  align-items: center;
}
.card__link span { color: var(--gold); transition: transform 0.3s; }
.card__link:hover span { transform: translateX(6px); }

/* ---------- testimonials ---------- */
.voices { background: var(--paper-2); border-block: 1px solid var(--line); padding: 130px 40px; }
.voices__grid {
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}
.quote {
  background: var(--paper);
  border: 1px solid var(--line);
  padding: 48px 40px 40px;
  margin: 0;
  position: relative;
  display: flex;
  flex-direction: column;
}
.quote__mark {
  font-family: var(--serif);
  font-size: 4.5rem;
  line-height: 0.5;
  color: var(--gold);
  opacity: 0.35;
  height: 30px;
}
.quote blockquote {
  font-family: var(--serif);
  font-size: 1.32rem;
  line-height: 1.5;
  font-style: italic;
  margin: 18px 0 30px;
  color: var(--ink);
}
.quote figcaption { display: flex; flex-direction: column; gap: 4px; margin-top: auto; }
.quote__name { font-size: 0.82rem; letter-spacing: 0.16em; text-transform: uppercase; }
.quote__role { font-size: 0.78rem; color: var(--gold); letter-spacing: 0.08em; }

/* ---------- contact ---------- */
.contact { background: var(--ink); color: #f4f1ea; padding: 130px 40px; }
.contact__inner {
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 90px;
  align-items: start;
}
.contact__details { list-style: none; padding: 0; margin: 44px 0 0; display: flex; flex-direction: column; gap: 22px; }
.contact__details li {
  font-size: 1rem;
  color: rgba(244, 241, 234, 0.9);
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.contact__details span {
  font-size: 0.68rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--gold-bright);
}
.form { display: flex; flex-direction: column; gap: 22px; }
.form__row { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
.field { display: flex; flex-direction: column; gap: 10px; }
.field span { font-size: 0.68rem; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(244, 241, 234, 0.6); }
.field input, .field select, .field textarea {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #f4f1ea;
  padding: 15px 16px;
  font-family: var(--sans);
  font-size: 0.95rem;
  font-weight: 300;
  letter-spacing: 0.02em;
  transition: border-color 0.3s;
}
.field textarea { resize: vertical; }
.field input:focus, .field select:focus, .field textarea:focus { outline: none; border-color: var(--gold-bright); }
.field input::placeholder, .field textarea::placeholder { color: rgba(244, 241, 234, 0.35); }
.field select option { background: var(--ink); }

/* ---------- footer ---------- */
.foot { background: var(--ink); border-top: 1px solid rgba(255, 255, 255, 0.08); color: rgba(244, 241, 234, 0.6); }
.foot__inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}
.brand__word--foot { color: #f4f1ea; font-size: 1.1rem; }
.foot__inner p { margin: 0; font-size: 0.8rem; letter-spacing: 0.06em; }

/* ---------- responsive ---------- */
@media (max-width: 900px) {
  .nav__links { display: none; }
  .card--wide { flex-direction: column; }
  .card--wide .card__media { min-height: 320px; }
  .grid { grid-template-columns: 1fr; }
  .voices__grid { grid-template-columns: 1fr; }
  .contact__inner { grid-template-columns: 1fr; gap: 56px; }
}
@media (max-width: 560px) {
  .nav__inner, .hero, .collection, .voices, .contact, .foot__inner { padding-left: 22px; padding-right: 22px; }
  .hero__meta { gap: 32px; }
  .form__row { grid-template-columns: 1fr; }
  .card__row { flex-direction: column; gap: 6px; }
}
</style>
