export const useTypography = () => {
  const { locale } = useI18n()
  
  // Get font family based on current locale
  const getFontFamily = () => {
    const rtlLocales = ['ar', 'ku']
    return rtlLocales.includes(locale.value) ? 'font-arabic' : 'font-english'
  }
  
  // Get text direction based on current locale
  const getTextDirection = () => {
    const rtlLocales = ['ar', 'ku']
    return rtlLocales.includes(locale.value) ? 'rtl' : 'ltr'
  }
  
  // Typography classes that work with both languages
  const typography = {
    display: 'text-display',
    heading: 'text-heading', 
    subheading: 'text-subheading',
    body: 'text-body',
    caption: 'text-caption',
    small: 'text-small'
  }
  
  return {
    getFontFamily,
    getTextDirection,
    typography,
    isRTL: computed(() => getTextDirection() === 'rtl'),
    isLTR: computed(() => getTextDirection() === 'ltr')
  }
}
