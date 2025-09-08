import mongoose  from "mongoose";

export default async function connectToDB (){
    try {
        await mongoose.connect(process.env.MONGO_DB_URI);
        console.log("DB Connected Successfully");
    } catch (error) {
        console.log("Error Occuredd while Connecting to DB : ",error);
        process.exit(1);
    }
}