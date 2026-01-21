import type { Budget, BudgetSummary } from "../models/budget"
import type { ApiResponse, PaginatedResponse } from "./common"

// Budget API Requests
export interface CreateBudgetRequest {
  category: string
  limit: number
  period: string
}

export interface UpdateBudgetRequest {
  category?: string
  limit?: number
  spent?: number
  period?: string
}

export interface GetBudgetsParams {
  period?: string
  page?: number
  limit?: number
}

// Budget API Responses
export type GetBudgetsResponse = ApiResponse<PaginatedResponse<Budget>>
export type GetBudgetResponse = ApiResponse<Budget>
export type CreateBudgetResponse = ApiResponse<Budget>
export type UpdateBudgetResponse = ApiResponse<Budget>
export type DeleteBudgetResponse = ApiResponse<{ id: string }>
export type GetBudgetSummaryResponse = ApiResponse<BudgetSummary>

