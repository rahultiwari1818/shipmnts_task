import mongoose from "mongoose";

const flight = new mongoose.Schema({
    carrier:{
        type:String,
        required:true
    },
    shipmentId:{
        type:String,
        required:true
    },
    from:{
        
        type:String,
        required:true
    },
    to:{
        
        type:String,
        required:true
    },
    flight_number:{
        
        type:String,
        required:true,
        unique:true
    },
    departure:{
        type:Date,
        required:true,
    },
    arrival:{
        type:Date,
        required:true,
    },
    status:{
        type:String,
        default:"in-transit"
    }
    
});

const FlightModel = new mongoose.model("Flights",flight);

export default FlightModel;