import { checkShipmentExist } from "../../services/shipment.service.js";

export const validateCreateShipments = async (req, res, next) => {
  try {
    const { origin, destination, shipment_number } = req.body;

    if (!origin || !destination) {
      return res.status(400).json({
        success: false,
        message: "Origin and destination are required fields.",
      });
    }

    if (checkShipmentExist(shipment_number)) {
      return res.status(400).json({
        success: false,
        message: "Shipments with same id already exists",
      });
    }

    next();
  } catch (error) {
    console.log("Error in Validating Create Shipments : ", error);
    return res.status(500).json({
      message: "Internal SErver Error",
      succees: false,
    });
  }
};

export const checkShipmentNumber = async (req, res, next) => {
  try {
    const { shipment_number } = req.params;


    if (!checkShipmentExist(shipment_number)) {
      return res.status(400).json({
        success: false,
        message: "Shipment with ID not found.",
      });
    }

    next();
  } catch (error) {
    console.log("Error in Validating Create Shipments : ", error);
    return res.status(500).json({
      message: "Internal SErver Error",
      succees: false,
    });
  }
};
