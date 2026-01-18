<template>
  <div class="bg-white border-2 border-pink-200 rounded-xl overflow-hidden">
    <div class="p-4">
      <!-- Author Info -->
      <div class="flex items-start justify-between mb-4">
        <div class="flex items-start gap-3">
          <img
            :src="post.author.avatar"
            :alt="post.author.name"
            class="w-12 h-12 rounded-full object-cover border-2 border-pink-300"
          />
          <div>
            <h3 class="text-gray-900">{{ post.author.name }}</h3>
            <p class="text-sm text-gray-600">{{ post.author.title }}</p>
            <p class="text-xs text-gray-500">{{ post.timeAgo }}</p>
          </div>
        </div>

        <!-- More menu -->
        <div class="relative">
          <button
            @click="showMenu = !showMenu"
            class="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </button>
          
          <!-- Dropdown Menu -->
          <div v-show="showMenu" class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
            <button
              @click="handleToggleSave"
              class="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2"
            >
              <svg class="w-4 h-4" :class="{ 'fill-pink-600 text-pink-600': isSaved }" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
              {{ isSaved ? 'Usuń z zapisanych' : 'Zapisz post' }}
            </button>
            <button
              v-if="isAuthor"
              @click="handleEdit"
              class="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edytuj
            </button>
            <button
              v-if="isAuthor"
              @click="handleDelete"
              class="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-red-600"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Usuń
            </button>
          </div>
        </div>
      </div>

      <!-- Job Badge -->
      <div v-if="post.type === 'job' && post.jobDetails" class="mb-3 p-3 bg-pink-50 rounded-lg border border-pink-200">
        <div class="flex items-center gap-2 mb-2">
          <svg class="w-5 h-5 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span class="text-pink-900">Oferta pracy</span>
        </div>
        <h4 class="text-gray-900 mb-1">{{ post.jobDetails.position }}</h4>
        <p class="text-sm text-gray-600">{{ post.jobDetails.company }} • {{ post.jobDetails.location }}</p>
        <p v-if="post.jobDetails.salary" class="text-sm text-pink-600 mt-1">{{ post.jobDetails.salary }}</p>
      </div>

      <!-- Content -->
      <p class="text-gray-800 mb-3 whitespace-pre-wrap">{{ post.content }}</p>
    </div>

    <!-- Images Gallery -->
    <div v-if="post.images && post.images.length > 0" :class="`grid gap-2 ${
      post.images.length === 1 ? 'grid-cols-1' :
      post.images.length === 2 ? 'grid-cols-2' :
      post.images.length === 3 ? 'grid-cols-3' :
      'grid-cols-2'
    }`">
      <div v-for="(img, index) in post.images.slice(0, 4)" :key="index" class="relative">
        <img
          :src="img"
          :alt="`Post image ${index + 1}`"
          class="w-full h-64 object-cover cursor-pointer hover:opacity-90 transition-opacity"
        />
        <div v-if="index === 3 && post.images.length > 4" class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white text-2xl">
          +{{ post.images.length - 4 }}
        </div>
      </div>
    </div>

    <!-- YouTube Video -->
    <div v-if="post.youtubeUrl && youtubeVideoId" class="w-full aspect-video">
      <iframe
        width="100%"
        height="100%"
        :src="`https://www.youtube.com/embed/${youtubeVideoId}`"
        title="YouTube video"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      />
    </div>

    <!-- PDF Attachment -->
    <div v-if="post.pdfUrl" class="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center gap-3 m-4">
      <div class="w-12 h-12 bg-red-100 rounded flex items-center justify-center">
        <svg class="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      </div>
      <div class="flex-1">
        <p class="text-sm text-gray-900">Załącznik PDF</p>
        <p class="text-xs text-gray-500">Dokument badawczy</p>
      </div>
      <button
        @click="window.open(post.pdfUrl, '_blank')"
        class="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-1 text-sm"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Pobierz
      </button>
    </div>

    <!-- Stats -->
    <div class="px-4 py-2 border-t border-pink-100">
      <div class="flex items-center justify-between text-sm text-gray-600">
        <span>{{ post.likes.length }} polubień</span>
        <span>{{ post.comments.length }} komentarzy • {{ post.shares }} udostępnień</span>
      </div>
    </div>

    <!-- Actions -->
    <div class="px-4 py-2 border-t border-pink-100 flex items-center justify-around">
      <button
        @click="handleLike"
        :class="`flex items-center gap-2 px-4 py-2 rounded hover:bg-pink-50 transition-colors ${isLiked ? 'text-pink-600' : 'text-gray-600'}`"
      >
        <svg class="w-5 h-5" :class="{ 'fill-pink-600': isLiked }" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
        <span>Lubię to</span>
      </button>
      <button
        @click="showComments = !showComments"
        class="flex items-center gap-2 px-4 py-2 rounded text-gray-600 hover:text-pink-600 hover:bg-pink-50 transition-colors"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
        <span>Komentuj</span>
      </button>
      <button
        @click="handleShare"
        class="flex items-center gap-2 px-4 py-2 rounded text-gray-600 hover:text-pink-600 hover:bg-pink-50 transition-colors"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
        </svg>
        <span>Udostępnij</span>
      </button>
      <button
        @click="handleToggleSave"
        :class="`flex items-center gap-2 px-4 py-2 rounded hover:bg-pink-50 transition-colors ${isSaved ? 'text-pink-600' : 'text-gray-600'}`"
      >
        <svg class="w-5 h-5" :class="{ 'fill-pink-600': isSaved }" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
        </svg>
        <span>Zapisz</span>
      </button>
    </div>

    <!-- Comments Section -->
    <div v-show="showComments" class="px-4 pb-4 border-t border-pink-100">
      <!-- Add Comment -->
      <div class="flex gap-2 mt-4 mb-4">
        <img
          :src="currentUser.avatar"
          :alt="currentUser.name"
          class="w-8 h-8 rounded-full object-cover border-2 border-pink-300"
        />
        <div class="flex-1 flex gap-2">
          <textarea
            v-model="commentText"
            placeholder="Dodaj komentarz..."
            rows="2"
            class="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
          />
          <button
            @click="handleComment"
            :disabled="!commentText.trim()"
            class="px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Comments List -->
      <div class="space-y-3">
        <div v-for="comment in post.comments" :key="comment.id" class="flex gap-2 group">
          <img
            :src="comment.author.avatar"
            :alt="comment.author.name"
            class="w-8 h-8 rounded-full object-cover border-2 border-pink-200"
          />
          <div class="flex-1 bg-pink-50 rounded-lg p-3">
            <div class="flex items-start justify-between">
              <div>
                <h4 class="text-sm text-gray-900">{{ comment.author.name }}</h4>
                <p class="text-xs text-gray-500">{{ comment.timeAgo }}</p>
              </div>
              <button
                v-if="comment.author.id === currentUser.id"
                @click="handleDeleteComment(comment.id)"
                class="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-pink-100 rounded"
              >
                <svg class="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
            <p class="text-sm text-gray-800 mt-1">{{ comment.content }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Post } from '~/types'

interface Props {
  post: Post
  onEdit?: (post: Post) => void
}

const props = defineProps<Props>()

// Composables
const { currentUser, likePost, addComment, deleteComment, deletePost, savedPosts, toggleSavePost } = useApp()

// Reactive state
const showComments = ref(false)
const commentText = ref('')
const showMenu = ref(false)

// Computed properties
const isLiked = computed(() => props.post.likes.includes(currentUser.value.id))
const isSaved = computed(() => savedPosts.value.includes(props.post.id))
const isAuthor = computed(() => props.post.author.id === currentUser.value.id)

const youtubeVideoId = computed(() => {
  if (!props.post.youtubeUrl) return null
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = props.post.youtubeUrl.match(regExp)
  return (match && match[2].length === 11) ? match[2] : null
})

// Methods
const handleLike = () => {
  likePost(props.post.id)
  showMenu.value = false
}

const handleComment = () => {
  if (commentText.value.trim()) {
    addComment(props.post.id, commentText.value)
    commentText.value = ''
  }
}

const handleShare = () => {
  alert('Post udostępniony!')
  showMenu.value = false
}

const handleToggleSave = () => {
  toggleSavePost(props.post.id)
  showMenu.value = false
}

const handleEdit = () => {
  props.onEdit?.(props.post)
  showMenu.value = false
}

const handleDelete = () => {
  if (confirm('Czy na pewno chcesz usunąć ten post?')) {
    deletePost(props.post.id)
  }
  showMenu.value = false
}

const handleDeleteComment = (commentId: string) => {
  if (confirm('Czy na pewno chcesz usunąć ten komentarz?')) {
    deleteComment(props.post.id, commentId)
  }
}

// Close menu when clicking outside
if (import.meta.client) {
  const closeMenu = (e: MouseEvent) => {
    if (showMenu.value && !(e.target as Element).closest('.relative')) {
      showMenu.value = false
    }
  }
  
  onMounted(() => {
    document.addEventListener('click', closeMenu)
  })
  
  onUnmounted(() => {
    document.removeEventListener('click', closeMenu)
  })
}
</script>

<style scoped>
/* Component-specific styles */
</style>
