<script setup lang="ts">
import { ref } from 'vue'
import IconChevronDown from '~icons/solar/alt-arrow-down-linear'

interface Props {
  title: string
  defaultOpen?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  defaultOpen: true
})

const isOpen = ref(props.defaultOpen)

const toggle = () => {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <div class="bg-white rounded-2xl overflow-hidden mb-4">
    <button
      @click="toggle"
      class="w-full flex items-center justify-between px-4 py-4 hover:bg-bg-card-gray/30 transition-colors"
    >
      <h3 class="text-16 font-semibold text-text-title">
        {{ title }}
      </h3>
      
      <component
        :is="IconChevronDown"
        :class="[
          'w-5 h-5 text-text-body transition-transform duration-200',
          isOpen ? 'rotate-180' : ''
        ]"
      />
    </button>

    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      leave-active-class="transition-all duration-200 ease-in"
      enter-from-class="max-h-0 opacity-0"
      leave-to-class="max-h-0 opacity-0"
      enter-to-class="max-h-[3000px] opacity-100"
      leave-from-class="max-h-[3000px] opacity-100"
    >
      <div v-show="isOpen" class="px-4 pb-4">
        <slot />
      </div>
    </Transition>
  </div>
</template>