import { configureStore } from "@reduxjs/toolkit";
import jednostkiReducer from "./jednostkiSlice";
import ulubioneReducer from "./ulubioneSlice";

export const store = configureStore({
  reducer: {
    jednostki: jednostkiReducer,
    ulubione: ulubioneReducer
  }
});
