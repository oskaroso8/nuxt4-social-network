# Nuxt 4 Social Network

A modern social network application built with Nuxt 4, Vue 3, and TailwindCSS. Converted from React to demonstrate Vue/Nuxt patterns and best practices.

## Features

- 🎨 **Modern UI** with TailwindCSS and custom SCSS
- 📝 **Post Creation** with support for articles and job offers
- 🖼️ **Media Support** - Images, YouTube videos, and PDF attachments
- 💬 **Social Interactions** - Likes, comments, and shares
- 🔍 **Search** and filtering
- 📱 **Responsive Design**
- ⚡ **SSR-Ready** with Nuxt 4

## Tech Stack

- **Framework**: Nuxt 4 (nightly)
- **UI**: Vue 3 with Composition API
- **Styling**: TailwindCSS + SASS
- **State Management**: Vue Composables
- **Testing**: Vitest + @vue/test-utils
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run tests
npm run test
```

## Project Structure

```
src/
├── app/
│   ├── pages/          # File-based routing
│   ├── components/     # Vue components
│   ├── composables/    # Reusable composables
│   └── types/          # TypeScript types
├── assets/
│   └── scss/           # Global styles
└── test/               # Vitest tests
```

## Key Features Demonstrated

- ✅ Vue 3 `<script setup>` syntax
- ✅ Composition API with `ref()`, `reactive()`, `computed()`
- ✅ Nuxt auto-imports
- ✅ File-based routing
- ✅ SSR-compatible state management
- ✅ TypeScript integration
- ✅ Component testing with Vitest

## License

MIT
