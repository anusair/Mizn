import { NextFunction, Request, Response } from "express";
import plantService from "./plant.service.js";

const getPlants = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await plantService.getPlants();

    res.status(200).json({
      message: "Plants has been retrieved!",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong while retrieving plants.",
    });
    console.error(error);
  }
};

const addNewPlant = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, location } = req.body;

    const result = await plantService.addNewPlant(name, location);
    res.status(201).json({
      message: "Plant has been added successfully.",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong while adding.",
    });

    console.error(error);
  }
};

const updatePlantName = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { newName } = req.body;

    const result = await plantService.updatePlantName(Number(id), newName);

    if (!result) {
      return res.status(404).json({
        message: "Plant isn't found!",
      });
    }

    return res.status(200).json({
      message: "Plant's name has been updated.",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong.",
    });

    console.error(error);
  }
};

const getPlantsWithInfo = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    const result = await plantService.getPlantsWithInfo(Number(id));

    res.status(200).json({
      message: "Plant retrived successfully!",
      result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong while retrieving plant with their info.",
    });
  }
};

export default { getPlants, addNewPlant, updatePlantName, getPlantsWithInfo };
