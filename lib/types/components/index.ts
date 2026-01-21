import type React from "react"
import type { AccountType } from "../common"
import type { TrendDirection } from "../common"

// Layout Component Props
export interface SidebarProps {
  className?: string
}

export interface TopNavProps {
  className?: string
}

// Dashboard Component Props
export interface OverviewCardProps {
  title: string
  value: string
  change: string
  trend: TrendDirection
  icon: React.ReactNode
}

// Account Component Props
export interface AccountCardProps {
  name: string
  type: AccountType
  balance: number
  accountNumber: string
}

// Budget Component Props
export interface BudgetCardProps {
  category: string
  spent: number
  limit: number
  isOverBudget?: boolean
}

export interface GoalCardProps {
  name: string
  current: number
  target: number
  deadline: string
  icon?: React.ReactNode
}

// Category Component Props
export interface CategoryCardProps {
  name: string
  icon: React.ReactNode
  color: string
  transactionCount: number
  totalSpent: number
}

// Transaction Component Props
export interface TransactionFiltersProps {
  onFilterChange?: (filters: unknown) => void
  className?: string
}

export interface TransactionTableProps {
  transactions?: unknown[]
  onTransactionClick?: (id: string) => void
  className?: string
}

// Settings Component Props
export interface ProfileFormProps {
  initialData?: {
    firstName: string
    lastName: string
    email: string
    currency: string
  }
  onSave?: (data: unknown) => void
}

export interface NotificationToggleProps {
  label: string
  description: string
  enabled: boolean
}

export interface NotificationSettingsProps {
  onSettingsChange?: (settings: unknown) => void
}

export interface SecuritySettingsProps {
  onPasswordChange?: () => void
  onTwoFactorToggle?: () => void
}

// Navigation Component Props
export interface NavItem {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
}

