import { PlusCircle, MinusCircle, Triangle, ArrowRight } from "lucide-react";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeCountOfProduct } from "@/store/slices/basketSlice";
import { BasketTotal } from "../helpers/BasketHelper";

function Basket() {
  const { basket } = useSelector((store) => store.basket);

  const dispatch = useDispatch();

  const changeCount = (type, id) => {
    let _payload = {
      id: id,
      type: type,
    };
    dispatch(changeCountOfProduct(_payload));
  };

  return (
    <div className="container mx-auto mt-2">
      <div className="grid md:grid-cols-[2fr_1fr] gap-10 mt-10 px-4 md:px-0">
        <div className="">
          <p className="font-bold text-2xl">Your Basket;</p>
          <div className="mt-10">
            {!basket ||
              (basket.length == 0 && (
                <div className="p-5 bg-yellow-200 rounded text-md font-medium flex items-center gap-3">
                  <Triangle />
                  Your basket is empty.
                </div>
              ))}
            {basket &&
              basket.map((value) => {
                return (
                  <div
                    key={value.id}
                    className="flex items-center justify-between gap-10 p-5 shadow rounded mb-5"
                  >
                    <div className="flex items-center gap-5">
                      <div className="">
                        <img
                          className="object-contain"
                          width={60}
                          height={60}
                          src={value.image}
                        />
                      </div>
                      <div className="">
                        <p className="font-bold text-md">{value.name}</p>
                        <p>${value.price}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span
                        onClick={() => changeCount("minus", value.id)}
                        className="cursor-pointer"
                      >
                        <MinusCircle />
                      </span>
                      <span className="text-xl font-bold">{value.count}</span>
                      <span
                        onClick={() => changeCount("plus", value.id)}
                        className="cursor-pointer"
                      >
                        <PlusCircle />
                      </span>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
        <div className="">
          <p className="font-bold mb-2 text-2xl">Summary of Basket;</p>
          <div className="flex items-center justify-between mt-4">
            <div className="font-medium">Basket Total:</div>
            <div className="font-bold">
              $<BasketTotal />
            </div>
          </div>
          <div className="flex items-center justify-between mt-4">
            <div className="font-medium">Discount Total:</div>
            <div className="font-bold">$0.00</div>
          </div>
          <div className="flex items-center justify-between mt-4">
            <div className="font-medium">General Total:</div>
            <div className="font-bold text-lg text-green-400">
              $<BasketTotal />
            </div>
          </div>
          <div className="flex items-center justify-center bg-green-400 text-white rounded font-medium mt-4 py-2 gap-2 cursor-pointer">
            Payment <ArrowRight />{" "}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Basket;
