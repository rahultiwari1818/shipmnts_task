import { configDotenv } from "dotenv";
configDotenv();
import express from "express";
import helmet from "helmet";
import morgan from "morgan";

import path from "path";
import { fileURLToPath } from "url";
import shipmentRoutes from "./src/routes/shipments.routes.js";
import flightRoutes from "./src/routes/flight.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



const app = express();

app.use(helmet());

app.use(morgan("dev"));


app.use(express.json());

app.use(express.urlencoded({extended:true}));


app.use(express.static(path.join(__dirname,"static")));


app.use("/api/v1/shipments/",shipmentRoutes);

app.use("/api/v1/flights/",flightRoutes);







app.use((err, req, res, next) => {
  console.error(err);
  if (err.name === "MulterError") {
    return res.status(400).json({ error: err.message });
  }
  res.status(err.status || 500).json({ error: err || "Internal Server Error" });
});



export default app;