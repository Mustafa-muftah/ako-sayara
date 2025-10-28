<!-- app/components/rent-car/OptionChips.vue -->
<script setup lang="ts">
import type { SelectOption } from '~/types/rentCar'

interface Props {
  options: SelectOption[]
  modelValue?: string
  label?: string
  scrollable?: boolean
}

defineProps<Props>()
const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const selectOption = (value: string) => {
  emit('update:modelValue', value)
}
</script>

<template>
  <div class="space-y-2">
    <label v-if="label" class="block text-14 font-medium text-text-title">
      {{ label }}
    </label>

    <div
      :class="[
        'flex gap-2',
        scrollable ? 'overflow-x-auto pb-2' : 'flex-wrap'
      ]"
    >
      <button
        v-for="option in options"
        :key="option.value"
        @click="selectOption(option.value)"
        :class="[
          'flex-shrink-0 px-4 h-10 rounded-xl border transition-all text-14 font-medium',
          modelValue === option.value
            ? 'bg-brand-primary/10 border-brand-primary text-brand-primary'
            : 'bg-white border-text-hint/20 text-text-body hover:border-brand-primary/50'
        ]"
      >
        {{ option.label }}
      </button>
    </div>
  </div>
</template>