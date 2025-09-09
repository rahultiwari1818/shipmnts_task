import express from "express";
import { addHops, createShipment,getShipmentData } from "../controllers/shipment.controller.js";
import { checkShipmentNumber, validateCreateShipments } from "../middlewares/validations.middlewares/shipment.cvalidations.middleware.js";
import { addFlight } from "../controllers/flight.controller.js";
import { validateFlightDetails } from "../middlewares/validations.middlewares/flight.validations.middleware.js";

const router = express.Router();

router.post("/create",validateCreateShipments,createShipment)

router.post("/:shipment_number/hops/add",checkShipmentNumber,addHops);

router.post("/:id/flights/add",validateFlightDetails,addFlight)


router.get("track/shipment/:shipment_number",checkShipmentNumber,getShipmentData)



export default router;