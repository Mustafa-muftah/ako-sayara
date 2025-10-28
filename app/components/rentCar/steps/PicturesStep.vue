<!-- app/components/rent-car/PicturesStep.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import IconAddCircle from '~icons/solar/add-circle-linear'
import ImageUpload from '@/components/rent-car/ImageUpload.vue'
import { UiButton } from '@/components/ui/button'
import { useRentCarStore } from '@/stores/rentCar'

const store = useRentCarStore()

const mainPicture = computed({
  get: () => store.formData.pictures.mainPicture,
  set: (value) => store.updatePictures({ mainPicture: value })
})

const additionalPictures = computed({
  get: () => store.formData.pictures.additionalPictures,
  set: (value) => store.updatePictures({ additionalPictures: value })
})

const isValid = computed(() => {
  const pics = [mainPicture.value, ...additionalPictures.value].filter(Boolean)
  return pics.length >= 4
})

const addMorePhotos = () => {
  const current = [...additionalPictures.value]
  current.push(null)
  additionalPictures.value = current
}

const updateAdditionalPicture = (index: number, value: File | string | null) => {
  const current = [...additionalPictures.value]
  current[index] = value
  additionalPictures.value = current
}

const handleNext = () => {
  if (isValid.value) {
    store.nextStep()
  }
}

// Initialize with 3 empty slots
if (additionalPictures.value.length === 0) {
  additionalPictures.value = [null, null, null]
}
</script>

<template>
  <div class="flex flex-col h-full px-6 py-6">
    <p class="text-14 text-text-body mb-6">
      Upload your car images and let Ako Sayara AI simplify your car posting process
    </p>

    <div class="mb-4">
      <ImageUpload
        v-model="mainPicture"
        label="Main picture to the car"
        size="large"
      />
    </div>

    <div class="grid grid-cols-3 gap-3 mb-4">
      <ImageUpload
        v-for="(pic, index) in additionalPictures"
        :key="index"
        :model-value="pic"
        :label="`picture ${index + 2}`"
        size="small"
        @update:model-value="updateAdditionalPicture(index, $event)"
      />
    </div>

    <button
      @click="addMorePhotos"
      class="w-full h-12 rounded-xl border-2 border-dashed border-brand-primary bg-transparent flex items-center justify-center gap-2 text-brand-primary font-medium text-14 hover:bg-brand-primary/5 transition-colors mb-2"
    >
      <component :is="IconAddCircle" class="w-5 h-5" />
      more photos
    </button>

    <p v-if="!isValid" class="text-12 text-yellow-500 mb-6">
      You must upload at least 4 images
    </p>

    <div class="mb-6">
      <button
        class="w-full h-12 rounded-xl border-2 border-dashed border-text-hint/30 bg-transparent flex items-center justify-center gap-2 text-text-hint font-medium text-14 hover:bg-bg-card-gray transition-colors"
      >
        <component :is="IconAddCircle" class="w-5 h-5" />
        Video of the car (if available)
      </button>
    </div>

    <div class="flex gap-3 mt-auto">
      <UiButton variant="outline" size="lg" class="flex-1" @click="$router.back()">
        back
      </UiButton>
      
      <UiButton variant="default" size="lg" class="flex-1" :disabled="!isValid" @click="handleNext">
        Next
      </UiButton>
    </div>
  </div>
</template>