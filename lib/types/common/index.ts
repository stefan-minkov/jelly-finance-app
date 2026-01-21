// Common types and enums shared across the application

// Account Types
export type AccountType = "checking" | "savings" | "credit_card" | "investment"

// Transaction Types
export type TransactionType = "income" | "expense" | "transfer"

// Transaction Categories
export type TransactionCategory =
  | "food"
  | "transportation"
  | "entertainment"
  | "shopping"
  | "utilities"
  | "healthcare"
  | "salary"
  | "housing"
  | "other"

// Budget Periods
export type BudgetPeriod = "monthly" | "yearly"

// Date Range Options
export type DateRange = "last_month" | "last_3_months" | "last_6_months" | "last_year" | "all_time"

// Trend Direction
export type TrendDirection = "up" | "down"

// Chart Data Point
export interface ChartDataPoint {
  [key: string]: string | number
}

