<!-- app/components/rent-car/modals/PaymentSummaryModal.vue -->
<script setup lang="ts">
import Modal from '@/components/ui/modal/Modal.vue'
import { UiButton } from '@/components/ui/button'

interface Props {
  open: boolean
  planName?: string
  planPrice?: number
  appBoostPrice?: number
  socialBoostPrice?: number
  tax?: number
  total?: number
}

const props = withDefaults(defineProps<Props>(), {
  planPrice: 0,
  appBoostPrice: 0,
  socialBoostPrice: 0,
  tax: 0,
  total: 0
})

const emit = defineEmits<{
  (e: 'update:open', value: boolean): void
  (e: 'cancel'): void
  (e: 'pay'): void
}>()

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-US').format(price)
}
</script>

<template>
  <Modal :open="open" title="Payment" @update:open="emit('update:open', $event)">
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <span class="text-14 text-text-body">Plan name</span>
        <div class="flex items-baseline gap-1">
          <span class="text-12 text-text-hint">IDQ</span>
          <span class="text-14 font-medium text-text-body">
            {{ formatPrice(planPrice) }}
          </span>
        </div>
      </div>

      <div v-if="appBoostPrice > 0" class="flex items-center justify-between">
        <span class="text-14 text-text-body">Ad boost</span>
        <div class="flex items-baseline gap-1">
          <span class="text-12 text-text-hint">IDQ</span>
          <span class="text-14 font-medium text-text-body">
            {{ formatPrice(appBoostPrice) }}
          </span>
        </div>
      </div>

      <div v-if="socialBoostPrice > 0" class="flex items-center justify-between">
        <span class="text-14 text-text-body">Social media boost</span>
        <div class="flex items-baseline gap-1">
          <span class="text-12 text-text-hint">IDQ</span>
          <span class="text-14 font-medium text-text-body">
            {{ formatPrice(socialBoostPrice) }}
          </span>
        </div>
      </div>

      <div class="flex items-center justify-between">
        <span class="text-14 text-text-body">Tax (15%)</span>
        <div class="flex items-baseline gap-1">
          <span class="text-12 text-text-hint">IDQ</span>
          <span class="text-14 font-medium text-text-body">
            {{ formatPrice(tax) }}
          </span>
        </div>
      </div>

      <div class="border-t border-text-hint/10 pt-3">
        <div class="flex items-center justify-between">
          <span class="text-16 font-semibold text-text-title">Total price</span>
          <div class="flex items-baseline gap-1">
            <span class="text-14 text-text-hint">IDQ</span>
            <span class="text-20 font-bold text-text-title">
              {{ formatPrice(total) }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <template #footer>
      <div class="flex gap-3">
        <UiButton variant="outline" size="lg" class="flex-1" @click="emit('cancel')">
          cancel
        </UiButton>
        <UiButton variant="default" size="lg" class="flex-1" @click="emit('pay')">
          Pay
        </UiButton>
      </div>
    </template>
  </Modal>
</template>