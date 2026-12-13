import { Request, Response } from "express";
import sensorReadingService from "./sensor_reading.service.js";

const addOrUpadteReading = async (req: Request, res: Response) => {
  try {
    const { plant_id } = req.params;
    const { moisture } = req.body;

    const result = await sensorReadingService.addOrUpadteReading(
      Number(plant_id),
      moisture
    );

    return res.status(201).json({
      message: "Reading has been added/updated successfully.",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong while adding, updating a reading.",
    });
  }
};

const measurePlant = async (req: Request, res: Response) => {
  try {
    const plantId = Number(req.body.plantId);

    const result = await sensorReadingService.measurePlant(plantId);

    res.status(201).json({
      message: "Measurement completed successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to measure plant.",
    });
  }
};

export default { addOrUpadteReading, measurePlant };
