import React from "react";
import { useSelector } from "react-redux";

export const BasketTotal = () => {
  const { basket } = useSelector((store) => store.basket);
  return parseFloat(
    basket.reduce((total, value) => total + value.price * value.count, 0)
  ).toFixed(2);
};
