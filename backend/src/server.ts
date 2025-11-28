import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDatabase } from "./utils/database"
import apiRoutes from "./routes"
import { errorHandler, notFound } from "./middleware/errorHandler"

// Load environment variables
dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// API Routes
app.use("/api", apiRoutes)

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
  })
})

// 404 Not Found middleware
app.use(notFound)

// Global error handling middleware
app.use(errorHandler)

/**
 * Initialize server and database connection
 */
const startServer = async () => {
  try {
    // Connect to database
    await connectDatabase()

    // Start Express server
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`)
      console.log(`API base URL: http://localhost:${PORT}/api\n`)
    })
  } catch (error) {
    console.error("Failed to start server:", error)
    process.exit(1)
  }
}

startServer()

export default app
