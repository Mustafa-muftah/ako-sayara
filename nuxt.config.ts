export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/tailwind.css'],
  app: {
    head: {
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com'
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: ''
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap'
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap'
        }
      ]
    }
  },
  modules: ['@nuxtjs/tailwindcss', 'shadcn-nuxt', '@pinia/nuxt', '@nuxtjs/i18n', '@solar-icons/nuxt'],
  ssr: true,
  nitro: {
    prerender: {
      routes: ['/login']
    }
  },
  router: {
    options: {
      strict: false
    }
  },
  experimental: {
    payloadExtraction: false
  },
  tailwindcss: {
    config: {
      theme: {
        extend: {
          fontFamily: {
            'ibm-arabic': ['IBM Plex Sans Arabic', 'sans-serif'],
            'sans': ['IBM Plex Sans Arabic', 'sans-serif'],
            'default': ['IBM Plex Sans Arabic', 'sans-serif'],
          },
          fontSize: {
            '8': '8px',
            '10': '10px',
            '12': '12px',
            '14': '14px',
            '16': '16px',
            '18': '18px',
            '20': '20px',
            '22': '22px',
            '24': '24px',
          },
          fontWeight: {
            'regular': '400',
            'medium': '500',
            'semibold': '600',
          },
          colors: {
            'bg-main': 'var(--bg-main)',
            'bg-card-gray': 'var(--bg-card-gray)',
            'bg-card-white': 'var(--bg-card-white)',
            'bg-loading': 'var(--bg-loading)',
            
            'brand-primary': 'var(--brand-primary)',
            'brand-secondary': 'var(--brand-secondary)',
            'brand-tertiary': 'var(--brand-tertiary)',
            'brand-effect': 'var(--brand-bg-effect)',
            
            'text-body': 'var(--text-body)',
            'text-body-inverse': 'var(--text-body-inverse)',
            'text-brand': 'var(--text-brand)',
            'text-disable': 'var(--text-disable)',
            'text-hint': 'var(--text-hint)',
            'text-hint-inverse': 'var(--text-hint-inverse)',
            'text-title': 'var(--text-title)',
            'text-title-inverse': 'var(--text-title-inverse)',
            
            'green-100': 'var(--green-100)',
            'green-500': 'var(--green-500)',
            'red-100': 'var(--red-100)',
            'red-500': 'var(--red-500)',
            'yellow-100': 'var(--yellow-100)',
            'yellow-500': 'var(--yellow-500)',
            
            'blue-shade': 'var(--blue-shade)',
            'green-shade': 'var(--green-shade)',
            'black-10': 'var(--black-10)',
            'black-50': 'var(--black-50)',
            
            'car-brands': 'var(--car-brands)',
            'car-category': 'var(--car-category)',
            'car-category-dark': 'var(--car-category-dark)',
            'category-icon': 'var(--category-icon)',
            
            'gradient-55': 'var(--gradient-55)',
            'gradient-purple-blue': 'var(--gradient-purple-blue)',
            'main-gradient': 'var(--main-gradient)',
          }
        },
      },
    }
  },
  pinia: {
    storesDirs: ['./stores/**'],
  },
  shadcn: {
    prefix: '',
    componentDir: './app/components/ui'
  },
  i18n: {
    langDir: 'locales',
    defaultLocale: 'en',
    locales: [
      { code: 'en', name: 'English', file: 'en.json', dir: 'ltr' },
      { code: 'ar', name: 'العربية', file: 'ar.json', dir: 'rtl' },
      { code: 'ku', name: 'کوردی', file: 'ku.json', dir: 'rtl' }
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'
    }
  }
})