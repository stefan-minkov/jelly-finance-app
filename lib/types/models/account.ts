import type { AccountType } from "../common"

// Account Model
export interface Account {
  id: string
  name: string
  type: AccountType
  balance: number
  accountNumber: string
  currency?: string
  createdAt?: Date
  updatedAt?: Date
}

// Account Summary
export interface AccountSummary {
  totalBalance: number
  accountCount: number
  accounts: Account[]
}

