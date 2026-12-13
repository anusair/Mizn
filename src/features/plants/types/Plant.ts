export type Plant = {
  id: number;
  name: string;
  location: string;
  moisture: number;
  status: "healthy" | "moderate" | "needs water";
  moisturePercentage: number;
  created_at: string;
  updated_at: string;
};



