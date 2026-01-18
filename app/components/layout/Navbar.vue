<template>
  <nav class="bg-white border-b-2 border-pink-200 sticky top-0 z-50 shadow-sm">
    <div class="max-w-[1440px] mx-auto px-6">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <div class="flex items-center gap-6">
          <NuxtLink to="/" class="flex items-center gap-2 group">
            <div class="bg-gradient-to-br from-pink-500 to-pink-600 text-white px-3 py-2 rounded-xl shadow-md group-hover:shadow-lg transition-shadow">
              <span class="text-xl">SL</span>
            </div>
            <span class="hidden lg:block text-xl text-gray-900">ScienceLink</span>
          </NuxtLink>
          
          <!-- Search -->
          <form @submit.prevent="handleSearch" class="relative hidden md:block">
            <svg class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              v-model="searchInput"
              type="text"
              placeholder="Szukaj profili, postów, artykułów..."
              class="pl-12 w-96 px-4 py-2 bg-pink-50 border-2 border-pink-200 focus:border-pink-400 focus:outline-none rounded-xl"
            />
          </form>
        </div>

        <!-- Navigation -->
        <div class="hidden lg:flex items-center gap-2">
          <NuxtLink
            to="/"
            :class="`flex flex-col items-center gap-1 px-6 py-3 rounded-xl ${route.path === '/' ? 'text-pink-600 bg-pink-50' : 'text-gray-600 hover:text-pink-600 hover:bg-pink-50'}`"
          >
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span class="text-xs">Strona główna</span>
          </NuxtLink>
          
          <NuxtLink
            to="/network"
            :class="`flex flex-col items-center gap-1 px-6 py-3 rounded-xl ${route.path === '/network' ? 'text-pink-600 bg-pink-50' : 'text-gray-600 hover:text-pink-600 hover:bg-pink-50'}`"
          >
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span class="text-xs">Moja sieć</span>
          </NuxtLink>
          
          <NuxtLink
            to="/jobs"
            :class="`flex flex-col items-center gap-1 px-6 py-3 rounded-xl ${route.path === '/jobs' ? 'text-pink-600 bg-pink-50' : 'text-gray-600 hover:text-pink-600 hover:bg-pink-50'}`"
          >
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span class="text-xs">Oferty pracy</span>
          </NuxtLink>
          
          <NuxtLink
            to="/notifications"
            :class="`flex flex-col items-center gap-1 px-6 py-3 rounded-xl relative ${route.path === '/notifications' ? 'text-pink-600 bg-pink-50' : 'text-gray-600 hover:text-pink-600 hover:bg-pink-50'}`"
          >
            <div class="relative">
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span v-if="unreadCount > 0" class="absolute -top-1 -right-1 h-5 min-w-[20px] flex items-center justify-center px-1 bg-pink-500 text-white text-xs rounded-full border-2 border-white">
                {{ unreadCount > 99 ? '99+' : unreadCount }}
              </span>
            </div>
            <span class="text-xs">Powiadomienia</span>
          </NuxtLink>
        </div>

        <!-- User Menu -->
        <div class="relative">
          <button @click="showUserMenu = !showUserMenu" class="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-pink-50">
            <img
              :src="currentUser.avatar"
              :alt="currentUser.name"
              class="w-9 h-9 rounded-full object-cover border-2 border-pink-300"
            />
            <svg class="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <div v-show="showUserMenu" class="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
            <div class="px-3 py-2 border-b border-gray-200">
              <p class="text-sm text-gray-900">{{ currentUser.name }}</p>
              <p class="text-xs text-gray-500">{{ currentUser.title }}</p>
            </div>
            <NuxtLink to="/profile" class="block px-4 py-2 hover:bg-gray-50 flex items-center gap-2" @click="showUserMenu = false">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Mój profil
            </NuxtLink>
            <button class="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-red-600">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Wyloguj się
            </button>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const { currentUser, notifications } = useApp()

const searchInput = ref('')
const showUserMenu = ref(false)

const unreadCount = computed(() => notifications.value.filter(n => !n.read).length)

const handleSearch = () => {
  if (searchInput.value.trim()) {
    router.push(`/search?q=${encodeURIComponent(searchInput.value)}`)
  }
}

// Close menu when clicking outside
if (import.meta.client) {
  const closeMenu = (e: MouseEvent) => {
    if (showUserMenu.value && !(e.target as Element).closest('.relative')) {
      showUserMenu.value = false
    }
  }
  
  onMounted(() => document.addEventListener('click', closeMenu))
  onUnmounted(() => document.removeEventListener('click', closeMenu))
}
</script>

<style scoped>
/* Navbar styles */
</style>
