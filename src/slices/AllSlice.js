import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import AllService from "../services/AllService";

const initialState = {
  banner: [],
  carouselServices: [],
  carouselBestService: [],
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
export const fetchCarouselService = createAsyncThunk(
  "carousel/service",
  async (thunkAPI) => {
    const data = await AllService.CarouselService();
    return data;
  },
);

// CarouselBestService
export const fetchCarouselBestService = createAsyncThunk(
  "service/info",
  async (thunkAPI) => {
    const data = await AllService.CarouselBestService();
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
      .addCase(fetchCarouselService.pending, (state) => {
        state.loading = true;
        state.errors = false;
      })
      .addCase(fetchCarouselService.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.errors = null;
        state.carouselServices = action.payload;
      })
      // CarouselService
      .addCase(fetchCarouselBestService.pending, (state) => {
        state.loading = true;
        state.errors = false;
      })
      .addCase(fetchCarouselBestService.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.errors = null;
        state.carouselBestService = action.payload;
      });
  },
});

export const { reset } = AllSlice.actions;
export default AllSlice.reducer;
