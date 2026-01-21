import type React from "react"
import type { TransactionCategory } from "../common"

// Category Model
export interface Category {
  id: string
  name: string
  type: TransactionCategory
  icon?: React.ReactNode
  color?: string
  transactionCount?: number
  totalSpent?: number
}

// Category Statistics
export interface CategoryStatistics {
  categoryId: string
  categoryName: string
  transactionCount: number
  totalSpent: number
  averageAmount: number
}

