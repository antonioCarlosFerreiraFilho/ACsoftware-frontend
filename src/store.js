import { configureStore } from "@reduxjs/toolkit";

// AllSlice
import AllSlice from "./slices/AllSlice";

export const store = configureStore({
  reducer: {
    dataSlice: AllSlice,
  },
});
