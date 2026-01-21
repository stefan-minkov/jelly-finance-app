import type { Transaction, TransactionDisplay } from "../models/transaction"
import type { ApiResponse, PaginatedResponse, SortParams, FilterParams } from "./common"

// Transaction API Requests
export interface CreateTransactionRequest {
  description: string
  amount: number
  type: string
  category: string
  date: string
  accountId: string
}

export interface UpdateTransactionRequest {
  description?: string
  amount?: number
  type?: string
  category?: string
  date?: string
  accountId?: string
}

export interface GetTransactionsParams extends SortParams, FilterParams {
  accountId?: string
  category?: string
  type?: string
  startDate?: string
  endDate?: string
  page?: number
  limit?: number
}

// Transaction API Responses
export type GetTransactionsResponse = ApiResponse<PaginatedResponse<Transaction>>
export type GetTransactionResponse = ApiResponse<Transaction>
export type CreateTransactionResponse = ApiResponse<Transaction>
export type UpdateTransactionResponse = ApiResponse<Transaction>
export type DeleteTransactionResponse = ApiResponse<{ id: string }>
export type GetTransactionsDisplayResponse = ApiResponse<TransactionDisplay[]>

