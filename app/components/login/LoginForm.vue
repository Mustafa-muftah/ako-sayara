<template>
  <div
    class="rounded-2xl shadow-[0_0_20px_rgba(0,0,0,0.1)] p-4 w-full max-w-md"
  >
    <div class="bg-white rounded-2xl p-8">
      <div class="mb-5">
        <div class="flex items-center justify-center gap-3 mb-4">
          <img
            src="/assets/imgs/Signature.png"
            alt="Ako Sayara"
            class="w-[180px] h-[52px]"
          />
        </div>
        <h2
          class="text-xl font-semibold text-[#1F1F1EDE] mb-2"
          :class="typography.getFontFamily()"
        >
          {{ locale === "en" ? "Login" : "تسجيل الدخول" }}
        </h2>
        <p class="text-gray-400" :class="typography.getFontFamily()">
          {{
            locale === "en"
              ? "Login and unlock your next ride."
              : "سجل دخولك واكتشف رحلتك القادمة."
          }}
        </p>
      </div>

      <!-- Login Form -->
      <form @submit.prevent="handleLogin" class="space-y-6">
        <!-- Phone/Email Field -->
        <div class="relative">
          <!-- Dynamic Icon based on input type -->
          <div class="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
            <SolarPhone v-if="!isEmailInput" :size="18" class="text-gray-400" />
            <SolarLetter v-else :size="18" class="text-gray-400" />
          </div>
          <!-- Vertical Separator Line -->
          <div
            class="absolute left-12 top-1/2 transform -translate-y-1/2 w-px h-6 bg-gray-300"
          ></div>

          <!-- Floating Label -->
          <div
            v-if="form.email.trim()"
            class="absolute left-16 top-1 text-xs text-gray-500 px-1 z-10 transition-all duration-200"
          >
            {{
              isEmailInput
                ? locale === "en"
                  ? "Email"
                  : "البريد الإلكتروني"
                : locale === "en"
                ? "Phone number"
                : "رقم الهاتف"
            }}
          </div>

          <!-- Input Field -->
          <input
            v-model="form.email"
            type="text"
            required
            class="w-full pl-16 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-0 focus:border-brand-primary transition-colors text-gray-700 bg-white placeholder-gray-400"
            :placeholder="
              locale === 'en'
                ? 'Phone number or email'
                : 'رقم الهاتف أو البريد الإلكتروني'
            "
            @input="checkInputType"
            @focus="checkInputType"
            @blur="checkInputType"
          />
        </div>

        <!-- Login Button -->
        <button
          type="submit"
          :disabled="isLoading || !form.email.trim()"
          :class="[
            'w-full py-4 px-4 rounded-xl focus:ring-2 focus:ring-offset-2 transition-all disabled:cursor-not-allowed flex items-center justify-center gap-2 font-medium shadow-lg',
            form.email.trim()
              ? 'bg-main-gradient text-white hover:opacity-90 focus:ring-blue-300'
              : 'bg-gray-200 text-gray-600 hover:bg-gray-400 focus:ring-gray-300',
          ]"
        >
          <Spinner
            v-if="isLoading"
            size="sm"
            :color="form.email.trim() ? 'white' : 'gray'"
          />
          {{
            isLoading
              ? locale === "en"
                ? ""
                : "جاري تسجيل الدخول..."
              : locale === "en"
              ? "Login"
              : "تسجيل الدخول"
          }}
        </button>
      </form>

      <!-- Sign Up Link -->
      <div class="mt-8 text-center">
        <p class="text-gray-500" :class="typography.getFontFamily()">
          {{ locale === "en" ? "Don't have account?" : "ليس لديك حساب؟" }}
          <a
            href="#"
            class="text-blue-600 hover:text-blue-700 transition-colors font-medium"
            style="color: #2386f0"
          >
            {{ locale === "en" ? "Sign up" : "إنشاء حساب" }}
          </a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import LanguageSwitch from "@/components/common/LanguageSwitch.vue";
import Spinner from "@/components/ui/Spinner.vue";

const { t, locale } = useI18n();
const typography = useTypography();

// Form data
const form = ref({
  email: "",
  password: "",
  rememberMe: false,
});

// UI state
const showPassword = ref(false);
const isLoading = ref(false);
const isEmailInput = ref(false);
const isInputFilled = ref(false);

// Check input type function
const checkInputType = () => {
  const value = form.value.email.trim();

  // Check if input is filled
  isInputFilled.value = value.length > 0;

  // Check if input contains @ symbol (email) or only numbers (phone)
  if (value.includes("@")) {
    isEmailInput.value = true;
  } else if (/^\d+$/.test(value) && value.length > 0) {
    isEmailInput.value = false;
  } else if (value.length === 0) {
    isEmailInput.value = false; // Default to phone icon when empty
  }
};

// Grid pattern function
const getGridCellClass = (index) => {
  // Create the path pattern as shown in the design
  const pathCells = [1, 2, 7, 8, 13, 14, 19, 20, 25, 26, 31, 32];
  if (pathCells.includes(index)) {
    return "border-blue-500 border-2";
  }
  return "border-gray-200";
};

// Login handler
const handleLogin = async () => {
  isLoading.value = true;

  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Here you would typically make an API call to authenticate
    console.log("Login attempt:", form.value);

    // Redirect to verification page
    await navigateTo("/verify");
  } catch (error) {
    console.error("Login error:", error);
    alert(
      locale.value === "en"
        ? "Login failed. Please try again."
        : "فشل تسجيل الدخول. حاول مرة أخرى."
    );
  } finally {
    isLoading.value = false;
  }
};
</script>
