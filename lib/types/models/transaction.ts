import type React from "react"
import type { TransactionType, TransactionCategory } from "../common"

// Transaction Model
export interface Transaction {
  id: string
  description: string
  amount: number
  type: TransactionType
  category: TransactionCategory
  date: Date
  accountId: string
  createdAt?: Date
  updatedAt?: Date
}

// Transaction Display (for UI components)
export interface TransactionDisplay {
  id: string
  description: string
  category: string
  amount: string
  type: "income" | "expense"
  date: string
  icon?: React.ReactNode
}

