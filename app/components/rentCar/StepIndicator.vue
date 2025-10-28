<!-- app/components/rent-car/StepIndicator.vue -->
<script setup lang="ts">
import type { Step } from '~/types/rentCar'

interface Props {
  steps: Step[]
  currentStep: number
}

defineProps<Props>()
</script>

<template>
  <div class="flex items-center justify-center gap-2 px-6 py-4">
    <div v-for="(step, index) in steps" :key="step.id" class="flex items-center gap-2">
      <div class="flex flex-col items-center gap-1">
        <div
          :class="[
            'w-10 h-10 rounded-full flex items-center justify-center transition-all',
            index === currentStep ? 'bg-brand-primary' : index < currentStep ? 'bg-brand-primary' : 'bg-bg-card-gray'
          ]"
        >
          <component :is="step.icon" :class="['w-5 h-5', index <= currentStep ? 'text-white' : 'text-text-hint']" />
        </div>
        
        <span :class="['text-12 font-medium whitespace-nowrap', index === currentStep ? 'text-text-title' : 'text-text-hint']">
          {{ step.title }}
        </span>
      </div>

      <div v-if="index < steps.length - 1" class="flex items-center mx-1">
        <div :class="['h-0.5 w-8 sm:w-12 border-t-2 border-dashed', index < currentStep ? 'border-brand-primary' : 'border-text-hint/30']" />
      </div>
    </div>
  </div>
</template>