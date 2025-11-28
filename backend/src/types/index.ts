/**
 * Type definitions for Timezone and Timeslot entities
 */

export interface ITimezone {
  id: string
  name: string
  offset: number // UTC offset in hours
}

export interface ITimeslot {
  utcTime: string // ISO 8601 format (e.g., "2025-01-23T10:00:00Z")
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  statusCode: number
}
