import { Router } from "express";
import deviceController from "./device.controller.js";

const router = Router();

router.get("/:id/status", deviceController.getDeviceStatus);

export default router;
