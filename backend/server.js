import express from "express";
import cors from "cors";
import db from "./src/config/db.js";

import authRoutes from "./src/routes/auth.js";
import carRoutes from "./src/routes/car.js";
import packageRoutes from "./src/routes/package.js";
import serviceRoutes from "./src/routes/service.js";
import paymentRoutes from "./src/routes/payment.js";
import reportRoutes from "./src/routes/report.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth",authRoutes);
app.use("/car",carRoutes);
app.use("/package",packageRoutes);
app.use("/service",serviceRoutes);
app.use("/payment",paymentRoutes);
app.use("/report",reportRoutes);


app.listen(3000,()=> console.log("server running",3000));


