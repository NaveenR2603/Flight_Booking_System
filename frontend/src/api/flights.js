import apiClient from "./client";

export const flightApi = {
  search: async (source, destination, date) => {
    const res = await apiClient.post("/flights/search", {
      source,
      destination,
      date,
    });
    return res.data;
  },

  searchWithConnections: async (source, destination, date, includeConnecting = true, maxLayoverMinutes = 240) => {
    const res = await apiClient.post("/flights/search/connections", {
      source,
      destination,
      date,
      includeConnecting,
      maxLayoverMinutes,
    });
    return res.data;
  },
};
