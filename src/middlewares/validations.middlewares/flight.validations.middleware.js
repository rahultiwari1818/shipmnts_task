import FlightModel from "../../models/flight.model.js";
import {
  checkShipmentExist,
  getHops,
} from "../../services/shipment.service.js";

export const validateFlightDetails = async (req, res, next) => {
  try {
    const { carrier, from, to, flight_number, departure, arrival } = req.body;

    const { id } = req.params;

    const arr = [carrier, from, to, flight_number, departure, arrival];

    for (let field of arr) {
      if (!field) {
        return res.status(400).json({
          message: "All Fields Are Mandatory",
        });
      }
    }

    if (!checkShipmentExist(id)) {
      return res.status(400).json({
        success: false,
        message: "Shipment with ID not found.",
      });
    }

    const hops = await getHops(id);

    let flag = false;

    for (let i = 0; i < hops.length - 1; i++) {
      if (hops[i] == from && hops[i + 1] != to) {
        return res.status(400).json({
          success: false,
          message: "From and To Hops Should be consecutive",
        });
      } else if (hops[i] == from && hops[i + 1] == to) {
        flag = true;
        break;
      }
    }

    if (!flag) {
      return res.status(400).json({
        success: false,
        message: "From and To Hops Should be consecutive",
      });
    }

    const data = await FlightModel.find({
      $and: [
        {
          flight_number: flight_number,
        },
        {
          shipment_number: id,
        },
      ],
    });

    console.log(data);

    if (data.length != 0) {
      return res.status(400).json({
        success: false,
        message: "Shipment with same id and same flight number already exists",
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

export const validateFlightNumber = async (req, res, next) => {
  try {

    const {flight_number} = req.params;

    const flight = await FlightModel.findOne({flight_number:flight_number});

    // if(flight) return true;
    // return false;

    if(!flight){
        return res.status(400).json({
            "message":"Flight Number is not Valid"
        })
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
