import ShipmentModel from "../models/shipment.model.js";

export const checkShipmentExist = async (shipment_number) => {
  try {
    const shipment = await ShipmentModel.find({
      shipment_number: shipment_number.toString(),
    });

    return shipment ? true : false;
  } catch (error) {
    console.log("Error in Checking Shipment Exists : ", error);
    return true;
  }
};

export const createNewShipment = async (hops, shipment_number) => {
  try {
    const newShipment = new ShipmentModel({
      shipment_number: shipment_number,
      hops: hops,
    });

    await newShipment.save();

    return newShipment;
  } catch (error) {
    console.log("Error in Creating Shipments  : ", error);
    return false;
  }
};

export const addNewHop = async (prev, next, newH, s_no) => {
  try {
    const shipment = await ShipmentModel.findOne({ shipment_number: s_no });

    const hops = shipment.hops;

    const newHops = [];

    let flag1 = false;
    let flag2 = false;

    hops.forEach((hop) => {
      if (hop === prev) {
        newHops.push(hop);
        newHops.push(newH);
        flag1 = true;
      } else {
        if (hop === next) {
          flag2 = true;
        }
        newHops.push(hop);
      }
    });

    if (!flag1 || !flag2) {
      return {
        Message: "prev or next hop does not exists",
        success: false,
      };
    }

    shipment.hops = newHops;

    await shipment.save();

    // await ShipmentModel.updateOne({
    //     $set:{
    //         hops:newHops
    //     }
    // })

    console.log(shipment);

    return {
      ...shipment,
      hops: newHops,
      success: true,
    };
  } catch (error) {
    console.log("Error in Adding Hops Shipments  : ", error);
    return false;
  }
};

export const getHops = async(s_no) => {
  try {

    const shipments = await ShipmentModel.find({shipment_number:s_no});


    return shipments[0].hops;

  } catch (error) {
    console.log("Error in Adding Hops Shipments  : ", error);
    return false;
  }
};
