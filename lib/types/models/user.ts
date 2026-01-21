// User Model
export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  fullName?: string
  avatar?: string
  currency?: string
  createdAt?: Date
  updatedAt?: Date
}

// User Profile (for settings)
export interface UserProfile {
  firstName: string
  lastName: string
  email: string
  currency: string
}

