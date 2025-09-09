import mongoose from "mongoose";

const shipment = new mongoose.Schema({
    shipment_number:{
        type:String,
        requried:true,
        unique:true
    },
    hops:{
        type:Array,
        requried:true
    }
});

const ShipmentModel = new mongoose.model("Shipment",shipment);

export default ShipmentModel;