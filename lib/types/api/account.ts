import type { Account, AccountSummary } from "../models/account"
import type { ApiResponse, PaginatedResponse } from "./common"

// Account API Requests
export interface CreateAccountRequest {
  name: string
  type: string
  balance: number
  accountNumber: string
  currency?: string
}

export interface UpdateAccountRequest {
  name?: string
  balance?: number
  accountNumber?: string
}

export interface GetAccountsParams {
  type?: string
  page?: number
  limit?: number
}

// Account API Responses
export type GetAccountsResponse = ApiResponse<PaginatedResponse<Account>>
export type GetAccountResponse = ApiResponse<Account>
export type CreateAccountResponse = ApiResponse<Account>
export type UpdateAccountResponse = ApiResponse<Account>
export type DeleteAccountResponse = ApiResponse<{ id: string }>
export type GetAccountSummaryResponse = ApiResponse<AccountSummary>

