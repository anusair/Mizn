export const statusColors: Record<
  "healthy" | "moderate" | "needs water" | "default",
  { backgroundColor: string; color: string }
> = {
  healthy: {
    backgroundColor: "#D8F3DC",
    color: "#2D6A4F",
  },
  moderate: {
    backgroundColor: "#FFF0D9",
    color: "#B7791F",
  },
  "needs water": {
    backgroundColor: "#DCEEFF",
    color: "#2874A6",
  },
  default: {
    backgroundColor: "#E0E0E0",
    color: "#6B7280",
  },
};
