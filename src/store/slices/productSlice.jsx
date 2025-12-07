import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "@/config/config";

const initialState = {
  products: [],
  loading: true,
};

export const getProductList = createAsyncThunk("getProductList", async () => {
  const { data } = await axios.get(API_URL);
  return data;
});

export const productSlice = createSlice({
  name: "productSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getProductList.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getProductList.fulfilled, (state, action) => {
      state.products = action.payload;
      state.loading = false;
    });
  },
});

export const {} = productSlice.actions;

export default productSlice.reducer;
