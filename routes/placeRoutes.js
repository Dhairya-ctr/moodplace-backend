import express from "express"
import { getPlaces } from "../controllers/placecontroller.js"

const router = express.Router()

router.get("/places", getPlaces)

export default router