import { vi } from 'vitest'

// Mock Nuxt auto-imports
global.ref = vi.fn((val) => ({ value: val }))
global.reactive = vi.fn((obj) => obj)
global.computed = vi.fn((fn) => ({ value: fn() }))
global.watch = vi.fn()
global.onMounted = vi.fn()
global.onUnmounted = vi.fn()
global.useState = vi.fn((key, init) => ref(init()))
