import { configureStore } from "@reduxjs/toolkit";

// SLICES
import bannerSlice from "./slices/bannerSlice";

export const store = configureStore({
  reducer: {
    banner: bannerSlice,
  },
});
