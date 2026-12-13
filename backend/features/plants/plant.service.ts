import plantModel from "./plant.model.js";
const getPlants = async () => {
  return await plantModel.findAll();
};

const getPlantById = async (id: number) => {
  const result = await plantModel.findById(id);

  return result.rows[0];
};

const addNewPlant = async (name: string, location: string) => {
  return plantModel.create(name, location);
};

const findPlant = async (id: number) => {
  return plantModel.findById(id);
};

const updatePlantName = async (id: number, newName: string) => {
  if (!newName || !newName.trim()) {
    throw new Error("Plant name shouldn't be empty!");
  }

  return plantModel.update(id, newName);
};

const getPlantsWithInfo = async (id?: number) => {
  console.log("received from controller: ", id);
  const plants = await plantModel.getWithInfo(id);

  const processPlant = (plant: PlantsType) => ({
    ...plant,
    status: getPlantStatus(plant.moisture),
    moisturePercentage: getPlantPercentageMoisture(plants.moisture),
  });

  if (id)
    return {
      ...plants,
      status: getPlantStatus(plants.moisture),
      moisturePercentage: getPlantPercentageMoisture(plants.moisture),
    };
  return plants.map((plant) => ({
    ...plant,
    status: getPlantStatus(plant.moisture),
    moisturePercentage: getPlantPercentageMoisture(plant.moisture),
  }));
};

const getPlantStatus = (moisture: number) => {
  if (moisture > 2500) return "needs water";
  if (moisture > 1800) return "moderate";

  return "healthy";
};

const getPlantPercentageMoisture = (moisture: number) => {
  const DRY_READING = 2715;
  const WET_READING = 1099;

  const percentage =
    ((DRY_READING - moisture) / (DRY_READING - WET_READING)) * 100;

  return Math.max(0, Math.min(100, Math.round(percentage)));
};
export default {
  getPlants,
  getPlantById,
  addNewPlant,
  findPlant,
  updatePlantName,
  getPlantsWithInfo,
};
