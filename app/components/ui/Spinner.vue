<template>
  <div :class="containerClasses">
    <div :class="spinnerClasses" :style="spinnerStyle">
      <div 
        v-for="(dot, index) in dots" 
        :key="index"
        :class="dotClasses"
        :style="getDotStyle(index)"
      ></div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg', 'xl'].includes(value)
  },
  color: {
    type: String,
    default: 'blue',
    validator: (value) => ['blue', 'white', 'gray', 'brand'].includes(value)
  }
})

// Number of dots based on size
const dots = computed(() => {
  const dotCounts = {
    sm: 4,
    md: 5,
    lg: 6,
    xl: 8
  }
  return Array(dotCounts[props.size]).fill(0)
})

// Container classes
const containerClasses = computed(() => {
  return 'inline-flex items-center justify-center'
})

// Spinner container classes
const spinnerClasses = computed(() => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  }
  return `relative ${sizes[props.size]}`
})

// Spinner style
const spinnerStyle = computed(() => {
  return {
    animation: 'spin 1.2s linear infinite'
  }
})

// Dot classes
const dotClasses = computed(() => {
  const colors = {
    blue: 'bg-blue-500',
    white: 'bg-white',
    gray: 'bg-gray-500',
    brand: 'bg-brand-primary'
  }
  return `absolute w-1 h-1 rounded-full ${colors[props.color]}`
})

// Dot positioning
const getDotStyle = (index) => {
  const totalDots = dots.value.length
  const angle = (360 / totalDots) * index
  const radius = props.size === 'sm' ? 6 : props.size === 'md' ? 8 : props.size === 'lg' ? 10 : 14
  
  return {
    transform: `rotate(${angle}deg) translateY(-${radius}px)`,
    animationDelay: `${index * 0.1}s`,
    animation: 'pulse 1.2s ease-in-out infinite'
  }
}
</script>

<style scoped>
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}
</style>
