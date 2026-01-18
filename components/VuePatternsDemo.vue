<template>
  <div class="demo-container">
    <h2 class="text-2xl font-bold text-pink-600 mb-4">Vue Patterns Demo</h2>
    
    <!-- v-if / v-show demonstration -->
    <section class="mb-6 p-4 bg-white rounded-lg border-2 border-pink-200">
      <h3 class="text-lg font-semibold mb-2">1. v-if vs v-show</h3>
      <div class="flex gap-4 mb-3">
        <button @click="toggleVisibility" class="px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700">
          Toggle Visibility
        </button>
      </div>
      
      <!-- v-if removes from DOM -->
      <div v-if="isVisible" class="p-3 bg-blue-100 rounded mb-2">
        <strong>v-if:</strong> This element is removed from DOM when hidden
      </div>
      
      <!-- v-show uses CSS display:none -->
      <div v-show="isVisible" class="p-3 bg-green-100 rounded">
        <strong>v-show:</strong> This element stays in DOM but hidden with CSS
      </div>
    </section>

    <!-- ref() and reactive() demonstration -->
    <section class="mb-6 p-4 bg-white rounded-lg border-2 border-pink-200">
      <h3 class="text-lg font-semibold mb-2">2. ref() and reactive()</h3>
      
      <div class="mb-3">
        <label class="block mb-1">Counter (ref): {{ count }}</label>
        <button @click="count++" class="px-3 py-1 bg-blue-500 text-white rounded mr-2">Increment</button>
        <button @click="count--" class="px-3 py-1 bg-red-500 text-white rounded">Decrement</button>
      </div>
      
      <div>
        <label class="block mb-1">User (reactive): {{ user.name }} - {{ user.email }}</label>
        <input 
          v-model="user.name" 
          placeholder="Name" 
          class="border-2 border-gray-300 rounded px-2 py-1 mr-2"
        />
        <input 
          v-model="user.email" 
          placeholder="Email" 
          class="border-2 border-gray-300 rounded px-2 py-1"
        />
      </div>
    </section>

    <!-- computed() demonstration -->
    <section class="mb-6 p-4 bg-white rounded-lg border-2 border-pink-200">
      <h3 class="text-lg font-semibold mb-2">3. computed()</h3>
      <p class="mb-2">Count: {{ count }}</p>
      <p class="text-purple-600 font-semibold">Doubled (computed): {{ doubledCount }}</p>
    </section>

    <!-- Nuxt API demonstration -->
    <section class="p-4 bg-white rounded-lg border-2 border-pink-200">
      <h3 class="text-lg font-semibold mb-2">4. Nuxt API (useRoute, useRouter)</h3>
      <p class="mb-2">Current route: <code class="bg-gray-100 px-2 py-1 rounded">{{ route.path }}</code></p>
      <div class="flex gap-2">
        <button @click="router.push('/')" class="px-3 py-1 bg-gray-600 text-white rounded">Home</button>
        <button @click="router.push('/profile')" class="px-3 py-1 bg-gray-600 text-white rounded">Profile</button>
        <button @click="router.push('/network')" class="px-3 py-1 bg-gray-600 text-white rounded">Network</button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Reactive variables using ref() and reactive()
const isVisible = ref(true)
const count = ref(0)
const user = reactive({
  name: 'Jan Kowalski',
  email: 'jan@example.com'
})

// Computed property
const doubledCount = computed(() => count.value * 2)

// Nuxt composables
const route = useRoute()
const router = useRouter()

// Methods
const toggleVisibility = () => {
  isVisible.value = !isVisible.value
}
</script>

<style scoped>
/* Scoped styles - only apply to this component */
.demo-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

code {
  font-family: 'Courier New', monospace;
  font-size: 0.9em;
}

/* Hover effects */
button:active {
  transform: scale(0.98);
}
</style>
