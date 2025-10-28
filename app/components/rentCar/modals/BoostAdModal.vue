<!-- app/components/rent-car/modals/BoostAdModal.vue -->
<script setup lang="ts">
import { ref, watch } from 'vue'
 import IconCheckCircle from '~icons/solar/check-circle-linear'
import Modal from '@/components/ui/modal/Modal.vue'
import { UiButton } from '@/components/ui/button'

interface Props {
  open: boolean
  appBoostDuration?: number | null
  socialBoostDuration?: number | null
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'update:open', value: boolean): void
  (e: 'update:appBoostDuration', value: number | null): void
  (e: 'update:socialBoostDuration', value: number | null): void
  (e: 'skip'): void
  (e: 'next'): void
}>()

const appBoost = ref<number | null>(props.appBoostDuration || null)
const socialBoost = ref<number | null>(props.socialBoostDuration || null)

const durations = [
  { value: 7, label: '7 Day' },
  { value: 14, label: '14 Day' },
  { value: 30, label: '30 Day' }
]

const handleSkip = () => {
  appBoost.value = null
  socialBoost.value = null
  emit('update:appBoostDuration', null)
  emit('update:socialBoostDuration', null)
  emit('skip')
}

const handleNext = () => {
  emit('update:appBoostDuration', appBoost.value)
  emit('update:socialBoostDuration', socialBoost.value)
  emit('next')
}

watch([appBoost, socialBoost], () => {
  emit('update:appBoostDuration', appBoost.value)
  emit('update:socialBoostDuration', socialBoost.value)
})
</script>

<template>
  <Modal :open="open" title="Show your ad everywhere" @update:open="emit('update:open', $event)">
    <div class="space-y-6">
      <div class="space-y-4">
        <h4 class="text-16 font-semibold text-text-title">
          Would you like to boost your ad?
        </h4>
        
        <p class="text-14 text-brand-primary">You will get</p>

        <div class="flex gap-2">
          <button
            v-for="duration in durations"
            :key="`app-${duration.value}`"
            @click="appBoost = duration.value"
            :class="[
              'flex-1 h-10 rounded-xl border transition-all text-14 font-medium',
              appBoost === duration.value
                ? 'bg-brand-primary/10 border-brand-primary text-brand-primary'
                : 'bg-white border-text-hint/20 text-text-body hover:border-brand-primary/50'
            ]"
          >
            {{ duration.label }}
          </button>
        </div>

        <div class="space-y-2">
          <div class="flex items-start gap-2">
            <component :is="IconCheckCircle" class="w-5 h-5 text-text-body flex-shrink-0 mt-0.5" />
            <span class="text-14 text-text-body">
              Promotes your advert inside the Ako Sayara app
            </span>
          </div>
          <div class="flex items-start gap-2">
            <component :is="IconCheckCircle" class="w-5 h-5 text-text-body flex-shrink-0 mt-0.5" />
            <span class="text-14 text-text-body">
              Push it to the top of search results for more visibility
            </span>
          </div>
        </div>

        <div class="flex gap-3">
          <button
            @click="appBoost = null"
            :class="[
              'flex-1 h-12 rounded-xl border-2 font-medium text-14 transition-all',
              appBoost === null
                ? 'border-brand-primary text-brand-primary bg-brand-primary/5'
                : 'border-text-hint/20 text-text-body hover:border-brand-primary/50'
            ]"
          >
            No
          </button>
          <button
            @click="appBoost = appBoost || 30"
            :class="[
              'flex-1 h-12 rounded-xl border-2 font-medium text-14 transition-all',
              appBoost !== null
                ? 'border-brand-primary text-brand-primary bg-brand-primary/5'
                : 'border-text-hint/20 text-text-body hover:border-brand-primary/50'
            ]"
          >
            Yes
          </button>
        </div>
      </div>

      <div class="border-t border-text-hint/10" />

      <div class="space-y-4">
        <h4 class="text-16 font-semibold text-text-title">
          Would you like to promote your ad on Social media?
        </h4>
        
        <p class="text-14 text-brand-primary">You will get</p>

        <div class="flex gap-2">
          <button
            v-for="duration in durations"
            :key="`social-${duration.value}`"
            @click="socialBoost = duration.value"
            :class="[
              'flex-1 h-10 rounded-xl border transition-all text-14 font-medium',
              socialBoost === duration.value
                ? 'bg-brand-primary/10 border-brand-primary text-brand-primary'
                : 'bg-white border-text-hint/20 text-text-body hover:border-brand-primary/50'
            ]"
          >
            {{ duration.label }}
          </button>
        </div>

        <div class="space-y-2">
          <div class="flex items-start gap-2">
            <component :is="IconCheckCircle" class="w-5 h-5 text-text-body flex-shrink-0 mt-0.5" />
            <span class="text-14 text-text-body">
              Promotes your advert on social media platforms
            </span>
          </div>
          <div class="flex items-start gap-2">
            <component :is="IconCheckCircle" class="w-5 h-5 text-text-body flex-shrink-0 mt-0.5" />
            <span class="text-14 text-text-body">
              Reach a wider audience beyond the app
            </span>
          </div>
        </div>

        <div class="flex gap-3">
          <button
            @click="socialBoost = null"
            :class="[
              'flex-1 h-12 rounded-xl border-2 font-medium text-14 transition-all',
              socialBoost === null
                ? 'border-brand-primary text-brand-primary bg-brand-primary/5'
                : 'border-text-hint/20 text-text-body hover:border-brand-primary/50'
            ]"
          >
            No
          </button>
          <button
            @click="socialBoost = socialBoost || 30"
            :class="[
              'flex-1 h-12 rounded-xl border-2 font-medium text-14 transition-all',
              socialBoost !== null
                ? 'border-brand-primary text-brand-primary bg-brand-primary/5'
                : 'border-text-hint/20 text-text-body hover:border-brand-primary/50'
            ]"
          >
            Yes
          </button>
        </div>
      </div>
    </div>

    <template #footer>
      <div class="flex gap-3">
        <UiButton variant="outline" size="lg" class="flex-1" @click="handleSkip">
          Skip
        </UiButton>
        <UiButton variant="default" size="lg" class="flex-1" @click="handleNext">
          Next
        </UiButton>
      </div>
    </template>
  </Modal>
</template>