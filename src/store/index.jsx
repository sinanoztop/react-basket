import { configureStore } from "@reduxjs/toolkit";
import productReducer from "@/store/slices/productSlice";
import basketReducer from "@/store/slices/basketSlice";

export const store = configureStore({
  reducer: {
    product: productReducer,
    basket: basketReducer,
  },
});
