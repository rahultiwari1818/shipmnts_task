import FlightModel from "../models/flight.model.js";

export const addFlightService = async (
  carrier,
  from,
  to,
  flight_number,
  departure,
  arrival,
  id
) => {
  try {
    const flight = new FlightModel({
      carrier,
      from,
      to,
      flight_number,
      departure,
      arrival,
      shipmentId: id,
    });

    await flight.save();

    return {
      data: flight,
      success: true,
    };
  } catch (error) {
    console.log("Error in Adding Hops Shipments  : ", error);
    return false;
  }
};

export const updateFlightStatusService = async (f_no,status) => {
  try {

    const updatedStatus = await FlightModel.updateOne({flight_number:f_no},{
        $set:{
            
                status:status
            
        }
    })

    return updatedStatus;

  } catch (error) {
    console.log("Error in Adding Hops Shipments  : ", error);
    return false;
  }
};
