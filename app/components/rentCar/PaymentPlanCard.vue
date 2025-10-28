<!-- app/components/rent-car/PaymentPlanCard.vue -->
<script setup lang="ts">
import IconCheckCircle from '~icons/solar/check-circle-linear'
import type { PaymentPlan } from '~/types/rentCar'

interface Props {
  plan: PaymentPlan
  selected: boolean
}

defineProps<Props>()
const emit = defineEmits<{
  (e: 'select', planId: string): void
}>()

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-US').format(price)
}
</script>

<template>
  <div
    :class="[
      'rounded-2xl overflow-hidden transition-all',
      selected ? 'ring-2 ring-brand-primary' : ''
    ]"
  >
    <div class="relative h-20 bg-gradient-to-r from-blue-900 to-blue-600 flex items-center justify-center">
      <h3 class="text-18 font-semibold text-white">
        {{ plan.name }}
      </h3>
    </div>

    <div class="bg-white p-4 space-y-4">
      <div class="flex items-center justify-between">
        <span class="text-14 text-text-body">
          {{ plan.duration }}
        </span>
        <div class="flex items-baseline gap-1">
          <span class="text-12 text-text-hint">IQD</span>
          <span class="text-20 font-semibold text-brand-primary">
            {{ formatPrice(plan.price) }}
          </span>
        </div>
      </div>

      <div class="space-y-2">
        <div
          v-for="(feature, index) in plan.features"
          :key="index"
          class="flex items-start gap-2"
        >
          <component
            :is="IconCheckCircle"
            class="w-5 h-5 text-text-hint flex-shrink-0 mt-0.5"
          />
          <span class="text-14 text-text-body">
            {{ feature }}
          </span>
        </div>
      </div>

      <button
        @click="emit('select', plan.id)"
        :class="[
          'w-full h-12 rounded-xl font-medium text-14 transition-all',
          selected
            ? 'bg-brand-primary text-white'
            : 'bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20'
        ]"
      >
        {{ selected ? 'Selected' : 'Choose plan' }}
      </button>
    </div>
  </div>
</template>