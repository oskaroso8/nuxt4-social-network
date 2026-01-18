import type { User, Post, Notification, ConnectionRequest, Conversation, Message, Experience, Education, Publication, Project, Comment } from '~/types'

// Import initial data
const getInitialPosts = (): Post[] => {
    return [
        {
            id: 'post-1',
            author: {
                id: '2',
                name: 'Dr Anna Nowak',
                avatar: 'https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?w=100&h=100&fit=crop',
                coverImage: 'https://images.unsplash.com/photo-1633457896836-f8d6025c85d1?w=400&h=100&fit=crop',
                title: 'Professor of Computer Science',
                bio: 'Badaczka AI i deep learning. Publikacje w Nature i Science.',
                institution: 'MIT',
                location: 'Boston, USA',
                connections: ['1', '3'],
                profileViews: 234,
                citations: 567,
                skills: [],
                researchInterests: [],
                experience: [],
                education: [],
                publications: [],
                projects: [],
                gallery: []
            },
            content: `📚 Właśnie opublikowałam nowy artykuł w Nature: "Deep Learning Approaches to Quantum Computing Optimization"`,
            images: ['https://images.unsplash.com/photo-1707944745899-104a4b12d945?w=800'],
            likes: ['1', '3'],
            comments: [],
            shares: 12,
            timeAgo: '3h',
            timestamp: Date.now() - 3 * 60 * 60 * 1000,
            type: 'article'
        }
    ]
}

export const useApp = () => {
    // Reactive state using useState for SSR compatibility
    const currentUser = useState<User>('currentUser', () => {
        if (import.meta.client) {
            const saved = localStorage.getItem('currentUser')
            if (saved) return JSON.parse(saved)
        }

        return {
            id: '1',
            name: 'Dr Jan Kowalski',
            avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
            coverImage: 'https://images.unsplash.com/photo-1628017975048-74768e00219e?w=1440&h=300&fit=crop',
            title: 'PhD in Artificial Intelligence',
            bio: 'Specjalista w dziedzinie sztucznej inteligencji i machine learning.',
            institution: 'TechCorp Research Lab',
            location: 'Warszawa, Polska',
            connections: ['2', '3'],
            profileViews: 892,
            citations: 145,
            skills: ['Machine Learning', 'Deep Learning', 'Python'],
            researchInterests: ['AI', 'Medical Imaging'],
            experience: [],
            education: [],
            publications: [],
            projects: [],
            gallery: []
        }
    })

    const posts = useState<Post[]>('posts', () => {
        if (import.meta.client) {
            const saved = localStorage.getItem('posts')
            if (saved) return JSON.parse(saved)
        }
        return getInitialPosts()
    })

    const savedPosts = useState<string[]>('savedPosts', () => {
        if (import.meta.client) {
            const saved = localStorage.getItem('savedPosts')
            if (saved) return JSON.parse(saved)
        }
        return []
    })

    const notifications = useState<Notification[]>('notifications', () => {
        if (import.meta.client) {
            const saved = localStorage.getItem('notifications')
            if (saved) return JSON.parse(saved)
        }
        return []
    })

    const connectionRequests = useState<ConnectionRequest[]>('connectionRequests', () => {
        if (import.meta.client) {
            const saved = localStorage.getItem('connectionRequests')
            if (saved) return JSON.parse(saved)
        }
        return []
    })

    const conversations = useState<Conversation[]>('conversations', () => {
        if (import.meta.client) {
            const saved = localStorage.getItem('conversations')
            if (saved) return JSON.parse(saved)
        }
        return []
    })

    const messages = useState<Message[]>('messages', () => {
        if (import.meta.client) {
            const saved = localStorage.getItem('messages')
            if (saved) return JSON.parse(saved)
        }
        return []
    })

    const searchQuery = useState<string>('searchQuery', () => '')

    // Watch for changes and persist to localStorage (client-side only)
    if (import.meta.client) {
        watch(currentUser, (val) => localStorage.setItem('currentUser', JSON.stringify(val)), { deep: true })
        watch(posts, (val) => localStorage.setItem('posts', JSON.stringify(val)), { deep: true })
        watch(savedPosts, (val) => localStorage.setItem('savedPosts', JSON.stringify(val)))
        watch(notifications, (val) => localStorage.setItem('notifications', JSON.stringify(val)), { deep: true })
        watch(connectionRequests, (val) => localStorage.setItem('connectionRequests', JSON.stringify(val)), { deep: true })
        watch(conversations, (val) => localStorage.setItem('conversations', JSON.stringify(val)), { deep: true })
        watch(messages, (val) => localStorage.setItem('messages', JSON.stringify(val)), { deep: true })
    }

    // Methods
    const updateCurrentUser = (updates: Partial<User>) => {
        currentUser.value = { ...currentUser.value, ...updates }
    }

    const addPost = (post: Omit<Post, 'id' | 'timestamp' | 'timeAgo'>) => {
        const timestamp = Date.now()
        const newPost: Post = {
            ...post,
            id: `post-${timestamp}`,
            timestamp,
            timeAgo: 'Teraz'
        }
        posts.value = [newPost, ...posts.value]
    }

    const updatePost = (id: string, updates: Partial<Post>) => {
        posts.value = posts.value.map(p => p.id === id ? { ...p, ...updates } : p)
    }

    const deletePost = (id: string) => {
        posts.value = posts.value.filter(p => p.id !== id)
        savedPosts.value = savedPosts.value.filter(pid => pid !== id)
    }

    const likePost = (postId: string) => {
        posts.value = posts.value.map(post => {
            if (post.id === postId) {
                const liked = post.likes.includes(currentUser.value.id)
                const newLikes = liked
                    ? post.likes.filter(id => id !== currentUser.value.id)
                    : [...post.likes, currentUser.value.id]

                if (!liked && post.author.id !== currentUser.value.id) {
                    const notification: Notification = {
                        id: `notif-${Date.now()}`,
                        type: 'like',
                        from: currentUser.value,
                        post,
                        message: 'polubił(a) Twój post',
                        timeAgo: 'Teraz',
                        timestamp: Date.now(),
                        read: false
                    }
                    notifications.value = [notification, ...notifications.value]
                }

                return { ...post, likes: newLikes }
            }
            return post
        })
    }

    const addComment = (postId: string, content: string, parentId?: string) => {
        const timestamp = Date.now()
        const newComment: Comment = {
            id: `comment-${timestamp}`,
            postId,
            author: currentUser.value,
            content,
            timeAgo: 'Teraz',
            timestamp,
            replies: []
        }

        posts.value = posts.value.map(post => {
            if (post.id === postId) {
                if (post.author.id !== currentUser.value.id) {
                    const notification: Notification = {
                        id: `notif-${timestamp}-comment`,
                        type: 'comment',
                        from: currentUser.value,
                        post,
                        message: 'skomentował(a) Twój post',
                        timeAgo: 'Teraz',
                        timestamp,
                        read: false
                    }
                    notifications.value = [notification, ...notifications.value]
                }
                return { ...post, comments: [...post.comments, newComment] }
            }
            return post
        })
    }

    const deleteComment = (postId: string, commentId: string) => {
        posts.value = posts.value.map(post =>
            post.id === postId
                ? { ...post, comments: post.comments.filter(c => c.id !== commentId) }
                : post
        )
    }

    const toggleSavePost = (postId: string) => {
        savedPosts.value = savedPosts.value.includes(postId)
            ? savedPosts.value.filter(id => id !== postId)
            : [...savedPosts.value, postId]
    }

    const markNotificationRead = (id: string) => {
        notifications.value = notifications.value.map(n => n.id === id ? { ...n, read: true } : n)
    }

    const markAllNotificationsRead = () => {
        notifications.value = notifications.value.map(n => ({ ...n, read: true }))
    }

    const setSearchQuery = (query: string) => {
        searchQuery.value = query
    }

    return {
        // State
        currentUser,
        posts,
        savedPosts,
        notifications,
        connectionRequests,
        conversations,
        messages,
        searchQuery,

        // Methods
        updateCurrentUser,
        addPost,
        updatePost,
        deletePost,
        likePost,
        addComment,
        deleteComment,
        toggleSavePost,
        markNotificationRead,
        markAllNotificationsRead,
        setSearchQuery
    }
}
