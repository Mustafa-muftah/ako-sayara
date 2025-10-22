<template>
  <div class="language-switcher">
    <select v-model="currentLocale" @change="changeLocale" class="p-2 border rounded">
      <option v-for="loc in locales" :key="loc.code" :value="loc.code">
        {{ loc.name }}
      </option>
    </select>
  </div>
</template>

<script setup>
const { locales, locale, setLocale } = useI18n()

const currentLocale = ref(locale.value)

const changeLocale = () => {
  setLocale(currentLocale.value)
  // Update document direction
  const selectedLocale = locales.value.find(l => l.code === currentLocale.value)
  if (selectedLocale) {
    document.dir = selectedLocale.dir || 'ltr'
  }
}
</script>

<style scoped>
.language-switcher {
  display: inline-block;
  margin-top: 1rem;
}
</style>
