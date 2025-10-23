<script setup lang="ts">
import LanguageSwitch from '@/components/common/LanguageSwitch.vue';

const { locale } = useI18n()
</script>

<template>
  <header class="bg-card-gray p-4 flex justify-between items-center">
    <div class="flex items-center gap-3">
      <NuxtLink to="/" class="flex items-center gap-3 hover:opacity-80 transition-opacity">
        <SolarHome :size="24" class="text-brand-primary" />
        <p class="text-title font-medium">Ako Sayara</p>
      </NuxtLink>
    </div>
    
    <div class="flex items-center gap-4">
      <SolarSettings :size="20" class="text-body hover:text-brand-primary transition-colors cursor-pointer" />
      <SolarChatRound :size="20" class="text-body hover:text-brand-primary transition-colors cursor-pointer" />
      <SolarUser :size="20" class="text-body hover:text-brand-primary transition-colors cursor-pointer" />
      
      <!-- Login Link -->
      <NuxtLink to="/login" class="bg-brand-primary text-white px-4 py-2 rounded-lg hover:bg-brand-secondary transition-colors font-medium">
        {{ locale === 'en' ? 'Login' : 'تسجيل الدخول' }}
      </NuxtLink>

      <LanguageSwitch/>
    </div>
  </header>
</template>
  