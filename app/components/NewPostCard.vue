<template>
  <div class="bg-white border-2 border-pink-200 rounded-xl p-4">
    <div class="flex gap-3 items-start">
      <img
        :src="userAvatar"
        alt="User avatar"
        class="w-12 h-12 rounded-full object-cover border-2 border-pink-300"
      />
      <button
        @click="handleCreatePost('post')"
        class="flex-1 text-left px-4 py-3 bg-pink-50 hover:bg-pink-100 border-2 border-pink-200 rounded-full text-gray-600 transition-colors"
      >
        Podziel się odkryciem...
      </button>
    </div>

    <div class="flex items-center justify-between mt-4 pt-4 border-t border-pink-100">
      <button
        @click="handleCreatePost('post')"
        class="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded transition-colors"
      >
        <svg class="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span class="text-sm">Zdjęcie</span>
      </button>

      <button
        @click="handleCreatePost('post')"
        class="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded transition-colors"
      >
        <svg class="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
        <span class="text-sm">Video</span>
      </button>

      <button
        @click="handleCreatePost('article')"
        class="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded transition-colors"
      >
        <svg class="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <span class="text-sm">Artykuł</span>
      </button>

      <button
        @click="handleCreatePost('job')"
        class="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded transition-colors"
      >
        <svg class="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <span class="text-sm">Oferta</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  userAvatar: string
  onCreatePost: (type?: 'post' | 'article' | 'job') => void
}

const props = defineProps<Props>()

const handleCreatePost = (type: 'post' | 'article' | 'job') => {
  props.onCreatePost(type)
}
</script>

<style scoped>
/* Component-specific styles */
</style>
