import { Router } from "express";
import plantController from "./plant.controller.js";

const router = Router();

router.get("/", plantController.getPlants);
router.get("/info", plantController.getPlantsWithInfo);
router.get("/info/:id", plantController.getPlantsWithInfo);

router.post("/", plantController.addNewPlant);
router.patch("/:id", plantController.updatePlantName);

export default router;
