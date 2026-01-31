import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  jednostka: localStorage.getItem("jednostkaTemperatury") || "C"
};

const jednostkiSlice = createSlice({
  name: "jednostki",
  initialState,
  reducers: {
    zmienJednostke(state, action) {
      state.jednostka = action.payload;
      localStorage.setItem("jednostkaTemperatury", action.payload);
    }
  }
});

export const { zmienJednostke } = jednostkiSlice.actions;
export default jednostkiSlice.reducer;
