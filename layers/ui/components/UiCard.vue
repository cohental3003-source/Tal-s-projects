<script setup lang="ts">
interface Props {
  title?: string
}

defineProps<Props>()
</script>

<template>
  <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
    <h2
      v-if="title"
      class="text-lg font-semibold text-gray-900 dark:text-white mb-4"
    >
      {{ title }}
    </h2>
    <slot />
  </div>
</template>
