import mongoose, { Schema, type Document } from "mongoose"
import type { ITimeslot } from "../types"

/**
 * Timeslot Schema - Represents available timeslots in UTC
 * All timeslots are stored in UTC format for consistency
 */
export interface ITimeslotDocument extends ITimeslot, Document {
  _id: mongoose.Types.ObjectId
}

const timeslotSchema = new Schema<ITimeslotDocument>(
  {
    utcTime: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
  },
  { timestamps: true },
)

export const Timeslot = mongoose.model<ITimeslotDocument>("Timeslot", timeslotSchema)
