import type { Request, Response } from "express"
import { timezoneService } from "../services/timezoneService"
import type { ApiResponse } from "../types"

/**
 * TimezoneController - Handles timezone API requests
 */
export const getTimezones = async (req: Request, res: Response): Promise<void> => {
  try {
    const timezones = await timezoneService.getAllTimezones()

    const response: ApiResponse<typeof timezones> = {
      success: true,
      data: timezones,
      statusCode: 200,
    }

    res.status(200).json(response)
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error occurred"

    const response: ApiResponse<null> = {
      success: false,
      error: errorMessage,
      statusCode: 500,
    }

    res.status(500).json(response)
  }
}

