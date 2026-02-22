import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tripType: "oneway",
  from: "",
  to: "",
  departDate: "",
  returnDate: "",
  passengers: {
    adults: 1,
    children: 0,
    infants: 0,
  },
  travelClass: "Economy",
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setTripType(state, action) {
      state.tripType = action.payload;
    },
    setFrom(state, action) {
      state.from = action.payload;
    },
    setTo(state, action) {
      state.to = action.payload;
    },
    setDepartDate(state, action) {
      state.departDate = action.payload;
    },
    setReturnDate(state, action) {
      state.returnDate = action.payload;
    },
    setPassengers(state, action) {
      state.passengers = action.payload;
    },
    setTravelClass(state, action) {
      state.travelClass = action.payload;
    },
    resetBooking() {
      return initialState;
    },
  },
});

export const {
  setTripType,
  setFrom,
  setTo,
  setDepartDate,
  setReturnDate,
  setPassengers,
  setTravelClass,
  resetBooking,
} = bookingSlice.actions;

export default bookingSlice.reducer;
