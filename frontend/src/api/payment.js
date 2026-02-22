import apiClient from "./client";

export const paymentApi = {
  process: async (bookingId, amount) => {
    const res = await apiClient.post("/payment/process", {
      bookingId,
      amount,
    });
    return res.data;
  },
};
