import express from "express";
import { addFlight, updateFlightStatus } from "../controllers/flight.controller.js";
import { validateFlightDetails, validateFlightNumber } from "../middlewares/validations.middlewares/flight.validations.middleware.js";

const router = express.Router();

router.put("/:flight_number/status",validateFlightNumber,updateFlightStatus);




export default router;