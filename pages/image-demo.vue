<script setup lang="ts">
/**
 * Image-siden demonstrerer:
 * - <NuxtImg> – optimeret billede med @nuxt/image
 * - <NuxtPicture> – responsive billeder med multiple sources
 * - Automatisk format-konvertering (WebP/AVIF)
 * - Lazy loading, blur placeholder
 * - Responsive sizes
 * - Image providers (Cloudinary, Imgix, Unsplash etc.)
 */
useHead({ title: 'Nuxt 3 Demo – Billeder' })

const imageOptions = [
  { width: 400, height: 300, quality: 80,  format: 'webp',    label: 'WebP 400×300 q80' },
  { width: 800, height: 600, quality: 60,  format: 'webp',    label: 'WebP 800×600 q60' },
  { width: 200, height: 200, quality: 90,  format: 'jpeg',    label: 'JPEG 200×200 q90' },
  { width: 400, height: 300, quality: 80,  format: 'avif',    label: 'AVIF 400×300 q80' },
]

const selectedOpt = ref(0)
</script>

<template>
  <div>
    <h1 class="page-title">Billede-optimering</h1>
    <p class="page-subtitle">
      <code>@nuxt/image</code> optimerer billeder automatisk: WebP/AVIF konvertering, lazy loading, responsive sizes.
    </p>

    <!-- NuxtImg grundeksempel -->
    <section class="section">
      <h2 class="section-title">🖼️ &lt;NuxtImg&gt; – optimeret billedkomponent</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Live optimering</div>
          <div class="img-options">
            <button
              v-for="(opt, i) in imageOptions"
              :key="i"
              :class="`btn btn-${selectedOpt === i ? 'primary' : 'ghost'}`"
              style="font-size:.75rem;padding:.25rem .6rem;"
              @click="selectedOpt = i"
            >{{ opt.label }}</button>
          </div>
          <div class="img-container">
            <NuxtImg
              src="https://picsum.photos/800/600"
              :width="imageOptions[selectedOpt].width"
              :height="imageOptions[selectedOpt].height"
              :quality="imageOptions[selectedOpt].quality"
              :format="imageOptions[selectedOpt].format"
              loading="lazy"
              placeholder
              style="border-radius:var(--radius-sm);width:100%;height:auto;"
              alt="Demo billede"
            />
          </div>
          <p class="card-desc" style="margin-top:.5rem;">
            {{ imageOptions[selectedOpt].label }} – Nuxt genererer optimal URL automatisk.
          </p>
        </div>
        <CodeBlock
          label="&lt;NuxtImg&gt; – alle options"
          :code='`<span class=&quot;cmt&quot;>&lt;!-- Basis --&gt;</span>
<span class=&quot;tag&quot;>&lt;NuxtImg</span>
  <span class=&quot;attr&quot;>src</span>=<span class=&quot;str&quot;>&quot;/billede.jpg&quot;</span>
  <span class=&quot;attr&quot;>width</span>=<span class=&quot;str&quot;>&quot;800&quot;</span>
  <span class=&quot;attr&quot;>height</span>=<span class=&quot;str&quot;>&quot;600&quot;</span>
  <span class=&quot;attr&quot;>quality</span>=<span class=&quot;str&quot;>&quot;80&quot;</span>
  <span class=&quot;attr&quot;>format</span>=<span class=&quot;str&quot;>&quot;webp&quot;</span>       <span class=&quot;cmt&quot;>&lt;!-- eller avif --&gt;</span>
  <span class=&quot;attr&quot;>loading</span>=<span class=&quot;str&quot;>&quot;lazy&quot;</span>       <span class=&quot;cmt&quot;>&lt;!-- native lazy load --&gt;</span>
  <span class=&quot;attr&quot;>placeholder</span>              <span class=&quot;cmt&quot;>&lt;!-- blur placeholder --&gt;</span>
  <span class=&quot;attr&quot;>sizes</span>=<span class=&quot;str&quot;>&quot;sm:100vw md:50vw lg:400px&quot;</span>
  <span class=&quot;attr&quot;>alt</span>=<span class=&quot;str&quot;>&quot;Beskrivelse&quot;</span>
<span class=&quot;tag&quot;>/&gt;</span>

<span class=&quot;cmt&quot;>&lt;!-- Responsive med NuxtPicture --&gt;</span>
<span class=&quot;tag&quot;>&lt;NuxtPicture</span>
  <span class=&quot;attr&quot;>src</span>=<span class=&quot;str&quot;>&quot;/billede.jpg&quot;</span>
  <span class=&quot;attr&quot;>:imgAttrs</span>=<span class=&quot;str&quot;>&quot;{ class: \'rounded\' }&quot;</span>
<span class=&quot;tag&quot;>/&gt;</span>`'
        />
      </div>
    </section>

    <!-- NuxtPicture -->
    <section class="section">
      <h2 class="section-title">🖼️ &lt;NuxtPicture&gt; – &lt;picture&gt; element med sources</h2>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Responsive billede med multiple sources</div>
          <NuxtPicture
            src="https://picsum.photos/600/400?grayscale"
            :width="600"
            :height="400"
            loading="lazy"
            :imgAttrs="{ style: 'width:100%;height:auto;border-radius:var(--radius-sm);', alt: 'Responsive demo' }"
          />
        </div>
        <CodeBlock
          label="NuxtPicture → <picture> HTML"
          :code='`<span class=&quot;cmt&quot;>// NuxtPicture genererer:</span>
<span class=&quot;tag&quot;>&lt;picture&gt;</span>
  <span class=&quot;tag&quot;>&lt;source</span>
    <span class=&quot;attr&quot;>type</span>=<span class=&quot;str&quot;>&quot;image/avif&quot;</span>
    <span class=&quot;attr&quot;>srcset</span>=<span class=&quot;str&quot;>&quot;/_ipx/f_avif/img.jpg&quot;</span>
  <span class=&quot;tag&quot;>/&gt;</span>
  <span class=&quot;tag&quot;>&lt;source</span>
    <span class=&quot;attr&quot;>type</span>=<span class=&quot;str&quot;>&quot;image/webp&quot;</span>
    <span class=&quot;attr&quot;>srcset</span>=<span class=&quot;str&quot;>&quot;/_ipx/f_webp/img.jpg&quot;</span>
  <span class=&quot;tag&quot;>/&gt;</span>
  <span class=&quot;tag&quot;>&lt;img</span> <span class=&quot;attr&quot;>src</span>=<span class=&quot;str&quot;>&quot;/_ipx/f_jpeg/img.jpg&quot;</span> <span class=&quot;tag&quot;>/&gt;</span>
<span class=&quot;tag&quot;>&lt;/picture&gt;</span>

<span class=&quot;cmt&quot;>// Browser vælger bedste format automatisk</span>`'
        />
      </div>
    </section>

    <!-- Image providers -->
    <section class="section">
      <h2 class="section-title">☁️ Image Providers</h2>
      <div class="grid grid-3">
        <FeatureCard icon="🖼️" title="Lokal (IPX)" desc="Standard: billeder fra /public/ behandles lokalt med IPX (sharp)." badge="Standard" badge-type="green" />
        <FeatureCard icon="☁️" title="Cloudinary" desc="provider: 'cloudinary' – CDN-baseret optimering og transformationer." badge="CDN" badge-type="blue" />
        <FeatureCard icon="🖥️" title="Imgix / Vercel" desc="Tredjeparts providers med avancerede billedtransformationer." badge="Tredjeparty" badge-type="purple" />
        <FeatureCard icon="⚡" title="Twicpics" desc="Edge-baseret optimering. Automatisk crop og resize." badge="Edge" badge-type="orange" />
        <FeatureCard icon="🔧" title="Custom Provider" desc="Skriv din egen provider til ethvert billedbehandlingssystem." badge="Custom" badge-type="blue" />
        <FeatureCard icon="🗺️" title="nuxt.config" desc="image: { provider: 'cloudinary', cloudinary: { baseURL: '...' } }" badge="Config" badge-type="green" />
      </div>
    </section>
  </div>
</template>

<style scoped>
code {
  background: var(--color-surface-2);
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  font-size: 0.82rem;
  font-family: var(--font-mono);
}
.img-options { display: flex; gap: .4rem; flex-wrap: wrap; margin-bottom: .75rem; }
.img-container { background: var(--color-surface-2); border-radius: var(--radius-sm); overflow: hidden; }
</style>
