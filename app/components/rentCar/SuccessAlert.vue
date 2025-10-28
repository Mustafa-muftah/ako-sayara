<!-- app/components/rent-car/SuccessAlert.vue -->
<script setup lang="ts">
import IconCheckCircle from '~icons/solar/check-circle-bold'

interface Props {
  title?: string
  message?: string
}

withDefaults(defineProps<Props>(), {
  title: 'The ad was successfully Published',
  message: 'You can see it in your ads Under review'
})
</script>

<template>
  <div class="bg-white rounded-2xl p-4 flex items-start gap-3 shadow-sm border border-green-100">
    <div class="flex-shrink-0 w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
      <component
        :is="IconCheckCircle"
        class="w-6 h-6 text-green-500"
      />
    </div>

    <div class="flex-1 min-w-0">
      <h4 class="text-14 font-semibold text-text-title mb-1">
        {{ title }}
      </h4>
      <p class="text-12 text-text-body">
        {{ message }}
      </p>
    </div>
  </div>
</template>