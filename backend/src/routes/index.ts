import { Router } from "express"
import { getTimezones } from "../controllers/timezoneController"
import { getTimeslots} from "../controllers/timeslotController"

/**
 * API Routes Configuration
 * Defines all available API endpoints
 */
const router = Router()

// Timezone Routes
/**
 * GET /api/timezones
 * Returns all available timezones
 */
router.get("/timezones", getTimezones)

router.get("/timeslots", getTimeslots)



export default router
