<!-- app/pages/rent-your-car.vue -->
<script setup lang="ts">
import IconGalleryAdd from '~icons/solar/gallery-add-linear'
import IconCar from '~icons/solar/car-linear'
import IconCardSend from '~icons/solar/card-send-linear'
import IconArrowLeft from '~icons/solar/alt-arrow-left-linear'
import StepIndicator from '@/components/rentCar/StepIndicator.vue'
import PicturesStep from '@/components/rentCar/steps/PicturesStep.vue'
import CarDetailsStep from '@/components/rentCar/steps/CarDetailsStep.vue'
import PaymentStep from '@/components/rentCar/steps/PaymentStep.vue'
import LoadingProgress from '@/components/rentCar/LoadingProgress.vue'
import SuccessAlert from '@/components/rentCar/SuccessAlert.vue'
import { useRentCarStore } from '@/stores/rentCar'

definePageMeta({
  layout: false
})

useHead({
  title: 'Rent Your Car - Ako Sayara'
})

const store = useRentCarStore()

const steps = [
  { id: 'pictures', title: 'pictures', icon: IconGalleryAdd },
  { id: 'details', title: 'car details', icon: IconCar },
  { id: 'payment', title: 'Payment', icon: IconCardSend }
]

const handleBack = () => {
  if (store.currentStep === 0) {
    navigateTo('/')
  } else {
    store.prevStep()
  }
}
</script>

<template>
  <!-- Loading State -->
  <LoadingProgress v-if="store.isSubmitting" />

  <!-- Success State -->
  <div v-else-if="store.isSuccess" class="min-h-screen bg-bg-main flex flex-col">
    <header class="sticky top-0 z-40 bg-white border-b border-text-hint/10">
      <div class="flex items-center justify-between px-4 py-4">
        <button
          @click="navigateTo('/')"
          class="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-bg-card-gray transition-colors"
        >
          <component :is="IconArrowLeft" class="w-6 h-6 text-text-body" />
        </button>
        <h1 class="text-18 font-semibold text-text-title">Rent your car</h1>
        <div class="w-10" />
      </div>

      <StepIndicator :steps="steps" :current-step="2" />
    </header>

    <main class="flex-1 px-6 py-6">
      <SuccessAlert />
    </main>
  </div>

  <!-- Form State -->
  <div v-else class="min-h-screen bg-bg-main flex flex-col">
    <header class="sticky top-0 z-40 bg-white border-b border-text-hint/10">
      <div class="flex items-center justify-between px-4 py-4">
        <button
          @click="handleBack"
          class="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-bg-card-gray transition-colors"
        >
          <component :is="IconArrowLeft" class="w-6 h-6 text-text-body" />
        </button>
        <h1 class="text-18 font-semibold text-text-title">Rent your car</h1>
        <div class="w-10" />
      </div>

      <StepIndicator :steps="steps" :current-step="store.currentStep" />
    </header>

    <main class="flex-1 overflow-hidden">
      <PicturesStep v-if="store.currentStep === 0" />
      <CarDetailsStep v-else-if="store.currentStep === 1" />
      <PaymentStep v-else-if="store.currentStep === 2" />
    </main>
  </div>
</template>