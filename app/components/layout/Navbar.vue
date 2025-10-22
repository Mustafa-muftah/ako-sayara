<script setup lang="ts">
import LanguageSwitch from '@/components/common/LanguageSwitch.vue';

</script>

<template>
  <header class="bg-card-gray p-4 flex justify-between items-center">
    <div class="flex items-center gap-3">
      <SolarHome :size="24" class="text-brand-primary" />
      <p class="text-title font-medium">Navbar</p>
    </div>
    
    <div class="flex items-center gap-4">
      <SolarSettings :size="20" class="text-body" />
      <SolarNotification :size="20" class="text-body" />
      <SolarUser :size="20" class="text-body" />
      <LanguageSwitch/>
    </div>
  </header>
</template>
  