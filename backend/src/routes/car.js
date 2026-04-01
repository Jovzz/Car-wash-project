import express from "express";
import { addCar } from "../controllers/carController.js";

const router = express.Router();

router.post("/", addCar);
router.get("/", (req, res) => { 
    res.send("Car router");
});

export default router;