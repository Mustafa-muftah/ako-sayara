<!-- app/components/rent-car/PaymentStep.vue -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import PaymentPlanCard from '@/components/rentCar/PaymentPlanCard.vue'
import BoostAdModal from '@/components/rentCar/modals/BoostAdModal.vue'
import PaymentSummaryModal from '@/components/rentCar/modals/PaymentSummaryModal.vue'
import { useRentCarStore } from '@/stores/rentCar'

const store = useRentCarStore()

const showBoostModal = ref(false)
const showPaymentModal = ref(false)

const paymentPlans = ref([
  {
    id: 'basic-14',
    name: 'Basic plan',
    duration: '14 Days',
    price: 200000,
    features: ['Listed on desktop & mobile', 'up to 100 photos']
  },
  {
    id: 'premium-14',
    name: 'Premium plan',
    duration: '14 Days',
    price: 350000,
    features: ['Listed on desktop & mobile', 'up to 200 photos', 'Featured placement']
  },
  {
    id: 'basic-30',
    name: 'Basic plan',
    duration: '30 Days',
    price: 350000,
    features: ['Listed on desktop & mobile', 'up to 100 photos']
  }
])

const selectedPlanData = computed(() => {
  return paymentPlans.value.find(plan => plan.id === store.formData.payment.planId)
})

const boostPrices = {
  app: { 7: 100000, 14: 150000, 30: 250000 },
  social: { 7: 100000, 14: 150000, 30: 250000 }
}

const appBoostPrice = computed(() => {
  const duration = store.formData.payment.appBoostDuration
  return duration ? boostPrices.app[duration as keyof typeof boostPrices.app] || 0 : 0
})

const socialBoostPrice = computed(() => {
  const duration = store.formData.payment.socialBoostDuration
  return duration ? boostPrices.social[duration as keyof typeof boostPrices.social] || 0 : 0
})

const taxAmount = computed(() => {
  const subtotal = (selectedPlanData.value?.price || 0) + appBoostPrice.value + socialBoostPrice.value
  return Math.round(subtotal * 0.15)
})

const totalAmount = computed(() => {
  return (selectedPlanData.value?.price || 0) + appBoostPrice.value + socialBoostPrice.value + taxAmount.value
})

const selectPlan = (planId: string) => {
  store.updatePayment({ planId })
  showBoostModal.value = true
}

const handleBoostSkip = () => {
  showBoostModal.value = false
  showPaymentModal.value = true
}

const handleBoostNext = () => {
  showBoostModal.value = false
  showPaymentModal.value = true
}

const handlePayment = async () => {
  showPaymentModal.value = false
  await store.submitForm()
}
</script>

<template>
  <div class="flex flex-col h-full">
    <div class="flex-1 overflow-y-auto px-6 py-6 space-y-4">
      <PaymentPlanCard
        v-for="plan in paymentPlans"
        :key="plan.id"
        :plan="plan"
        :selected="store.formData.payment.planId === plan.id"
        @select="selectPlan"
      />
    </div>

    <BoostAdModal
      v-model:open="showBoostModal"
      :app-boost-duration="store.formData.payment.appBoostDuration"
      :social-boost-duration="store.formData.payment.socialBoostDuration"
      @update:app-boost-duration="store.updatePayment({ appBoostDuration: $event })"
      @update:social-boost-duration="store.updatePayment({ socialBoostDuration: $event })"
      @skip="handleBoostSkip"
      @next="handleBoostNext"
    />

    <PaymentSummaryModal
      v-model:open="showPaymentModal"
      :plan-name="selectedPlanData?.name"
      :plan-price="selectedPlanData?.price"
      :app-boost-price="appBoostPrice"
      :social-boost-price="socialBoostPrice"
      :tax="taxAmount"
      :total="totalAmount"
      @cancel="showPaymentModal = false"
      @pay="handlePayment"
    />
  </div>
</template>