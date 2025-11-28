import mongoose, { Schema, type Document } from "mongoose"
import type { ITimezone } from "../types"

/**
 * Timezone Schema - Represents available timezones
 * Stores timezone ID, name, and UTC offset
 */
export interface ITimezoneDocument extends ITimezone, Document {}

const timezoneSchema = new Schema<ITimezoneDocument>(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
    },
    offset: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
)

export const Timezone = mongoose.model<ITimezoneDocument>("Timezone", timezoneSchema)
