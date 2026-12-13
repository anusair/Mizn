import { Request, Response } from "express";
import deviceService from "./device.service.js";

const getDeviceStatus = (req: Request, res: Response) => {
  try {
    const status = deviceService.getDeviceStatus();

    res.status(200).json({
      deviceId: Number(req.params.id),
      status: status,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve device status.",
    });
  }
};

export default {
  getDeviceStatus,
};
