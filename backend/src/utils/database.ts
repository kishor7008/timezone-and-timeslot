import mongoose from "mongoose"

/**
 * Connects to MongoDB database
 * Uses environment variables for database URL
 */
export const connectDatabase = async (): Promise<void> => {
  try {
    const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/timezone-timeslot"

    await mongoose.connect(mongoUri)
    console.log("✓ Database connected successfully")
  } catch (error) {
    console.error("✗ Database connection failed:", error)
    process.exit(1)
  }
}

/**
 * Disconnects from MongoDB database
 */
export const disconnectDatabase = async (): Promise<void> => {
  try {
    await mongoose.disconnect()
    console.log("✓ Database disconnected successfully")
  } catch (error) {
    console.error("✗ Database disconnection failed:", error)
  }
}
