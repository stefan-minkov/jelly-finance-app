import type { User, UserProfile } from "../models/user"
import type { ApiResponse } from "./common"

// User API Requests
export interface UpdateProfileRequest {
  firstName?: string
  lastName?: string
  email?: string
  currency?: string
}

export interface UpdatePasswordRequest {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export interface UpdateNotificationSettingsRequest {
  budgetAlerts?: boolean
  largeTransactions?: boolean
  weeklySummary?: boolean
  goalProgress?: boolean
  securityAlerts?: boolean
}

// User API Responses
export type GetUserResponse = ApiResponse<User>
export type UpdateProfileResponse = ApiResponse<UserProfile>
export type UpdatePasswordResponse = ApiResponse<{ success: boolean }>
export type UpdateNotificationSettingsResponse = ApiResponse<{ success: boolean }>

