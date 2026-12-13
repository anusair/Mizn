import { Router } from "express";
import sensorReadingController from "./sensor_reading.controller.js";

const router = Router();

router.post("/add/:plant_id", sensorReadingController.addOrUpadteReading);
router.post("/measure", sensorReadingController.measurePlant);

export default router;
