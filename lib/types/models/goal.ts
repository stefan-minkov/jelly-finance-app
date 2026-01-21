import type React from "react"

// Goal Model
export interface Goal {
  id: string
  name: string
  description?: string
  current: number
  target: number
  deadline: string
  icon?: React.ReactNode
  userId?: string
  createdAt?: Date
  updatedAt?: Date
}

