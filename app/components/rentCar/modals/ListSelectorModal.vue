<!-- app/components/rent-car/modals/ListSelectorModal.vue -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import IconSearch from '~icons/solar/magnifer-linear'
import Modal from '@/components/ui/modal/Modal.vue'
import { UiButton } from '@/components/ui/button'
import type { SelectOption } from '~/types/rentCar'

interface Props {
  open: boolean
  modelValue?: string
  title: string
  searchPlaceholder?: string
  options: SelectOption[]
  searchable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  searchPlaceholder: 'Search...',
  searchable: true
})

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
  if (selectedValue.value) {
    emit('update:modelValue', selectedValue.value)
    emit('update:open', false)
  }
}

watch(() => props.modelValue, (newValue) => {
  if (newValue) selectedValue.value = newValue
})

watch(() => props.open, (newValue) => {
  if (newValue) {
    selectedValue.value = props.modelValue || ''
    searchQuery.value = ''
  }
})
</script>

<template>
  <Modal :open="open" :title="title" @update:open="emit('update:open', $event)">
    <div class="space-y-4">
      <div v-if="searchable" class="relative">
        <component
          :is="IconSearch"
          class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-hint"
        />
        <input
          v-model="searchQuery"
          type="text"
          :placeholder="searchPlaceholder"
          class="w-full h-12 pl-12 pr-4 rounded-xl border border-text-hint/20 bg-white text-14 text-text-body placeholder:text-text-hint focus:outline-none focus:border-brand-primary"
        />
      </div>

      <div class="space-y-2 max-h-96 overflow-y-auto">
        <button
          v-for="option in filteredOptions"
          :key="option.value"
          @click="selectOption(option.value)"
          :class="[
            'w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left',
            selectedValue === option.value
              ? 'border-brand-primary bg-brand-primary/5'
              : 'border-text-hint/20 hover:border-brand-primary/30'
          ]"
        >
          <div
            :class="[
              'w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0',
              selectedValue === option.value
                ? 'border-brand-primary'
                : 'border-text-hint/40'
            ]"
          >
            <div
              v-if="selectedValue === option.value"
              class="w-2.5 h-2.5 rounded-full bg-brand-primary"
            />
          </div>

          <div
            v-if="option.color"
            :style="{ backgroundColor: option.color }"
            class="w-6 h-6 rounded-lg border border-text-hint/20"
          />

          <span class="text-14 text-text-body flex-1">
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
          :disabled="!selectedValue"
          @click="handleSelect"
        >
          Select
        </UiButton>
      </div>
    </template>
  </Modal>
</template>