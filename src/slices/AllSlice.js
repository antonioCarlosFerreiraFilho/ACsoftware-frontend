import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import AllService from "../services/AllService";

const initialState = {
  banner: [],
  CarouselService: [],
};

// BannerService
export const BannerService = createAsyncThunk(
  "banner/list",
  async (thunkAPI) => {
    const data = await AllService.BannerService();
    return data;
  },
);

// CarouselService
export const CarouselService = createAsyncThunk(
  "carousel/service",
  async (thunkAPI) => {
    const data = await AllService.CarouselService();
    return data;
  },
);

// Slices
export const AllSlice = createSlice({
  name: "dataSlice",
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
      // BannerService
      .addCase(BannerService.pending, (state) => {
        state.loading = true;
        state.errors = false;
      })
      .addCase(BannerService.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.errors = null;
        state.banner = action.payload;
      })
      // CarouselService
      .addCase(CarouselService.pending, (state) => {
        state.loading = true;
        state.errors = false;
      })
      .addCase(CarouselService.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.errors = null;
        state.CarouselService = action.payload;
      });
  },
});

export const { reset } = AllSlice.actions;
export default AllSlice.reducer;
