<script setup lang="ts">
interface Props {
  label: string
  severity?: 'primary' | 'secondary' | 'success' | 'danger'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  severity: 'primary',
  disabled: false,
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const severityClasses: Record<string, string> = {
  primary: 'bg-blue-600 hover:bg-blue-700 text-white',
  secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-200',
  success: 'bg-green-600 hover:bg-green-700 text-white',
  danger: 'bg-red-600 hover:bg-red-700 text-white',
}
</script>

<template>
  <button
    :class="[
      'px-4 py-2 rounded-lg font-medium transition-colors duration-200 cursor-pointer',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      severityClasses[props.severity],
    ]"
    :disabled="props.disabled"
    @click="emit('click', $event)"
  >
    {{ props.label }}
  </button>
</template>
