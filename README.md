# Tal's Projects

Nuxt 4 application built with Vue 3.5, TypeScript, PrimeVue, Tailwind CSS v4, and Vite.

## Tech Stack

- **Nuxt 4** with `compatibilityVersion: 4`
- **Vue 3.5** with Composition API (`<script setup>`)
- **TypeScript** with strict mode
- **PrimeVue** via `@primevue/nuxt-module`
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **Vite** as the build tool
- **Nuxt Layers** for modular architecture

## Project Structure

```
├── app/                    # Main application (Nuxt 4 app directory)
│   ├── app.vue
│   ├── pages/
│   ├── components/
│   ├── composables/
│   ├── layouts/
│   └── assets/css/
├── layers/                 # Nuxt Layers
│   ├── base/               # Base layer: foundational components & composables
│   │   ├── components/
│   │   └── composables/
│   └── ui/                 # UI layer: presentational components & theming
│       ├── components/
│       └── composables/
├── server/
├── nuxt.config.ts
└── package.json
```

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```