import express from "express";
import {addPackage} from  "../controllers/packageController.js";

const  router = express.Router();

router.post("/", addPackage);

export default router;