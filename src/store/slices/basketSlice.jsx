import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "@/config/config";

const initialState = {
  basket: [],
  basketTotal: 0,
};

export const basketSlice = createSlice({
  name: "basketSlice",
  initialState,
  reducers: {
    addToBasket: (state, action) => {
      let _control = state.basket.find(
        (value) => value.id === action.payload.id
      );
      if (_control == undefined) {
        state.basket = [...state.basket, action.payload];
      } else {
        state.basket = state.basket.map((value) => {
          return value.id === action.payload.id
            ? { ...value, count: value.count + 1 }
            : { ...value };
        });
      }
    },
    changeCountOfProduct: (state, action) => {
      if (action.payload.type == "plus") {
        state.basket = state.basket.map((value) => {
          return value.id === action.payload.id
            ? { ...value, count: value.count + 1 }
            : { ...value };
        });
      }
      if (action.payload.type == "minus") {
        let _product = state.basket.find(
          (value) => value.id === action.payload.id
        );

        state.basket = state.basket.map((value) => {
          return value.id === action.payload.id
            ? { ...value, count: value.count - 1 }
            : { ...value };
        });
        state.basket = state.basket.filter((value) => {
          return value.count > 0;
        });
      }
    },
  },
  extraReducers: (builder) => {},
});

export const { addToBasket, changeCountOfProduct } = basketSlice.actions;

export default basketSlice.reducer;
