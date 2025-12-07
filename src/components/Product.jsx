import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToBasket } from "../store/slices/basketSlice";
import { Check, Plus, Search } from "lucide-react";

function Product({ product }) {
  const { price, description, image, id, title } = product;

  const { basket } = useSelector((store) => store.basket);

  const isInBasket = basket.find((item) => item.id === id);

  const dispatch = useDispatch();

  const addBasket = (id) => {
    let _payload = {
      id: id,
      count: 1,
      name: title,
      price: price,
      image: image,
    };
    dispatch(addToBasket(_payload));
  };

  return (
    <div className="w-full shadow border border-gray-50 rounded p-5">
      <div className="flex items-center justify-center">
        <img className="object-contain w-full max-w-2/3 h-80" src={image} />
      </div>
      <div className="flex items-center justify-between mt-10 gap-5">
        <div className="font-medium">{title}</div>
        <div className="font-medium bg-red-500 text-white px-3 py-2 rounded text-sm">
          ${price}
        </div>
      </div>
      <div className="border-t pb-7 mt-7"></div>
      <div className="text-sm">
        <p className="font-bold mb-2">Description;</p>
        {description}
      </div>
      <div className="border-t pb-7 mt-7"></div>
      <div className="flex items-center justify-center gap-5">
        <span className="flex gap-2 items-center justify-center text-center px-3 py-2 text-sm rounded cursor-pointer bg-black text-white">
          <span>detaya git</span>
          <Search width={18} height={20} />
        </span>
        {!isInBasket && (
          <span
            onClick={() => addBasket(id)}
            className="flex items-center justify-center gap-1 px-3 py-2 text-white font-medium bg-green-500 text-sm rounded cursor-pointer"
          >
            <Plus width={18} height={20} />
            <span>Sepete Ekle</span>
          </span>
        )}
        {isInBasket && (
          <span className="flex items-center justify-center gap-1 px-3 py-2 text-white font-medium bg-red-500 text-sm rounded cursor-no-drop">
            <Check width={18} height={20} />
            sepete eklendi
          </span>
        )}
      </div>
    </div>
  );
}

export default Product;
