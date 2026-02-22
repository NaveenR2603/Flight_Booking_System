import apiClient from "./client";

export const bookingApi = {
  create: async (flightId, seatId) => {
    const res = await apiClient.post("/booking/create", {
      flightId,
      seatId,
    });
    return res.data;
  },

  getByPnr: async (pnr) => {
    const res = await apiClient.get(`/booking/${pnr}`);
    return res.data;
  },

  cancel: async (pnr) => {
    const res = await apiClient.post("/booking/cancel", { pnr });
    return res.data; // Returns CancelBookingResponse with refund info
  },
};
