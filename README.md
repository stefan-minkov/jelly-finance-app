# Jelly Finance App - Vue 3

A modern personal finance management application built with Vue 3, TypeScript, and Tailwind CSS.

## Features

- 📊 Dashboard with financial overview
- 💳 Account management
- 📝 Transaction tracking
- 💰 Budget and goal tracking
- 📈 Analytics and reports
- 🎨 Modern, responsive UI
- 🌓 Dark mode support

## Tech Stack

- **Vue 3** - Progressive JavaScript framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Next generation frontend tooling
- **Vue Router** - Official router for Vue.js
- **Pinia** - State management
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide Vue Next** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. Install dependencies:
```bash
pnpm install
```

2. Start the development server:
```bash
pnpm dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
pnpm build
```

### Preview Production Build

```bash
pnpm preview
```

## Project Structure

```
src/
├── components/     # Vue components
│   ├── dashboard/  # Dashboard-specific components
│   ├── layout/     # Layout components (Sidebar, TopNav)
│   └── ui/         # Reusable UI components
├── views/          # Page views (routes)
├── layouts/        # Layout wrappers
├── router/         # Vue Router configuration
├── lib/            # Utilities and constants
│   ├── types/      # TypeScript type definitions
│   └── utils.ts    # Helper functions
└── styles/         # Global styles
```

## License

MIT
