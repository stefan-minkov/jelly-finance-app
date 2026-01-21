import type { Goal } from "../models/goal"
import type { ApiResponse, PaginatedResponse } from "./common"

// Goal API Requests
export interface CreateGoalRequest {
  name: string
  description?: string
  target: number
  deadline: string
}

export interface UpdateGoalRequest {
  name?: string
  description?: string
  current?: number
  target?: number
  deadline?: string
}

export interface GetGoalsParams {
  page?: number
  limit?: number
}

// Goal API Responses
export type GetGoalsResponse = ApiResponse<PaginatedResponse<Goal>>
export type GetGoalResponse = ApiResponse<Goal>
export type CreateGoalResponse = ApiResponse<Goal>
export type UpdateGoalResponse = ApiResponse<Goal>
export type DeleteGoalResponse = ApiResponse<{ id: string }>

