import api from "./axios";

const getStatus = async () => {
  const response = await api.get("/devices/1/status");

  return response.data;
};

export default { getStatus };
