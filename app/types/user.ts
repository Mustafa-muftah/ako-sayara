// User related types
export interface User {
  id: string
  email: string
  name: string
  phone?: string
  avatar?: string
  role: UserRole
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export type UserRole = 'admin' | 'user' | 'driver' | 'owner'

export interface UserProfile extends User {
  address?: string
  city?: string
  country?: string
  dateOfBirth?: Date
  gender?: 'male' | 'female'
  preferences: UserPreferences
}

export interface UserPreferences {
  language: string
  theme: 'light' | 'dark'
  notifications: NotificationSettings
}

export interface NotificationSettings {
  email: boolean
  sms: boolean
  push: boolean
}
