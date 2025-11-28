import type { Request, Response, NextFunction } from "express"
import type { ApiResponse } from "../types"

/**
 * Global error handling middleware
 * Catches all errors and returns consistent error responses
 */
export const errorHandler = (error: Error, req: Request, res: Response, next: NextFunction): void => {
  console.error("Error:", error.message)

  const response: ApiResponse<null> = {
    success: false,
    error: error.message || "Internal server error",
    statusCode: 500,
  }

  res.status(500).json(response)
}

/**
 * 404 Not Found middleware
 * Handles requests to non-existent routes
 */
export const notFound = (req: Request, res: Response, next: NextFunction): void => {
  const response: ApiResponse<null> = {
    success: false,
    error: `Route ${req.originalUrl} not found`,
    statusCode: 404,
  }

  res.status(404).json(response)
}
