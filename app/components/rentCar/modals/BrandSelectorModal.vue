<!-- app/components/rent-car/modals/BrandSelectorModal.vue -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import IconSearch from '~icons/solar/magnifer-linear'
import Modal from '@/components/ui/modal/Modal.vue'
import { UiButton } from '@/components/ui/button'
import type { CarBrand } from '~/types/rentCar'

interface Props {
  open: boolean
  modelValue?: string
  options: CarBrand[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'update:open', value: boolean): void
  (e: 'update:modelValue', value: string): void
}>()

const searchQuery = ref('')
const selectedValue = ref(props.modelValue || '')

const filteredOptions = computed(() => {
  if (!searchQuery.value) return props.options
  return props.options.filter(option =>
    option.label.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const selectOption = (value: string) => {
  selectedValue.value = value
}

const handleSelect = () => {
  emit('update:modelValue', selectedValue.value)
  emit('update:open', false)
}

watch(() => props.modelValue, (newValue) => {
  if (newValue) selectedValue.value = newValue
})
</script>

<template>
  <Modal :open="open" title="Make" @update:open="emit('update:open', $event)">
    <div class="space-y-4">
      <div class="relative">
        <component
          :is="IconSearch"
          class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-hint"
        />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search for a Brand"
          class="w-full h-12 pl-12 pr-4 rounded-xl border border-text-hint/20 bg-white text-14 text-text-body placeholder:text-text-hint focus:outline-none focus:border-brand-primary"
        />
      </div>

      <div class="grid grid-cols-4 gap-4 max-h-96 overflow-y-auto">
        <button
          v-for="option in filteredOptions"
          :key="option.value"
          @click="selectOption(option.value)"
          :class="[
            'flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all',
            selectedValue === option.value
              ? 'border-brand-primary bg-brand-primary/5'
              : 'border-text-hint/20 hover:border-brand-primary/50'
          ]"
        >
          <img
            :src="option.logo"
            :alt="option.label"
            class="w-12 h-12 object-contain"
          />
          <span class="text-12 text-text-body text-center">
            {{ option.label }}
          </span>
        </button>
      </div>
    </div>

    <template #footer>
      <div class="flex gap-3">
        <UiButton
          variant="outline"
          size="lg"
          class="flex-1"
          @click="emit('update:open', false)"
        >
          Cancel
        </UiButton>
        
        <UiButton
          variant="default"
          size="lg"
          class="flex-1"
          @click="handleSelect"
        >
          Select
        </UiButton>
      </div>
    </template>
  </Modal>
</template>