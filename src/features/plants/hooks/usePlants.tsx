import { PlantsContext } from "../contexts/PlantsContext";
import { useContext } from "react";

export const usePlants = () => {
  const context = useContext(PlantsContext);

  if (!context) {
    throw new Error("usePlants must be used within a PlantsProvider");
  }

  return context;
};
