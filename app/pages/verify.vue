<template>
  <VerificationForm />
</template>

<script setup>
import VerificationForm from '@/components/login/VerificationForm.vue'

// Disable default layout for this page
definePageMeta({
  layout: false,
  name: 'verify'
})

// Ensure page is properly registered
useHead({
  title: 'Verify Code - Ako Sayara'
})
</script>
