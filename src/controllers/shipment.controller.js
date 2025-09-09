import FlightModel from "../models/flight.model.js";
import { addNewHop, createNewShipment, getHops } from "../services/shipment.service.js";

export const createShipment = async (req, res) => {
  try {
    const { origin, destination, shipment_number } = req.body;

    const hops = [];
    hops.push(origin);
    hops.push(destination);

    const newShipment = await createNewShipment(hops, shipment_number);

    return res.status(201).json({
      succees: true,

      message: "Shipment created successfully.",
      data: newShipment,
    });
  } catch (error) {
    console.log("Error in Creating Shipments : ", error);
    return res.status(500).json({
      message: "Internal SErver Error",
      succees: false,
    });
  }
};

export const addHops = async (req, res) => {
  try {
    const { previous_hop, next_hop, new_hop } = req.body;
    const { shipment_number } = req.params;


    if (!previous_hop || !new_hop || !next_hop) {
      return res.status(400).json({
        succees: false,
        message: "Previous , next and new hops are required",
      });
    }

    const data = await addNewHop(
      previous_hop,
      next_hop,
      new_hop,
      shipment_number
    );

    if(!data.succees){
        return res.status(400).json({
            ...data
        })
    }

    return res.status(200).json({
      success: true,
      message: "Hop added successfully.",
      data: data,
    });


  } catch (error) {
    console.log("Error in Adding Hops : ", error);
    return res.status(500).json({
      message: "Internal SErver Error",
      succees: false,
    });
  }
};


export const getShipmentData = async(req,res)=>{
    try {
        
        const {shipment_number} = req.params;

        const hops = await getHops(shipment_number);

        const flights = await FlightModel.find({
            shipment_number:shipment_number
        });




    } catch (error) {
        console.log("Error in Adding Hops : ", error);
    return res.status(500).json({
      message: "Internal SErver Error",
      succees: false,
    });
    }
}