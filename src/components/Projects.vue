<template>
  <section id="projects" class="py-20 px-4 relative">
    <div class="max-w-6xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold gradient-text neon-glow mb-4">
          Featured Projects
        </h2>
        <p class="text-gray-400 text-lg">
          Building solutions that make a difference
        </p>
      </div>

      <!-- Projects Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <!-- Project: Village Admin System -->
        <div class="glass-card p-6 md:p-8 hover:scale-105 transition-all duration-500 animate-float group cursor-pointer">
          <!-- Tag -->
          <div class="flex items-center gap-2 mb-4 flex-wrap">
            <span class="px-3 py-1 bg-neon-cyan/20 text-neon-cyan rounded-full text-sm font-semibold border border-neon-cyan/30">
              Public Service
            </span>
            <span class="px-3 py-1 bg-neon-purple/20 text-neon-purple rounded-full text-sm font-semibold border border-neon-purple/30">
              E-Government
            </span>
          </div>

          <!-- Company/Role Badge -->
          <div class="mb-4 inline-block">
            <div class="px-4 py-2 bg-gradient-to-r from-neon-cyan/10 to-neon-purple/10 rounded-lg border border-neon-cyan/30">
              <p class="text-xs text-gray-400 mb-1">Developed at</p>
              <p class="text-sm font-bold text-white">CV. DIGITAL SOLUTION DEVELOPER</p>
            </div>
          </div>

          <!-- Icon -->
          <div class="w-16 h-16 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-pink flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-500">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
            </svg>
          </div>

          <!-- Title -->
          <h3 class="text-2xl md:text-3xl font-bold mb-4 text-white group-hover:text-neon-cyan transition-colors duration-300">
            Village Administration System
          </h3>
          <p class="text-sm text-gray-400 mb-4">E-Government Solution</p>

          <!-- Application Screenshots Carousel -->
          <div 
            class="mb-6 rounded-xl overflow-hidden border border-white/10 bg-white/5 p-2 group-hover:border-neon-cyan/50 transition-all duration-500 relative"
            @mouseenter="stopAutoPlay"
            @mouseleave="startAutoPlay"
          >
            <!-- Carousel Container -->
            <div class="relative overflow-hidden rounded-lg aspect-video">
              <!-- Images -->
              <div 
                v-for="(image, index) in projectImages" 
                :key="index" 
                class="absolute inset-0 transition-opacity duration-500"
                :class="currentSlide === index ? 'opacity-100 z-10' : 'opacity-0 z-0'"
              >
                <img 
                  :src="image.src" 
                  :alt="image.alt" 
                  loading="lazy" 
                  class="w-full h-full object-cover rounded-lg"
                />
              </div>

              <!-- Navigation Buttons -->
              <button 
                @click="prevSlide"
                class="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 backdrop-blur-sm border border-white/20 z-20"
                aria-label="Previous image"
              >
                <svg class="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                </svg>
              </button>
              <button 
                @click="nextSlide"
                class="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 backdrop-blur-sm border border-white/20 z-20"
                aria-label="Next image"
              >
                <svg class="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>

            <!-- Dots Indicator -->
            <div class="flex justify-center gap-2 mt-3">
              <button
                v-for="(image, index) in projectImages"
                :key="index"
                @click="goToSlide(index)"
                :class="[
                  'w-2 h-2 rounded-full transition-all duration-300',
                  currentSlide === index 
                    ? 'bg-neon-cyan w-6' 
                    : 'bg-white/30 hover:bg-white/50'
                ]"
                :aria-label="`Go to image ${index + 1}`"
              ></button>
            </div>
          </div>

          <!-- Description -->
          <p class="text-gray-300 leading-relaxed mb-6">
            Digitalized village services. Features <span class="text-neon-purple font-semibold">automated letter generation</span>, 
            population data management, and public dashboards. Streamlining administrative processes for efficient public service delivery.
          </p>

          <!-- Tech Stack -->
          <div class="flex flex-wrap gap-2">
            <span class="px-3 py-1 bg-white/5 text-gray-300 rounded-lg text-xs border border-white/10">Laravel</span>
            <span class="px-3 py-1 bg-white/5 text-gray-300 rounded-lg text-xs border border-white/10">Vue.js</span>
            <span class="px-3 py-1 bg-white/5 text-gray-300 rounded-lg text-xs border border-white/10">Tailwind CSS</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// Carousel state
const currentSlide = ref(0)
let autoPlayInterval = null

// Project images - ganti dengan path gambar Anda
const projectImages = ref([
  {
    src: '/images/village-admin-screenshot.webp',
    alt: 'Village Administration Dashboard'
  },
  {
    src: '/images/village-admin-utama.webp',
    alt: 'Population Management Interface'
  },
  {
    src: '/images/anjungan-login.webp',
    alt: 'Letter Generation System'
  }
])

// Navigation functions
const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % projectImages.value.length
}

const prevSlide = () => {
  currentSlide.value = currentSlide.value === 0 
    ? projectImages.value.length - 1 
    : currentSlide.value - 1
}

const goToSlide = (index) => {
  currentSlide.value = index
}

// Auto-play functions
const startAutoPlay = () => {
  autoPlayInterval = setInterval(() => {
    nextSlide()
  }, 3000) // Ganti slide setiap 3 detik
}

const stopAutoPlay = () => {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval)
    autoPlayInterval = null
  }
}

// Lifecycle hooks
onMounted(() => {
  startAutoPlay()
})

onUnmounted(() => {
  stopAutoPlay()
})
</script>
