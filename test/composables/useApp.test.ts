import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useApp } from '~/composables/useApp'

// Mock localStorage
const localStorageMock = (() => {
    let store: Record<string, string> = {}
    return {
        getItem: (key: string) => store[key] || null,
        setItem: (key: string, value: string) => { store[key] = value },
        clear: () => { store = {} }
    }
})()

global.localStorage = localStorageMock as any

describe('useApp Composable', () => {
    beforeEach(() => {
        localStorage.clear()
        vi.clearAllMocks()
    })

    it('should initialize with current user', () => {
        const { currentUser } = useApp()

        expect(currentUser.value).toBeDefined()
        expect(currentUser.value.name).toBe('Dr Jan Kowalski')
        expect(currentUser.value.id).toBe('1')
    })

    it('should initialize with posts', () => {
        const { posts } = useApp()

        expect(posts.value).toBeDefined()
        expect(Array.isArray(posts.value)).toBe(true)
        expect(posts.value.length).toBeGreaterThan(0)
    })

    it('should add a new post', () => {
        const { posts, addPost, currentUser } = useApp()
        const initialLength = posts.value.length

        addPost({
            author: currentUser.value,
            content: 'Test post',
            likes: [],
            comments: [],
            shares: 0,
            type: 'post'
        })

        expect(posts.value.length).toBe(initialLength + 1)
        expect(posts.value[0].content).toBe('Test post')
    })

    it('should like a post', () => {
        const { posts, likePost, currentUser } = useApp()
        const postId = posts.value[0].id
        const initialLikes = posts.value[0].likes.length

        likePost(postId)

        const post = posts.value.find(p => p.id === postId)
        expect(post?.likes.length).toBe(initialLikes + 1)
        expect(post?.likes).toContain(currentUser.value.id)
    })

    it('should unlike a post when already liked', () => {
        const { posts, likePost, currentUser } = useApp()
        const postId = posts.value[0].id

        // Like the post
        likePost(postId)
        const likesAfterLike = posts.value.find(p => p.id === postId)?.likes.length

        // Unlike the post
        likePost(postId)
        const likesAfterUnlike = posts.value.find(p => p.id === postId)?.likes.length

        expect(likesAfterUnlike).toBe((likesAfterLike || 0) - 1)
    })

    it('should add a comment to a post', () => {
        const { posts, addComment } = useApp()
        const postId = posts.value[0].id
        const initialComments = posts.value[0].comments.length

        addComment(postId, 'Test comment')

        const post = posts.value.find(p => p.id === postId)
        expect(post?.comments.length).toBe(initialComments + 1)
        expect(post?.comments[post.comments.length - 1].content).toBe('Test comment')
    })

    it('should delete a post', () => {
        const { posts, deletePost } = useApp()
        const postId = posts.value[0].id
        const initialLength = posts.value.length

        deletePost(postId)

        expect(posts.value.length).toBe(initialLength - 1)
        expect(posts.value.find(p => p.id === postId)).toBeUndefined()
    })

    it('should toggle save post', () => {
        const { posts, savedPosts, toggleSavePost } = useApp()
        const postId = posts.value[0].id

        // Save the post
        toggleSavePost(postId)
        expect(savedPosts.value).toContain(postId)

        // Unsave the post
        toggleSavePost(postId)
        expect(savedPosts.value).not.toContain(postId)
    })

    it('should update current user', () => {
        const { currentUser, updateCurrentUser } = useApp()

        updateCurrentUser({ name: 'Updated Name' })

        expect(currentUser.value.name).toBe('Updated Name')
    })
})
