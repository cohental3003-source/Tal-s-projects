<script setup lang="ts">
const { count, increment, decrement, reset } = useCounter()
const { appName, version } = useAppConfig()
const { currentTheme, toggleTheme } = useTheme()
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <AppHeader />

    <main class="max-w-4xl mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        {{ appName }}
      </h1>
      <p class="text-gray-500 dark:text-gray-400 mb-8">
        v{{ version }} &middot; Theme: {{ currentTheme }}
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <UiCard title="Counter Demo">
          <div class="flex items-center gap-4">
            <BaseButton label="−" severity="danger" @click="decrement" />
            <span class="text-2xl font-mono font-bold text-gray-900 dark:text-white min-w-[3ch] text-center">
              {{ count }}
            </span>
            <BaseButton label="+" severity="success" @click="increment" />
          </div>
          <div class="mt-4">
            <BaseButton label="Reset" severity="secondary" @click="reset" />
          </div>
        </UiCard>

        <UiCard title="PrimeVue Integration">
          <p class="text-gray-600 dark:text-gray-300 mb-4">
            PrimeVue components are auto-imported and ready to use.
          </p>
          <div class="flex flex-col gap-3">
            <InputText placeholder="Type something..." class="w-full" />
            <Button label="PrimeVue Button" class="w-full" />
          </div>
        </UiCard>

        <UiCard title="Theme Toggle">
          <p class="text-gray-600 dark:text-gray-300 mb-4">
            Current theme: <strong>{{ currentTheme }}</strong>
          </p>
          <BaseButton label="Toggle Theme" @click="toggleTheme" />
        </UiCard>

        <UiCard title="Tech Stack">
          <ul class="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
            <li>Nuxt 4</li>
            <li>Vue 3.5 + Composition API</li>
            <li>TypeScript</li>
            <li>PrimeVue</li>
            <li>Tailwind CSS v4</li>
            <li>Vite</li>
            <li>Nuxt Layers</li>
          </ul>
        </UiCard>
      </div>
    </main>
  </div>
</template>
