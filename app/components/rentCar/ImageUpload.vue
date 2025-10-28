<!-- app/components/rent-car/ImageUpload.vue -->
<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import IconGalleryAdd from '~icons/solar/gallery-add-linear'
import IconCloseCircle from '~icons/solar/close-circle-bold'

interface Props {
  modelValue?: File | string | null
  label?: string
  size?: 'small' | 'large'
}

const props = withDefaults(defineProps<Props>(), { size: 'small' })
const emit = defineEmits<{ (e: 'update:modelValue', value: File | string | null): void }>()

const fileInput = ref<HTMLInputElement | null>(null)
const imageUrl = ref<string>('')
const hasImage = computed(() => !!props.modelValue || !!imageUrl.value)

const triggerUpload = () => fileInput.value?.click()

const handleFileChange = (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (file) {
    imageUrl.value = URL.createObjectURL(file)
    emit('update:modelValue', file)
  }
}

const removeImage = (event: Event) => {
  event.stopPropagation()
  imageUrl.value = ''
  emit('update:modelValue', null)
  if (fileInput.value) fileInput.value.value = ''
}

watch(() => props.modelValue, (newValue) => {
  if (typeof newValue === 'string') imageUrl.value = newValue
  else if (!newValue) imageUrl.value = ''
})
</script>

<template>
  <div
    @click="triggerUpload"
    :class="[
      'relative rounded-2xl overflow-hidden cursor-pointer transition-all hover:opacity-90',
      size === 'large' ? 'h-48 w-full' : 'h-24 w-24',
      hasImage ? 'bg-transparent' : 'bg-bg-card-gray border-2 border-dashed border-text-hint/30 hover:border-brand-primary'
    ]"
  >
    <div v-if="!hasImage" class="flex flex-col items-center justify-center h-full gap-2">
      <component :is="IconGalleryAdd" class="w-8 h-8 text-brand-primary" />
      <span v-if="label" class="text-12 text-text-hint font-medium text-center px-2">{{ label }}</span>
    </div>

    <div v-else class="relative w-full h-full group">
      <img :src="imageUrl" :alt="label" class="w-full h-full object-cover" />
      <button
        @click="removeImage"
        class="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 flex items-center justify-center hover:bg-red-500 transition-colors opacity-0 group-hover:opacity-100"
      >
        <component :is="IconCloseCircle" class="w-5 h-5 text-white" />
      </button>
    </div>

    <input ref="fileInput" type="file" accept="image/*" class="hidden" @change="handleFileChange" />
  </div>
</template>