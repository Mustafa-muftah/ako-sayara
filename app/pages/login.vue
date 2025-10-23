<template>
  <section class="min-h-screen flex items-center justify-center bg-background-light relative overflow-hidden">
    <div class="absolute top-0 right-0 w-96 h-96 opacity-20">
      <img src="/assets/imgs/Pattern-of-login.jpg" alt="Login Grid" class="w-full h-full object-cover">
      <img src="/assets/imgs/back-pattern.png" alt="Login Grid" class="w-full h-full object-cover">
    </div>
    <LoginForm />
  </section>
</template>

<script setup>
import LoginForm from '@/components/login/LoginForm.vue'

// Disable default layout for this page
definePageMeta({
  layout: false,
  name: 'login'
})

// Ensure page is properly registered
useHead({
  title: 'Login - Ako Sayara'
})
</script>
