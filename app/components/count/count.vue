<template>
    <div class="bg-main min-h-screen p-8" :dir="typography.getTextDirection()">
      <div class="max-w-4xl mx-auto space-y-8">
        <div class="bg-card-white rounded-lg p-6 shadow-sm">
          <h1 class="text-display text-title" :class="typography.getFontFamily()">
            {{ locale === 'en' ? 'Hello World!' : 'مرحباً بالعالم!' }}
          </h1>
          <p class="text-body text-body mt-2" :class="typography.getFontFamily()">
            {{ locale === 'en' ? 'Welcome to our application' : 'مرحباً بك في تطبيقنا' }}
          </p>
        </div>
        
        <div class="bg-card-gray rounded-lg p-6">
          <h2 class="text-heading text-title" :class="typography.getFontFamily()">
            {{ locale === 'en' ? 'Counter:' : 'العداد:' }} {{ counter.count }}
          </h2>
          <p class="text-body text-body mt-2" :class="typography.getFontFamily()">{{ t('home') }}</p>
          
          <div class="flex gap-3 mt-4">
            <Button @click="counter.increment" class="bg-brand-primary text-white hover:bg-brand-secondary flex items-center gap-2">
              <SolarAddCircle :size="16" />
              {{ locale === 'en' ? 'Increment' : 'زيادة' }}
            </Button>
            <Button @click="counter.decrement" class="bg-red-500 text-white hover:bg-red-600 flex items-center gap-2">
              <SolarMinusCircle :size="16" />
              {{ locale === 'en' ? 'Decrement' : 'تقليل' }}
            </Button>
          </div>
        </div>
        
        <div class="bg-card-white rounded-lg p-6 space-y-4">
          <h3 class="text-subheading text-title" :class="typography.getFontFamily()">
            {{ locale === 'en' ? 'Typography Examples' : 'أمثلة على الخطوط' }}
          </h3>
          
          <div class="space-y-3">
            <h1 class="text-display text-title" :class="typography.getFontFamily()">
              {{ locale === 'en' ? 'Display Text (24px)' : 'نص العرض (24px)' }}
            </h1>
            <h2 class="text-heading text-title" :class="typography.getFontFamily()">
              {{ locale === 'en' ? 'Heading Text (20px)' : 'نص العنوان (20px)' }}
            </h2>
            <h3 class="text-subheading text-title" :class="typography.getFontFamily()">
              {{ locale === 'en' ? 'Subheading (18px)' : 'العنوان الفرعي (18px)' }}
            </h3>
            <p class="text-body text-body" :class="typography.getFontFamily()">
              {{ locale === 'en' ? 'Body text (16px) - Regular paragraph text' : 'النص العادي (16px) - نص فقرة عادي' }}
            </p>
            <span class="text-caption text-hint" :class="typography.getFontFamily()">
              {{ locale === 'en' ? 'Caption text (14px)' : 'النص التوضيحي (14px)' }}
            </span>
            <small class="text-small text-hint" :class="typography.getFontFamily()">
              {{ locale === 'en' ? 'Small text (12px)' : 'النص الصغير (12px)' }}
            </small>
          </div>
        </div>
        
        <div class="bg-card-white rounded-lg p-6">
          <h3 class="text-subheading text-title mb-4" :class="typography.getFontFamily()">
            {{ locale === 'en' ? 'Figma Color Palette' : 'لوحة ألوان Figma' }}
          </h3>
          
          <div class="space-y-6">
            <div>
              <h4 class="text-body text-title mb-3" :class="typography.getFontFamily()">
                {{ locale === 'en' ? 'Car Colors' : 'ألوان السيارات' }}
              </h4>
              <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div class="bg-car-brands text-white p-4 rounded text-center">
                  <div class="text-caption font-medium">Car Brands</div>
                </div>
                <div class="bg-car-category text-white p-4 rounded text-center">
                  <div class="text-caption font-medium">Car Category</div>
                </div>
                <div class="bg-car-category-dark text-white p-4 rounded text-center">
                  <div class="text-caption font-medium">Category Dark</div>
                </div>
                <div class="bg-category-icon text-white p-4 rounded text-center">
                  <div class="text-caption font-medium">Category Icon</div>
                </div>
                <div class="bg-gradient-55 text-white p-4 rounded text-center">
                  <div class="text-caption font-medium">Gradient 55</div>
                </div>
                <div class="bg-gradient-purple-blue text-white p-4 rounded text-center">
                  <div class="text-caption font-medium">Purple Blue</div>
                </div>
              </div>
            </div>
            
            <div>
              <h4 class="text-body text-title mb-3" :class="typography.getFontFamily()">
                {{ locale === 'en' ? 'Brand Colors' : 'ألوان العلامة التجارية' }}
              </h4>
              <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div class="bg-brand-primary text-white p-4 rounded text-center">
                  <div class="text-caption font-medium">Primary</div>
                </div>
                <div class="bg-brand-secondary text-white p-4 rounded text-center">
                  <div class="text-caption font-medium">Secondary</div>
                </div>
                <div class="bg-brand-tertiary text-white p-4 rounded text-center">
                  <div class="text-caption font-medium">Tertiary</div>
                </div>
              </div>
            </div>
            
            <div>
              <h4 class="text-body text-title mb-3" :class="typography.getFontFamily()">
                {{ locale === 'en' ? 'Semantic Colors' : 'الألوان الدلالية' }}
              </h4>
              <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div class="bg-green-500 text-white p-4 rounded text-center">
                  <div class="text-caption font-medium">Success</div>
                </div>
                <div class="bg-red-500 text-white p-4 rounded text-center">
                  <div class="text-caption font-medium">Error</div>
                </div>
                <div class="bg-yellow-500 text-white p-4 rounded text-center">
                  <div class="text-caption font-medium">Warning</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="bg-card-white rounded-lg p-6">
          <h3 class="text-subheading text-title mb-4" :class="typography.getFontFamily()">
            {{ locale === 'en' ? 'Solar Icons Test' : 'اختبار أيقونات Solar' }}
          </h3>
          
          <div class="grid grid-cols-4 md:grid-cols-8 gap-4">
            <div class="flex flex-col items-center gap-2 p-3 bg-card-gray rounded">
              <SolarHome :size="24" class="text-brand-primary" />
              <span class="text-caption text-hint">Home</span>
            </div>
            <div class="flex flex-col items-center gap-2 p-3 bg-card-gray rounded">
              <SolarSettings :size="24" class="text-brand-secondary" />
              <span class="text-caption text-hint">Settings</span>
            </div>
            <div class="flex flex-col items-center gap-2 p-3 bg-card-gray rounded">
              <SolarUser :size="24" class="text-brand-tertiary" />
              <span class="text-caption text-hint">User</span>
            </div>
          
            <div class="flex flex-col items-center gap-2 p-3 bg-card-gray rounded">
              <SolarHeart :size="24" class="text-red-500" />
              <span class="text-caption text-hint">Heart</span>
            </div>
            <div class="flex flex-col items-center gap-2 p-3 bg-card-gray rounded">
              <SolarStar :size="24" class="text-yellow-500" />
              <span class="text-caption text-hint">Star</span>
            </div>
            <div class="flex flex-col items-center gap-2 p-3 bg-card-gray rounded">
              <SolarArrowUp :size="24" class="text-green-500" />
              <span class="text-caption text-hint">Arrow Up</span>
            </div>
           
          
           
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { UiButton as Button } from '@/components/ui/button/button-variants'
  import { useCounter } from '@/stores/useCounter'

  const { t, locale } = useI18n()
  const counter = useCounter()
  const typography = useTypography()
  </script>