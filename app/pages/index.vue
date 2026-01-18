<template>
  <div class="min-h-screen bg-pink-50">
    <!-- Navbar -->
    <LayoutNavbar />
    
    <!-- Main Content -->
    <div class="max-w-[1440px] mx-auto px-6 py-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <!-- Left Sidebar -->
        <div class="lg:col-span-3">
          <LayoutLeftSidebar />
        </div>
        
        <!-- Main Feed -->
        <div class="lg:col-span-6 space-y-4">
          <!-- Create Post Card -->
          <NewPostCard
            :user-avatar="currentUser.avatar"
            :on-create-post="handleCreatePost"
          />
          
          <!-- Posts Feed -->
          <PostCard
            v-for="post in posts"
            :key="post.id"
            :post="post"
            :on-edit="handleEditPost"
          />
        </div>
        
        <!-- Right Sidebar -->
        <div class="lg:col-span-3">
          <LayoutRightSidebar />
        </div>
      </div>
    </div>
    
    <!-- Create Post Modal -->
    <ModalsCreatePostModal
      :open="showCreateModal"
      :on-close="() => showCreateModal = false"
      :edit-post="editingPost"
    />
  </div>
</template>

<script setup lang="ts">
import type { Post } from '~/types'

const { currentUser, posts } = useApp()

const showCreateModal = ref(false)
const editingPost = ref<Post | null>(null)

const handleCreatePost = (type?: 'post' | 'article' | 'job') => {
  editingPost.value = null
  showCreateModal.value = true
}

const handleEditPost = (post: Post) => {
  editingPost.value = post
  showCreateModal.value = true
}
</script>

<style scoped>
/* Home page styles */
</style>
