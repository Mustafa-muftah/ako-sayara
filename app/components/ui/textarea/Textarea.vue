<!-- app/components/ui/Textarea.vue -->
<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

interface Props {
  modelValue?: string
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  label?: string
  error?: string
  rows?: number
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  rows: 4
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="w-full space-y-2">
    <label v-if="label" class="block text-14 font-medium text-text-title">
      {{ label }}
    </label>

    <textarea
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :rows="rows"
      :class="cn(
        'flex w-full rounded-xl border bg-white px-4 py-3 text-14 text-text-body transition-all resize-none',
        'placeholder:text-text-hint',
        'focus-visible:outline-none focus-visible:border-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary/10',
        'disabled:cursor-not-allowed disabled:opacity-50',
        error ? 'border-red-500' : 'border-text-hint/20',
        props.class
      )"
      @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />

    <p v-if="error" class="text-12 text-red-500">
      {{ error }}
    </p>
  </div>
</template>