import type { ApiResponse } from "./common"
import type { ChartDataPoint } from "../common"
import type { CategoryStatistics } from "../models/category"

// Analytics API Requests
export interface GetAnalyticsParams {
  startDate?: string
  endDate?: string
  dateRange?: string
  category?: string
}

// Analytics Data
export interface SpendingTrendData {
  month: string
  spending: number
  budget: number
}

export interface CategoryComparisonData {
  category: string
  current: number
  previous: number
}

export interface ExpenseBreakdownData {
  name: string
  value: number
  fill: string
}

export interface MonthlyChartData {
  month: string
  income: number
  expenses: number
  savings: number
}

// Analytics API Responses
export type GetSpendingTrendResponse = ApiResponse<SpendingTrendData[]>
export type GetCategoryComparisonResponse = ApiResponse<CategoryComparisonData[]>
export type GetExpenseBreakdownResponse = ApiResponse<ExpenseBreakdownData[]>
export type GetMonthlyChartResponse = ApiResponse<MonthlyChartData[]>
export type GetCategoryStatisticsResponse = ApiResponse<CategoryStatistics[]>

