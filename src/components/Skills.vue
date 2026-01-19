<template>
  <section class="py-20 px-4 relative overflow-hidden">
    <div class="max-w-6xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold gradient-text neon-glow mb-4">
          Tech Stack
        </h2>
        <p class="text-gray-400 text-lg">
          Technologies I work with
        </p>
      </div>

      <!-- Floating Orbs Container -->
      <div class="relative min-h-[400px] md:min-h-[500px] flex items-center justify-center">
        <!-- Skill Orbs -->
        <div class="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
          <!-- Laravel -->
          <div class="floating-orb w-32 h-32 md:w-40 md:h-40 animate-float">
            <div class="text-center">
              <div class="text-4xl md:text-5xl mb-2">🔥</div>
              <div class="text-sm md:text-base font-semibold text-white">Laravel</div>
            </div>
          </div>

          <!-- Vue.js -->
          <div class="floating-orb w-32 h-32 md:w-40 md:h-40 animate-float-delayed">
            <div class="text-center">
              <div class="text-4xl md:text-5xl mb-2">💚</div>
              <div class="text-sm md:text-base font-semibold text-white">Vue.js</div>
            </div>
          </div>

          <!-- MySQL -->
          <div class="floating-orb w-32 h-32 md:w-40 md:h-40 animate-float-slow">
            <div class="text-center">
              <div class="text-4xl md:text-5xl mb-2">🐬</div>
              <div class="text-sm md:text-base font-semibold text-white">MySQL</div>
            </div>
          </div>

          <!-- Tailwind CSS -->
          <div class="floating-orb w-32 h-32 md:w-40 md:h-40 animate-float-delayed" style="animation-delay: 0.5s;">
            <div class="text-center">
              <div class="text-4xl md:text-5xl mb-2">🎨</div>
              <div class="text-sm md:text-base font-semibold text-white">Tailwind CSS</div>
            </div>
          </div>

          <!-- Express.js -->
          <div class="floating-orb w-32 h-32 md:w-40 md:h-40 animate-float" style="animation-delay: 1.5s;">
            <div class="text-center">
              <div class="text-4xl md:text-5xl mb-2">⚡</div>
              <div class="text-sm md:text-base font-semibold text-white">Express.js</div>
            </div>
          </div>

          <!-- REST API -->
          <div class="floating-orb w-32 h-32 md:w-40 md:h-40 animate-float-slow" style="animation-delay: 2.5s;">
            <div class="text-center">
              <div class="text-4xl md:text-5xl mb-2">🔌</div>
              <div class="text-sm md:text-base font-semibold text-white">REST API</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Additional Skills List -->
      <div class="mt-16 text-center">
        <div class="glass-card inline-block px-8 py-6">
          <p class="text-gray-400 mb-4">Also experienced with:</p>
          <div class="flex flex-wrap gap-3 justify-center">
            <span class="px-4 py-2 bg-white/5 text-gray-300 rounded-lg text-sm border border-white/10 hover:border-neon-purple/50 transition-colors duration-300">Angular</span>
            <span class="px-4 py-2 bg-white/5 text-gray-300 rounded-lg text-sm border border-white/10 hover:border-neon-purple/50 transition-colors duration-300">Git</span>
            <span class="px-4 py-2 bg-white/5 text-gray-300 rounded-lg text-sm border border-white/10 hover:border-neon-purple/50 transition-colors duration-300">PostgreSQL</span>
            <span class="px-4 py-2 bg-white/5 text-gray-300 rounded-lg text-sm border border-white/10 hover:border-neon-purple/50 transition-colors duration-300">Codeigniter</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>
