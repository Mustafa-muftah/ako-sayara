<!-- app/components/rent-car/modals/PhoneVerificationModal.vue -->
<script setup lang="ts">
import IconDangerTriangle from '~icons/solar/danger-triangle-bold'
import Modal from '@/components/ui/modal/Modal.vue'
import { UiButton } from '@/components/ui/button'

interface Props {
  open: boolean
  title?: string
  message?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Verify Phone Number',
  message: 'You must confirm your phone number to be able to publish your ad.'
})

const emit = defineEmits<{
  (e: 'update:open', value: boolean): void
  (e: 'cancel'): void
  (e: 'confirm'): void
}>()

const handleCancel = () => {
  emit('update:open', false)
  emit('cancel')
}

const handleConfirm = () => {
  emit('update:open', false)
  emit('confirm')
}
</script>

<template>
  <Modal :open="open" @update:open="emit('update:open', $event)">
    <div class="flex flex-col items-center gap-4">
      <div class="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
        <component
          :is="IconDangerTriangle"
          class="w-10 h-10 text-red-500"
        />
      </div>

      <h3 class="text-16 font-semibold text-text-title text-center">
        {{ title }}
      </h3>

      <p class="text-14 text-text-body text-center">
        {{ message }}
      </p>

      <div class="flex gap-3 w-full mt-2">
        <UiButton
          variant="outline"
          size="lg"
          class="flex-1"
          @click="handleCancel"
        >
          Cancel
        </UiButton>
        
        <UiButton
          variant="default"
          size="lg"
          class="flex-1"
          @click="handleConfirm"
        >
          Verify now
        </UiButton>
      </div>
    </div>
  </Modal>
</template>