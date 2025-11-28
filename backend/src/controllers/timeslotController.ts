import type { Request, Response } from "express"
import { timeslotService } from "../services/timeslotService"
import type { ApiResponse } from "../types"

/**
 * TimeslotController - Handles timeslot API requests
 */

/**
 * GET /api/timeslots
 * Fetches all available timeslots in UTC
 */
export const getTimeslots = async (req: Request, res: Response): Promise<void> => {
  try {
    const timeslots = await timeslotService.getAllTimeslots()

    const response: ApiResponse<typeof timeslots> = {
      success: true,
      data: timeslots,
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

