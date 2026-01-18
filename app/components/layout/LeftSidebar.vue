<template>
  <aside class="hidden lg:block w-64 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto">
    <!-- User Card -->
    <div class="bg-white border-2 border-pink-200 rounded-xl overflow-hidden mb-4">
      <div class="h-16 bg-gradient-to-r from-pink-400 to-pink-600" />
      <div class="px-4 pb-4 -mt-8">
        <img
          :src="currentUser.avatar"
          :alt="currentUser.name"
          class="w-16 h-16 rounded-full border-4 border-white object-cover mb-2"
        />
        <h3 class="font-semibold text-gray-900">{{ currentUser.name }}</h3>
        <p class="text-sm text-gray-600 mb-3">{{ currentUser.title }}</p>
        
        <div class="border-t border-pink-100 pt-3 space-y-2">
          <div class="flex justify-between text-sm">
            <span class="text-gray-600">Wyświetlenia profilu</span>
            <span class="text-pink-600 font-semibold">{{ currentUser.profileViews }}</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-gray-600">Cytowania</span>
            <span class="text-pink-600 font-semibold">{{ currentUser.citations }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Links -->
    <div class="bg-white border-2 border-pink-200 rounded-xl p-4">
      <h4 class="font-semibold text-gray-900 mb-3">Szybkie linki</h4>
      <nav class="space-y-2">
        <NuxtLink to="/saved" class="flex items-center gap-2 px-3 py-2 text-gray-700 hover:bg-pink-50 rounded-lg transition-colors">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
          <span class="text-sm">Zapisane</span>
        </NuxtLink>
        <NuxtLink to="/articles" class="flex items-center gap-2 px-3 py-2 text-gray-700 hover:bg-pink-50 rounded-lg transition-colors">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span class="text-sm">Artykuły</span>
        </NuxtLink>
      </nav>
    </div>
  </aside>
</template>

<script setup lang="ts">
const { currentUser } = useApp()
</script>

<style scoped>
/* Sidebar styles */
</style>
