// app/stores/rentCar.ts
import { defineStore } from 'pinia'
import type { RentCarFormData } from '~/types/rentCar'

export const useRentCarStore = defineStore('rentCar', {
  state: () => ({
    currentStep: 0 as number,
    formData: {
      pictures: {
        mainPicture: null,
        additionalPictures: [],
        video: null
      },
      details: {
        make: '',
        model: '',
        variant: '',
        year: '',
        import: '',
        exteriorColor: '',
        interiorColor: '',
        seatMaterial: '',
        gearBox: '',
        fuelType: '',
        bodyType: '',
        engineSize: '',
        description: '',
        priceDaily: '',
        priceWeekly: '',
        priceMonthly: ''
      },
      payment: {
        planId: '',
        appBoostDuration: null,
        socialBoostDuration: null
      }
    } as RentCarFormData,
    isSubmitting: false,
    isSuccess: false
  }),

  getters: {
    isStepValid: (state) => {
      switch (state.currentStep) {
        case 0:
          const pics = [state.formData.pictures.mainPicture, ...state.formData.pictures.additionalPictures]
          return pics.filter(Boolean).length >= 4
        case 1:
          const d = state.formData.details
          return !!(d.make && d.model && d.year && d.priceDaily)
        case 2:
          return !!state.formData.payment.planId
        default:
          return false
      }
    },
    totalSteps: () => 3,
    isLastStep: (state) => state.currentStep === 2,
    isFirstStep: (state) => state.currentStep === 0
  },

  actions: {
    nextStep() {
      if (this.currentStep < this.totalSteps - 1) {
        this.currentStep++
      }
    },
    prevStep() {
      if (this.currentStep > 0) {
        this.currentStep--
      }
    },
    goToStep(step: number) {
      if (step >= 0 && step < this.totalSteps) {
        this.currentStep = step
      }
    },
    updatePictures(data: Partial<RentCarFormData['pictures']>) {
      this.formData.pictures = { ...this.formData.pictures, ...data }
    },
    updateDetails(data: Partial<RentCarFormData['details']>) {
      this.formData.details = { ...this.formData.details, ...data }
    },
    updatePayment(data: Partial<RentCarFormData['payment']>) {
      this.formData.payment = { ...this.formData.payment, ...data }
    },
    async submitForm() {
      this.isSubmitting = true
      try {
        await new Promise(resolve => setTimeout(resolve, 6000))
        this.isSuccess = true
        return true
      } catch (error) {
        console.error('Submission error:', error)
        return false
      } finally {
        this.isSubmitting = false
      }
    },
    resetForm() {
      this.currentStep = 0
      this.formData = {
        pictures: { mainPicture: null, additionalPictures: [], video: null },
        details: {
          make: '', model: '', variant: '', year: '', import: '',
          exteriorColor: '', interiorColor: '', seatMaterial: '',
          gearBox: '', fuelType: '', bodyType: '', engineSize: '',
          description: '', priceDaily: '', priceWeekly: '', priceMonthly: ''
        },
        payment: { planId: '', appBoostDuration: null, socialBoostDuration: null }
      }
      this.isSubmitting = false
      this.isSuccess = false
    }
  }
})