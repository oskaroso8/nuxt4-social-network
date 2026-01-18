// Type definitions (converted from React AppContext)
export interface Experience {
    id: string
    position: string
    institution: string
    startDate: string
    endDate?: string
    current: boolean
    description: string
}

export interface Education {
    id: string
    institution: string
    degree: string
    field: string
    startYear: string
    endYear?: string
    current: boolean
}

export interface Publication {
    id: string
    title: string
    authors: string[]
    journal: string
    year: string
    doi?: string
    citations: number
}

export interface Project {
    id: string
    name: string
    description: string
    status: 'active' | 'completed' | 'planned'
    team: string[]
}

export interface User {
    id: string
    name: string
    avatar: string
    coverImage: string
    title: string
    bio: string
    institution: string
    location: string
    connections: string[]
    profileViews: number
    citations: number
    skills: string[]
    researchInterests: string[]
    experience: Experience[]
    education: Education[]
    publications: Publication[]
    projects: Project[]
    gallery: string[]
}

export interface Comment {
    id: string
    postId: string
    author: User
    content: string
    timeAgo: string
    timestamp: number
    replies?: Comment[]
}

export interface Post {
    id: string
    author: User
    content: string
    images?: string[]
    youtubeUrl?: string
    pdfUrl?: string
    likes: string[]
    comments: Comment[]
    shares: number
    timeAgo: string
    timestamp: number
    type: 'post' | 'article' | 'job'
    jobDetails?: {
        position: string
        company: string
        location: string
        salary?: string
        jobType: string
        field: string
        level: string
        description: string
        requirements: string
        benefits: string
        views?: number
        applications?: number
    }
    articleDetails?: {
        abstract: string
        keywords: string[]
        coAuthors: string[]
        doi?: string
        journal?: string
        citations: number
        downloads: number
        views: number
    }
}

export interface Notification {
    id: string
    type: 'like' | 'comment' | 'share' | 'connection' | 'citation' | 'job_match'
    from: User
    post?: Post
    message: string
    timeAgo: string
    timestamp: number
    read: boolean
}

export interface ConnectionRequest {
    id: string
    from: User
    timestamp: number
    status: 'pending' | 'accepted' | 'rejected'
    mutualConnections: number
}

export interface Message {
    id: string
    conversationId: string
    from: string
    to: string
    content: string
    timestamp: number
    read: boolean
}

export interface Conversation {
    id: string
    participants: string[]
    lastMessage: Message
    unreadCount: number
}
