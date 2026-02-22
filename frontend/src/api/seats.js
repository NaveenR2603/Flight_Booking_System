import apiClient from "./client";

export const seatApi = {
  getByFlight: async (flightId) => {
    const res = await apiClient.get(`/seats/${flightId}`);
    return res.data;
  },

  lock: async (flightId, seatNumber) => {
    const res = await apiClient.post("/seats/lock", {
      flightId,
      seatNumber,
    });
    return res.data;
  },
};
