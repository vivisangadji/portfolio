<template>
  <section class="py-20 px-4 relative">
    <div class="max-w-6xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold gradient-text neon-glow mb-4">
          Work Experience
        </h2>
        <p class="text-gray-400 text-lg">
          Professional journey and contributions
        </p>
      </div>

      <!-- Work Experience Card -->
      <div class="glass-card p-8 md:p-12 animate-float-delayed">
        <!-- Company Header -->
        <div class="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
          <div>
            <h3 class="text-2xl md:text-3xl font-bold text-white mb-2">
              PT Transindo Data Perkasa
            </h3>
            <p class="text-lg text-neon-cyan font-semibold mb-2">Full Stack Developer</p>
            <div class="flex items-center gap-2 text-gray-400">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
              <span>Mei 2023 - Present</span>
            </div>
          </div>
          
          <!-- Status Badge -->
          <div class="mt-4 md:mt-0">
            <span class="px-4 py-2 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold border border-green-500/30 inline-flex items-center gap-2">
              <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Currently Working
            </span>
          </div>
        </div>

        <!-- Divider -->
        <div class="border-t border-white/10 my-6"></div>

        <!-- Project Details -->
        <div class="space-y-6">
          <div>
            <h4 class="text-xl font-bold text-white mb-3 flex items-center gap-2">
              <span class="w-2 h-2 bg-neon-purple rounded-full"></span>
              Main Product: SIMRS (Hospital Information System)
            </h4>
            
            <!-- Tags -->
            <div class="flex flex-wrap items-center gap-2 mb-4">
              <span class="px-3 py-1 bg-neon-purple/20 text-neon-purple rounded-full text-sm font-semibold border border-neon-purple/30">
                Enterprise
              </span>
              <span class="px-3 py-1 bg-neon-cyan/20 text-neon-cyan rounded-full text-sm font-semibold border border-neon-cyan/30">
                HealthTech
              </span>
            </div>

            <!-- Description -->
            <p class="text-gray-300 leading-relaxed mb-4">
              Developing and maintaining enterprise-level Hospital Information System. 
            </p>

            <!-- Responsibilities -->
            <div class="mt-4">
              <p class="text-sm font-semibold text-gray-400 mb-3">Key Responsibilities:</p>
              <ul class="space-y-2 text-gray-300">
                <li class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-neon-cyan mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <span>Database query optimization for large-scale patient data</span>
                </li>
                <li class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-neon-cyan mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <span>Full-stack development using Laravel and Vue.js</span>
                </li>
                <li class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-neon-cyan mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <span>Integration of medical records, pharmacy, and billing modules</span>
                </li>
                <li class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-neon-cyan mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <span>REST API development and maintenance</span>
                </li>
              </ul>
            </div>

            <!-- Tech Stack -->
            <div class="mt-6">
              <p class="text-sm font-semibold text-gray-400 mb-3">Technologies Used:</p>
              <div class="flex flex-wrap gap-2">
                <span class="px-3 py-1 bg-white/5 text-gray-300 rounded-lg text-xs border border-white/10">Laravel</span>
                <span class="px-3 py-1 bg-white/5 text-gray-300 rounded-lg text-xs border border-white/10">Vue.js / AngularJS</span>
                <span class="px-3 py-1 bg-white/5 text-gray-300 rounded-lg text-xs border border-white/10">PostgreSQL</span>
                <span class="px-3 py-1 bg-white/5 text-gray-300 rounded-lg text-xs border border-white/10">REST API</span>
                <span class="px-3 py-1 bg-white/5 text-gray-300 rounded-lg text-xs border border-white/10">Tailwind CSS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>
