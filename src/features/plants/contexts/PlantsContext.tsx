import { Plant } from "@/features/plants/types/Plant";
import { createContext, useState } from "react";

type PlantsContextType = {
  plants: Plant[];
  setPlants: React.Dispatch<React.SetStateAction<Plant[]>>;
};

export const PlantsContext = createContext<PlantsContextType | undefined>(
  undefined
);

export const PlantsProvider = ({ children }: { children: React.ReactNode }) => {
  const [plants, setPlants] = useState<Plant[]>([]);
  return (
    <PlantsContext.Provider value={{ plants, setPlants }}>
      {children}
    </PlantsContext.Provider>
  );
};
