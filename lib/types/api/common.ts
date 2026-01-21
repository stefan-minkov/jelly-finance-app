// Common API types

// Standard API Response
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: ApiError
  message?: string
}

// API Error
export interface ApiError {
  code: string
  message: string
  details?: unknown
}

// Pagination
export interface PaginationParams {
  page?: number
  limit?: number
  offset?: number
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Sorting
export interface SortParams {
  sortBy?: string
  sortOrder?: "asc" | "desc"
}

// Filtering
export interface FilterParams {
  [key: string]: unknown
}

