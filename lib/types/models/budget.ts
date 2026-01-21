import type { TransactionCategory, BudgetPeriod } from "../common"

// Budget Model
export interface Budget {
  id: string
  category: TransactionCategory
  limit: number
  spent: number
  period: BudgetPeriod
  userId?: string
  createdAt?: Date
  updatedAt?: Date
}

// Budget Summary
export interface BudgetSummary {
  totalBudgets: number
  totalSpent: number
  totalLimit: number
  budgets: Budget[]
}

