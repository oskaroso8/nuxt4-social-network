<template>
  <div v-if="open" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" @click.self="handleClose">
    <div class="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto m-4">
      <!-- Header -->
      <div class="p-6 border-b border-gray-200">
        <div class="flex items-center justify-between">
          <h2 class="text-2xl font-bold">{{ editPost ? 'Edytuj post' : 'Utwórz post' }}</h2>
          <button @click="handleClose" class="p-2 hover:bg-gray-100 rounded-full">
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Tabs -->
      <div class="border-b border-gray-200">
        <div class="flex">
          <button
            @click="activeTab = 'post'"
            :class="`flex-1 px-6 py-3 font-medium transition-colors ${activeTab === 'post' ? 'text-pink-600 border-b-2 border-pink-600' : 'text-gray-600 hover:text-pink-600'}`"
          >
            Post
          </button>
          <button
            @click="activeTab = 'article'"
            :class="`flex-1 px-6 py-3 font-medium transition-colors ${activeTab === 'article' ? 'text-pink-600 border-b-2 border-pink-600' : 'text-gray-600 hover:text-pink-600'}`"
          >
            Artykuł naukowy
          </button>
          <button
            @click="activeTab = 'job'"
            :class="`flex-1 px-6 py-3 font-medium transition-colors ${activeTab === 'job' ? 'text-pink-600 border-b-2 border-pink-600' : 'text-gray-600 hover:text-pink-600'}`"
          >
            Oferta pracy
          </button>
        </div>
      </div>

      <!-- Content -->
      <div class="p-6 space-y-4">
        <!-- Post Tab -->
        <div v-show="activeTab === 'post'" class="space-y-4">
          <div>
            <label class="block text-sm font-medium mb-2">Treść posta</label>
            <textarea
              v-model="content"
              placeholder="Podziel się odkryciem..."
              rows="6"
              class="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Zdjęcia/Galeria</label>
            <div class="flex gap-2">
              <input
                v-model="imageInput"
                type="url"
                placeholder="URL zdjęcia"
                @keypress.enter.prevent="handleAddImage"
                class="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
              />
              <button @click="handleAddImage" class="px-4 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-50">
                Dodaj
              </button>
            </div>
            <div v-if="imageUrls.length > 0" class="grid grid-cols-3 gap-2 mt-2">
              <div v-for="(url, index) in imageUrls" :key="index" class="relative group">
                <img :src="url" :alt="`Preview ${index}`" class="w-full h-24 object-cover rounded" />
                <button
                  @click="handleRemoveImage(index)"
                  class="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  ×
                </button>
              </div>
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">YouTube Video</label>
            <input
              v-model="youtubeUrl"
              type="url"
              placeholder="https://www.youtube.com/watch?v=..."
              class="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Załącznik PDF</label>
            <input
              v-model="pdfUrl"
              type="url"
              placeholder="URL pliku PDF"
              class="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
            />
          </div>
        </div>

        <!-- Article Tab -->
        <div v-show="activeTab === 'article'" class="space-y-4">
          <div>
            <label class="block text-sm font-medium mb-2">Tytuł artykułu *</label>
            <input
              v-model="articleTitle"
              placeholder="Tytuł publikacji naukowej"
              class="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Abstrakt *</label>
            <textarea
              v-model="abstract"
              placeholder="Streszczenie badań..."
              rows="4"
              class="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Pełna treść artykułu</label>
            <textarea
              v-model="content"
              placeholder="Napisz swój artykuł naukowy..."
              rows="10"
              class="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Słowa kluczowe</label>
            <div class="flex gap-2">
              <input
                v-model="keywordInput"
                placeholder="Dodaj słowo kluczowe"
                @keypress.enter.prevent="handleAddKeyword"
                class="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
              />
              <button @click="handleAddKeyword" class="px-4 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-50">
                Dodaj
              </button>
            </div>
            <div class="flex flex-wrap gap-2 mt-2">
              <span v-for="(kw, index) in keywords" :key="index" class="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm flex items-center gap-1">
                {{ kw }}
                <button @click="keywords.splice(index, 1)" class="hover:text-pink-900">×</button>
              </span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-2">DOI</label>
              <input
                v-model="doi"
                placeholder="10.1000/xyz123"
                class="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
              />
            </div>
            <div>
              <label class="block text-sm font-medium mb-2">Czasopismo</label>
              <input
                v-model="journal"
                placeholder="Nature, Science..."
                class="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <!-- Job Tab -->
        <div v-show="activeTab === 'job'" class="space-y-4">
          <div>
            <label class="block text-sm font-medium mb-2">Stanowisko *</label>
            <input
              v-model="jobPosition"
              placeholder="np. Senior Research Scientist"
              class="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Firma / Instytucja *</label>
            <input
              v-model="jobCompany"
              placeholder="np. MIT Research Lab"
              class="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-2">Lokalizacja *</label>
              <input
                v-model="jobLocation"
                placeholder="Warszawa, Polska (zdalnie)"
                class="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
              />
            </div>
            <div>
              <label class="block text-sm font-medium mb-2">Wynagrodzenie</label>
              <input
                v-model="jobSalary"
                placeholder="15 000 - 20 000 PLN"
                class="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Opis oferty</label>
            <textarea
              v-model="jobDescription"
              placeholder="Opisz stanowisko i obowiązki..."
              rows="4"
              class="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Wymagania</label>
            <textarea
              v-model="jobRequirements"
              placeholder="Wymagane umiejętności i doświadczenie..."
              rows="4"
              class="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="p-6 border-t border-gray-200 flex justify-end gap-2">
        <button @click="handleClose" class="px-6 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-50">
          Anuluj
        </button>
        <button @click="handleSubmit" class="px-6 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-lg">
          {{ editPost ? 'Zapisz zmiany' : 'Opublikuj' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Post } from '~/types'

interface Props {
  open: boolean
  onClose: () => void
  editPost?: Post | null
}

const props = defineProps<Props>()

// Composables
const { currentUser, addPost, updatePost } = useApp()

// Reactive state
const activeTab = ref<'post' | 'article' | 'job'>(props.editPost?.type || 'post')
const content = ref(props.editPost?.content || '')
const imageUrls = ref<string[]>(props.editPost?.images || [])
const imageInput = ref('')
const youtubeUrl = ref(props.editPost?.youtubeUrl || '')
const pdfUrl = ref(props.editPost?.pdfUrl || '')

// Article fields
const articleTitle = ref('')
const abstract = ref(props.editPost?.articleDetails?.abstract || '')
const keywords = ref<string[]>(props.editPost?.articleDetails?.keywords || [])
const keywordInput = ref('')
const doi = ref(props.editPost?.articleDetails?.doi || '')
const journal = ref(props.editPost?.articleDetails?.journal || '')

// Job fields
const jobPosition = ref(props.editPost?.jobDetails?.position || '')
const jobCompany = ref(props.editPost?.jobDetails?.company || '')
const jobLocation = ref(props.editPost?.jobDetails?.location || '')
const jobSalary = ref(props.editPost?.jobDetails?.salary || '')
const jobDescription = ref(props.editPost?.jobDetails?.description || '')
const jobRequirements = ref(props.editPost?.jobDetails?.requirements || '')

// Methods
const handleAddImage = () => {
  if (imageInput.value.trim()) {
    imageUrls.value.push(imageInput.value)
    imageInput.value = ''
  }
}

const handleRemoveImage = (index: number) => {
  imageUrls.value.splice(index, 1)
}

const handleAddKeyword = () => {
  if (keywordInput.value.trim() && !keywords.value.includes(keywordInput.value.trim())) {
    keywords.value.push(keywordInput.value.trim())
    keywordInput.value = ''
  }
}

const handleSubmit = () => {
  if (!content.value.trim() && activeTab.value !== 'job') {
    alert('Treść nie może być pusta')
    return
  }

  const postData: any = {
    author: currentUser.value,
    content: activeTab.value === 'article' ? `${articleTitle.value}\n\n${content.value}` : content.value,
    images: imageUrls.value.length > 0 ? imageUrls.value : undefined,
    youtubeUrl: youtubeUrl.value || undefined,
    pdfUrl: pdfUrl.value || undefined,
    likes: props.editPost?.likes || [],
    comments: props.editPost?.comments || [],
    shares: props.editPost?.shares || 0,
    type: activeTab.value
  }

  if (activeTab.value === 'article') {
    postData.articleDetails = {
      abstract: abstract.value,
      keywords: keywords.value,
      coAuthors: [],
      doi: doi.value || undefined,
      journal: journal.value || undefined,
      citations: 0,
      downloads: 0,
      views: 0
    }
  }

  if (activeTab.value === 'job') {
    if (!jobPosition.value || !jobCompany.value || !jobLocation.value) {
      alert('Wypełnij wymagane pola oferty pracy')
      return
    }
    postData.content = jobDescription.value
    postData.jobDetails = {
      position: jobPosition.value,
      company: jobCompany.value,
      location: jobLocation.value,
      salary: jobSalary.value || undefined,
      jobType: 'full-time',
      field: 'ai',
      level: 'mid',
      description: jobDescription.value,
      requirements: jobRequirements.value,
      benefits: '',
      views: 0,
      applications: 0
    }
  }

  if (props.editPost) {
    updatePost(props.editPost.id, postData)
  } else {
    addPost(postData)
  }

  handleClose()
}

const handleClose = () => {
  // Reset form
  content.value = ''
  imageUrls.value = []
  youtubeUrl.value = ''
  pdfUrl.value = ''
  articleTitle.value = ''
  abstract.value = ''
  keywords.value = []
  doi.value = ''
  journal.value = ''
  jobPosition.value = ''
  jobCompany.value = ''
  jobLocation.value = ''
  jobSalary.value = ''
  jobDescription.value = ''
  jobRequirements.value = ''
  
  props.onClose()
}
</script>

<style scoped>
/* Modal styles */
</style>
