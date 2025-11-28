import { Timezone } from "../models/Timezone"
import type { ITimezone } from "../types"

class TimezoneService {
  /**
   * Retrieves all timezones from the database
   */
  async getAllTimezones(): Promise<ITimezone[]> {
    try {
      const timezones = await Timezone.find({}).select("-_id -createdAt -updatedAt -__v")

      if (!timezones || timezones.length === 0) {
        console.warn("No timezones found in database")
        return []
      }

      return timezones.map((tz) => ({
        id: tz.id,
        name: tz.name,
        offset: tz.offset,
      }))
    } catch (error) {
      console.error("Error fetching timezones:", error)
      throw new Error("Failed to fetch timezones from database")
    }
  }

}

export const timezoneService = new TimezoneService()
