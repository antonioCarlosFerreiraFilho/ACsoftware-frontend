import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import bannerService from "../services/BannerService";

const initialState = {
  banner: [],
};

// SHOW PROJECTS
export const showBanner = createAsyncThunk("banner/list", async (thunkAPI) => {
  const data = await bannerService.showBanner();
  return data;
});

// Slices
export const bannerSlice = createSlice({
  name: "banner",
  initialState,
  reducers: {
    reset: (state) => {
      state.loading = false;
      state.messages = null;
      state.errors = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // SHOW Banner
      .addCase(showBanner.pending, (state) => {
        state.loading = true;
        state.errors = false;
      })
      .addCase(showBanner.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.errors = null;
        state.banner = action.payload;
      });
  },
});

export const { reset } = bannerSlice.actions;
export default bannerSlice.reducer;
