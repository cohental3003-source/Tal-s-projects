import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4,
  },

  compatibilityDate: '2025-07-15',

  devtools: { enabled: true },

  modules: [
    '@primevue/nuxt-module',
  ],

  extends: [
    './layers/base',
    './layers/ui',
  ],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  primevue: {
    options: {
      theme: 'none',
    },
  },

  typescript: {
    strict: true,
    typeCheck: true,
  },
})
