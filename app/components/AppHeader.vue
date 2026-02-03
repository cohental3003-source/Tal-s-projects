<script setup lang="ts">
const { appName } = useAppConfig()
</script>

<template>
  <header class="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
    <div class="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
      <NuxtLink to="/" class="text-xl font-semibold text-gray-900 dark:text-white">
        {{ appName }}
      </NuxtLink>
      <nav class="flex gap-4">
        <NuxtLink
          to="/"
          class="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
        >
          Home
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
