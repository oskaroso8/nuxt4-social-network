<template>
  <aside class="hidden xl:block w-80 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto">
    <!-- Trending Topics -->
    <div class="bg-white border-2 border-pink-200 rounded-xl p-4 mb-4">
      <h4 class="font-semibold text-gray-900 mb-3">Trendy w nauce</h4>
      <div class="space-y-3">
        <div v-for="topic in trendingTopics" :key="topic.tag" class="hover:bg-pink-50 p-2 rounded-lg cursor-pointer transition-colors">
          <p class="text-sm font-medium text-gray-900">#{{ topic.tag }}</p>
          <p class="text-xs text-gray-600">{{ topic.posts }} postów</p>
        </div>
      </div>
    </div>

    <!-- Suggested Connections -->
    <div class="bg-white border-2 border-pink-200 rounded-xl p-4">
      <h4 class="font-semibold text-gray-900 mb-3">Sugerowane kontakty</h4>
      <div class="space-y-3">
        <div v-for="user in suggestedUsers" :key="user.id" class="flex items-center gap-3">
          <img
            :src="user.avatar"
            :alt="user.name"
            class="w-12 h-12 rounded-full object-cover border-2 border-pink-200"
          />
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-gray-900 truncate">{{ user.name }}</p>
            <p class="text-xs text-gray-600 truncate">{{ user.title }}</p>
          </div>
          <button class="px-3 py-1 text-xs bg-pink-600 hover:bg-pink-700 text-white rounded-lg">
            Połącz
          </button>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
const trendingTopics = ref([
  { tag: 'AI', posts: 1234 },
  { tag: 'QuantumComputing', posts: 892 },
  { tag: 'CRISPR', posts: 567 },
  { tag: 'ClimateScience', posts: 445 }
])

const suggestedUsers = ref([
  {
    id: '4',
    name: 'Prof. Maria Kowalczyk',
    title: 'Quantum Physics Researcher',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop'
  },
  {
    id: '5',
    name: 'Dr Piotr Nowak',
    title: 'Bioinformatics Specialist',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
  }
])
</script>

<style scoped>
/* Sidebar styles */
</style>
