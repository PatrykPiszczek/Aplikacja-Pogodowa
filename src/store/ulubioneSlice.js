import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  miasta: JSON.parse(localStorage.getItem("ulubioneMiasta")) || []
};

const ulubioneSlice = createSlice({
  name: "ulubione",
  initialState,
  reducers: {
    przelaczUlubione(state, action) {
      const miasto = action.payload;

      if (state.miasta.includes(miasto)) {
        state.miasta = state.miasta.filter(m => m !== miasto);
      } else {
        state.miasta.push(miasto);
      }

      localStorage.setItem("ulubioneMiasta", JSON.stringify(state.miasta));
    }
  }
});

export const { przelaczUlubione } = ulubioneSlice.actions;
export default ulubioneSlice.reducer;
