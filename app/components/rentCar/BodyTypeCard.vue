<!-- app/components/rent-car/BodyTypeCard.vue -->
<script setup lang="ts">
interface Props {
  value: string
  label: string
  icon: string
  selected: boolean
}

defineProps<Props>()
const emit = defineEmits<{
  (e: 'select', value: string): void
}>()
</script>

<template>
  <button
    @click="emit('select', value)"
    :class="[
      'flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all',
      selected
        ? 'border-brand-primary bg-brand-primary/5'
        : 'border-text-hint/20 hover:border-brand-primary/30'
    ]"
  >
    <img
      :src="icon"
      :alt="label"
      class="w-16 h-10 object-contain"
    />
    <span class="text-12 text-text-body font-medium">
      {{ label }}
    </span>
  </button>
</template>