import dotenv from "dotenv"
import { Timezone } from "../src/models/Timezone"
import { Timeslot } from "../src/models/Timeslot"
import { connectDatabase, disconnectDatabase } from "../src/utils/database"

// Load environment variables
dotenv.config()

/**
 * Seed script to populate database with initial timezone and timeslot data
 * Run with: npm run seed
 */

const TIMEZONES = [
  { id: "PT", name: "Pacific Time", offset: -8 },
  { id: "MT", name: "Mountain Time", offset: -7 },
  { id: "CT", name: "Central Time", offset: -6 },
  { id: "ET", name: "Eastern Time", offset: -5 },
  { id: "AKT", name: "Alaska Time", offset: -9 },
  { id: "HAT", name: "Hawaii-Aleutian Time", offset: -10 },
  { id: "IST", name: "India Standard Time", offset: 5.5 },
  { id: "CST", name: "China Standard Time", offset: 8 },
]

const TIMESLOTS = [
  "2025-01-23T00:00:00Z",
  "2025-01-23T02:00:00Z",
  "2025-01-23T04:00:00Z",
  "2025-01-23T06:00:00Z",
  "2025-01-23T08:00:00Z",
  "2025-01-23T10:00:00Z",
  "2025-01-23T12:00:00Z",
  "2025-01-23T14:00:00Z",
  "2025-01-23T16:00:00Z",
  "2025-01-23T18:00:00Z",
  "2025-01-23T20:00:00Z",
  "2025-01-23T22:00:00Z",
  "2025-01-24T00:00:00Z",
  "2025-01-24T02:00:00Z",
  "2025-01-24T04:00:00Z",
  "2025-01-24T06:00:00Z",
  "2025-01-24T08:00:00Z",
  "2025-01-24T10:00:00Z",
  "2025-01-24T12:00:00Z",
  "2025-01-24T14:00:00Z",
]

const seedDatabase = async () => {
  try {
    console.log("Starting database seeding...\n")

    // Connect to database
    await connectDatabase()

    // Clear existing data
    console.log("Clearing existing data...")
    await Timezone.deleteMany({})
    await Timeslot.deleteMany({})

    // Seed timezones
    console.log("Seeding timezones...")
    const timezoneResult = await Timezone.insertMany(TIMEZONES)
    console.log(`✓ Inserted ${timezoneResult.length} timezones`)

    // Seed timeslots
    console.log("Seeding timeslots...")
    const timeslotData = TIMESLOTS.map((utcTime) => ({ utcTime }))
    const timeslotResult = await Timeslot.insertMany(timeslotData)
    console.log(`✓ Inserted ${timeslotResult.length} timeslots`)

    console.log("\n✓ Database seeding completed successfully!\n")

    // Disconnect from database
    await disconnectDatabase()
  } catch (error) {
    console.error("✗ Error during database seeding:", error)
    await disconnectDatabase()
    process.exit(1)
  }
}

// Run seeding
seedDatabase()
