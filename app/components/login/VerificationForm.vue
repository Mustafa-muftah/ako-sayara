<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden" :dir="typography.getTextDirection()">
    <!-- Grid Pattern Background -->
    <div class="absolute top-0 right-0 w-96 h-96 opacity-20">
      <img src="/assets/imgs/Pattern-of-login.jpg" alt="Login Grid" class="w-full h-full object-cover">
      <img src="/assets/imgs/back-pattern.png" alt="Login Grid" class="w-full h-full object-cover">
    </div>
    
    <div class="flex items-center justify-center min-h-screen p-4 relative z-10">
      <div class="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <!-- Logo/Header -->
        <div class="mb-6">
          <div class="flex items-center justify-center gap-3 mb-4">
            <img src="/assets/imgs/Signature.png" alt="Ako Sayara" class="w-[180px] h-[52px]" />
          </div>
          <h2 class="text-2xl font-semibold  text-[#1F1F1EDE] mb-2" :class="typography.getFontFamily()">
            {{ locale === 'en' ? 'Enter code' : 'أدخل الكود' }}
          </h2>
          <p class="text-gray-400 text-md" :class="typography.getFontFamily()">
            {{ locale === 'en' ? 'A one time password has been sent to your WhatsApp.' : 'تم إرسال كلمة مرور لمرة واحدة إلى واتساب الخاص بك.' }}
          </p>
        </div>

        <!-- Verification Form -->
        <form @submit.prevent="handleVerification" class="space-y-6">
          <!-- Code Input Fields -->
          <div class="flex justify-center gap-3 mb-4">
            <input
              v-for="(digit, index) in code"
              :key="index"
              v-model="code[index]"
              type="text"
              maxlength="1"
              class="w-12 h-12 text-center text-xl font-bold border border-gray-300 rounded-lg focus:ring-0  focus:border-brand-primary focus:border-transparent transition-colors"
              @input="handleCodeInput(index, $event)"
              @keydown="handleKeyDown(index, $event)"
              @paste="handlePaste"
            />
          </div>

          <!-- Timer -->
          <div class="text-center mb-6">
            <span class="text-sm text-gray-500">
              {{ locale === 'en' ? 'Resend in' : 'إعادة الإرسال خلال' }}: 
              <span class="font-mono">{{ formatTime(timeLeft) }}</span>
            </span>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="isLoading || !isCodeComplete"
            :class="[
              'w-full py-4 px-4 rounded-xl focus:ring-2 focus:ring-offset-2 transition-all disabled:cursor-not-allowed flex items-center justify-center gap-2 font-medium shadow-lg',
              isCodeComplete 
                ? 'bg-main-gradient text-white hover:opacity-90 focus:ring-blue-300' 
                : 'bg-gray-200 text-gray-600 hover:bg-gray-400 focus:ring-gray-300'
            ]"
          >
            <Spinner v-if="isLoading" size="sm" :color="isCodeComplete ? 'white' : 'gray'" />
            {{  (locale === 'en' ? 'Submit' : 'إرسال') }}
          </button>
        </form>

        <!-- Resend Options -->
        <div class="mt-8 text-center space-y-3">
          <a href="#" class="block  transition-colors text-brand-secondary" >
            {{ locale === 'en' ? 'Resend on WhatsApp' : 'إعادة الإرسال على واتساب' }}
          </a>
          <a href="#" class="block  transition-colors text-brand-primary" >
            {{ locale === 'en' ? 'Resend on SMS' : 'إعادة الإرسال على الرسائل' }}
          </a>
        </div>

       
      </div>
    </div>
  </div>
</template>

<script setup>

import Spinner from '@/components/ui/Spinner.vue'

const { locale } = useI18n()
const typography = useTypography()

// Form data
const code = ref(['', '', '', '', '', ''])
const isLoading = ref(false)
const timeLeft = ref(300) // 5 minutes in seconds

// Computed
const isCodeComplete = computed(() => {
  return code.value.every(digit => digit !== '')
})

// Timer
let timer = null

onMounted(() => {
  startTimer()
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})

const startTimer = () => {
  timer = setInterval(() => {
    if (timeLeft.value > 0) {
      timeLeft.value--
    } else {
      clearInterval(timer)
    }
  }, 1000)
}

const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
}

// Code input handling
const handleCodeInput = (index, event) => {
  const value = event.target.value
  
  // Only allow numbers
  if (!/^\d*$/.test(value)) {
    event.target.value = code.value[index]
    return
  }
  
  code.value[index] = value
  
  // Auto-focus next input
  if (value && index < 5) {
    const nextInput = event.target.parentElement.children[index + 1]
    if (nextInput) {
      nextInput.focus()
    }
  }
}

const handleKeyDown = (index, event) => {
  // Handle backspace
  if (event.key === 'Backspace' && !code.value[index] && index > 0) {
    const prevInput = event.target.parentElement.children[index - 1]
    if (prevInput) {
      prevInput.focus()
    }
  }
}

const handlePaste = (event) => {
  event.preventDefault()
  const pastedData = event.clipboardData.getData('text')
  const digits = pastedData.replace(/\D/g, '').slice(0, 6)
  
  for (let i = 0; i < 6; i++) {
    code.value[i] = digits[i] || ''
  }
  
  // Focus last filled input
  const lastFilledIndex = Math.min(digits.length - 1, 5)
  const lastInput = event.target.parentElement.children[lastFilledIndex]
  if (lastInput) {
    lastInput.focus()
  }
}

// Verification handler
const handleVerification = async () => {
  if (!isCodeComplete.value) return
  
  isLoading.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const verificationCode = code.value.join('')
    console.log('Verification code:', verificationCode)
    
    // Show success message or redirect
    alert(locale.value === 'en' ? 'Verification successful!' : 'تم التحقق بنجاح!')
    
  } catch (error) {
    console.error('Verification error:', error)
    alert(locale.value === 'en' ? 'Verification failed. Please try again.' : 'فشل التحقق. حاول مرة أخرى.')
  } finally {
    isLoading.value = false
  }
}
</script>
