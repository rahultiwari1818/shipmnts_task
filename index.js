import { configDotenv } from "dotenv";
configDotenv();
import connectToDB from "./src/config/db.config.js";
import app from "./app.js";

await connectToDB();

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT,()=>{
    console.log(`Server Running on PORT ${PORT}!`);
});

process.on("SIGINT", async () => {
    server.close(()=>{
        console.log("Server Closed");
    })
  process.exit(0);
});