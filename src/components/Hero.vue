<template>
  <section class="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-20">
    <!-- Animated Background Elements -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-20 left-10 w-64 h-64 bg-neon-purple/20 rounded-full blur-3xl animate-float"></div>
      <div class="absolute bottom-20 right-10 w-96 h-96 bg-neon-cyan/20 rounded-full blur-3xl animate-float-delayed"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-neon-pink/10 rounded-full blur-3xl animate-float-slow"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 text-center max-w-5xl mx-auto">
      <!-- Floating Avatar/Code Block -->
      <div class="mb-12 flex justify-center">
        <div class="glass-card p-8 animate-float inline-block">
          <div class="w-32 h-32 md:w-48 md:h-48 rounded-2xl bg-gradient-to-br from-neon-purple via-neon-cyan to-neon-pink flex items-center justify-center relative overflow-hidden">
            <!-- Abstract Code Pattern -->
            <div class="absolute inset-0 opacity-30 font-mono text-xs md:text-sm leading-tight p-2 overflow-hidden">
              <div class="animate-pulse">
                &lt;div&gt;<br/>
                &nbsp;&nbsp;function()<br/>
                &nbsp;&nbsp;{...}<br/>
                &lt;/div&gt;<br/>
                const&nbsp;code<br/>
                =&nbsp;'magic'
              </div>
            </div>
            <!-- Center Icon -->
            <div class="relative z-10 text-white text-6xl md:text-8xl font-bold">
              VL
            </div>
          </div>
        </div>
      </div>

      <!-- Headline with Soft Color -->
      <h1 class="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-white/90">
        Vivi La Arhama
      </h1>

      <!-- Sub-headline -->
      <p class="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-12 font-light">
        Full Stack Developer | <span class="text-neon-cyan">Laravel</span> & <span class="text-neon-purple">Vue.js</span> Specialist
      </p>

      <!-- CTA Button -->
      <button 
        @click="scrollToProjects"
        class="neuro-button group relative overflow-hidden"
      >
        <span class="relative z-10 flex items-center gap-3">
          Explore My Work
          <svg class="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
          </svg>
        </span>
        <div class="absolute inset-0 bg-gradient-to-r from-neon-purple/20 to-neon-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </button>

      <!-- Scroll Indicator -->
      <div class="mt-20 animate-bounce">
        <svg class="w-8 h-8 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
        </svg>
      </div>
    </div>
  </section>
</template>

<script setup>
const scrollToProjects = () => {
  const projectsSection = document.getElementById('projects');
  if (projectsSection) {
    projectsSection.scrollIntoView({ behavior: 'smooth' });
  }
};
</script>
