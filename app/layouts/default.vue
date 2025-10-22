<template>
    <div class="flex flex-col min-h-screen">
      <Navbar />
  
      <main class="flex-grow">
        <slot />
      </main>
  
      <Footer />
    </div>
  </template>
  
  <script setup lang="ts">
  import Navbar from '@/components/layout/Navbar.vue'
  import Footer from '@/components/layout/Footer.vue'

  const { locale, locales } = useI18n()

  const updateDirection = () => {
    const currentLocale = locales.value.find(l => l.code === locale.value)
    document.dir = currentLocale?.dir || 'ltr'
  }

  onMounted(updateDirection)
  watch(locale, updateDirection)
  </script>
  