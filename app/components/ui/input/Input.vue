<!-- app/components/ui/Input.vue -->
<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

interface Props {
  type?: string
  modelValue?: string | number
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  label?: string
  error?: string
  helperText?: string
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text'
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  'blur': [event: FocusEvent]
  'focus': [event: FocusEvent]
}>()

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  const value = props.type === 'number' ? Number(target.value) : target.value
  emit('update:modelValue', value)
}
</script>

<template>
  <div class="w-full space-y-2">
    <label v-if="label" class="block text-14 font-medium text-text-title">
      {{ label }}
    </label>

    <input
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :class="cn(
        'flex h-14 w-full rounded-xl border bg-white px-4 text-14 text-text-body transition-all',
        'placeholder:text-text-hint',
        'focus-visible:outline-none focus-visible:border-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary/10',
        'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-bg-card-gray',
        error ? 'border-red-500' : 'border-text-hint/20',
        props.class
      )"
      @input="handleInput"
      @blur="emit('blur', $event as FocusEvent)"
      @focus="emit('focus', $event as FocusEvent)"
    />

    <p v-if="error || helperText" :class="['text-12', error ? 'text-red-500' : 'text-text-hint']">
      {{ error || helperText }}
    </p>
  </div>
</template>