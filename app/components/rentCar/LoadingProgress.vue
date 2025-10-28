<!-- app/components/rent-car/LoadingProgress.vue -->
<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

interface Props {
  messages?: string[]
  duration?: number
}

const props = withDefaults(defineProps<Props>(), {
  messages: () => [
    'Thanks for trusting Ako Sayara, your listing will be ready with verified details in just a moment.',
    'Sit back while we use the latest technology to find the most accurate information for your vehicle.',
    'Our advanced AI is working now to check every detail and make sure your car listing stands out.'
  ],
  duration: 6000
})

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const progress = ref(0)
const currentMessageIndex = ref(0)
const circumference = 2 * Math.PI * 56

const dashOffset = computed(() => {
  return circumference - (progress.value / 100) * circumference
})

const currentMessage = computed(() => {
  return props.messages[currentMessageIndex.value]
})

let progressInterval: NodeJS.Timeout | null = null
let messageInterval: NodeJS.Timeout | null = null

onMounted(() => {
  const progressStep = 100 / (props.duration / 100)
  progressInterval = setInterval(() => {
    if (progress.value < 100) {
      progress.value = Math.min(100, progress.value + progressStep)
    } else {
      if (progressInterval) clearInterval(progressInterval)
      emit('complete')
    }
  }, 100)

  const messageDelay = props.duration / props.messages.length
  messageInterval = setInterval(() => {
    if (currentMessageIndex.value < props.messages.length - 1) {
      currentMessageIndex.value++
    } else {
      if (messageInterval) clearInterval(messageInterval)
    }
  }, messageDelay)
})

onUnmounted(() => {
  if (progressInterval) clearInterval(progressInterval)
  if (messageInterval) clearInterval(messageInterval)
})
</script>

<template>
  <div class="fixed inset-0 bg-bg-main flex items-center justify-center z-50">
    <div class="flex flex-col items-center gap-8 px-6">
      <div class="relative w-32 h-32">
        <svg class="w-32 h-32 transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="56"
            stroke="currentColor"
            stroke-width="8"
            fill="none"
            class="text-text-hint/20"
          />
          <circle
            cx="64"
            cy="64"
            r="56"
            stroke="url(#gradient)"
            stroke-width="8"
            fill="none"
            stroke-linecap="round"
            :stroke-dasharray="circumference"
            :stroke-dashoffset="dashOffset"
            class="transition-all duration-500 ease-out"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#3B82F6;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#06B6D4;stop-opacity:1" />
            </linearGradient>
          </defs>
        </svg>

        <div class="absolute inset-0 flex items-center justify-center">
          <span class="text-32 font-bold text-brand-primary">
            {{ progress }}%
          </span>
        </div>
      </div>

      <div class="text-center space-y-2">
        <p class="text-16 font-medium text-text-title">
          {{ currentMessage }}
        </p>
      </div>
    </div>
  </div>
</template>