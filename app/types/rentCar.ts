// app/types/rentCar.ts

export interface RentCarFormData {
  pictures: {
    mainPicture: File | string | null
    additionalPictures: (File | string | null)[]
    video?: File | string | null
  }
  
  details: {
    make: string
    model: string
    variant: string
    year: string
    import: string
    exteriorColor: string
    interiorColor: string
    seatMaterial: string
    gearBox: string
    fuelType: string
    bodyType: string
    engineSize: string
    description: string
    priceDaily: string
    priceWeekly: string
    priceMonthly: string
  }
  
  payment: {
    planId: string
    appBoostDuration: number | null
    socialBoostDuration: number | null
  }
}

export interface Step {
  id: string
  title: string
  icon: any
}

export interface CarBrand {
  value: string
  label: string
  logo: string
}

export interface SelectOption {
  value: string
  label: string
  color?: string
  icon?: string
}

export interface PaymentPlan {
  id: string
  name: string
  duration: string
  price: number
  features: string[]
}