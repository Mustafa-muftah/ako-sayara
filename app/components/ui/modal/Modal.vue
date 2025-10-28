<!-- app/components/ui/Modal.vue -->
<script setup lang="ts">
interface Props {
  open: boolean
  title?: string
  showHandle?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showHandle: true
})

const emit = defineEmits<{
  'update:open': [value: boolean]
  'close': []
}>()

const handleBackdropClick = () => {
  emit('update:open', false)
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-200"
      leave-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
        @click="handleBackdropClick"
      >
        <div class="absolute inset-0 bg-black-50" />

        <div
          class="relative bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
          @click.stop
        >
          <div v-if="showHandle" class="flex justify-center pt-3 pb-2 sm:hidden">
            <div class="w-10 h-1 bg-text-hint/30 rounded-full" />
          </div>

          <div v-if="title" class="px-6 py-4 border-b border-text-hint/10">
            <h3 class="text-18 font-semibold text-text-title">
              {{ title }}
            </h3>
          </div>

          <div class="px-6 py-6">
            <slot />
          </div>

          <div v-if="$slots.footer" class="px-6 py-4 border-t border-text-hint/10">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>