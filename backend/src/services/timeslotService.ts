import { Timeslot } from "../models/Timeslot"
import type { ITimeslot, ConvertedTimeslot } from "../types"

/**
 * TimeslotService - Business logic for timeslot operations and conversions
 */
class TimeslotService {
  /**
   * Retrieves all timeslots from the database
   * @returns Array of timeslot objects (UTC times)
   */
  async getAllTimeslots(): Promise<ITimeslot[]> {
    try {
      const timeslots = await Timeslot.find({}).sort({ utcTime: 1 }).select("-_id -createdAt -updatedAt -__v")

      if (!timeslots || timeslots.length === 0) {
        console.warn("No timeslots found in database")
        return []
      }

      return timeslots.map((ts) => ({
        utcTime: ts.utcTime,
      }))
    } catch (error) {
      console.error("Error fetching timeslots:", error)
      throw new Error("Failed to fetch timeslots from database")
    }
  }

}

export const timeslotService = new TimeslotService()
