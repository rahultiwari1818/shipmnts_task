import {
  addFlightService,
  updateFlightStatusService,
} from "../services/flight.service.js";

export const addFlight = async (req, res) => {
  try {
    const { carrier, from, to, flight_number, departure, arrival } = req.body;

    const { id } = req.params;

    const data = await addFlightService(
      carrier,
      from,
      to,
      flight_number,
      departure,
      arrival,
      id
    );

    if (data.success) {
      return res.status(201).json({
        ...data,
        message: "Flight information added successfully.",
      });
    }
  } catch (error) {
    console.log("Error in Adding Hops : ", error);
    return res.status(500).json({
      message: "Internal SErver Error",
      succees: false,
    });
  }
};

export const updateFlightStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { flight_number } = req.params;

    if (!status) {
      return res.status(400).json({
        message: "Status Required",
      });
    }

    const updatedFlight = await updateFlightStatusService(
      flight_number,
      status
    );

    return res.status(200).json({
      success: true,
      message: "Flight status updated successfully.",
      data: {
        flight_number: flight_number,
        status: status,
      },
    });
  } catch (error) {
    console.log("Error in Adding Hops : ", error);
    return res.status(500).json({
      message: "Internal SErver Error",
      succees: false,
    });
  }
};
