import React from "react";
import { Home, ShoppingBasket } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Header() {
  const { basket } = useSelector((store) => store.basket);

  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 md:px-0">
      <div className="flex items-center justify-between pt-10">
        <div
          className="flex items-center gap-3 font-medium text-md md:text-lg cursor-pointer"
          onClick={() => navigate("/")}
        >
          <Home /> Basic Commerce Products
        </div>
        <div className="">
          <span
            onClick={() => navigate("/basket")}
            className="flex items-center gap-2 cursor-pointer"
          >
            <ShoppingBasket />
            Basket ({basket.length})
          </span>
        </div>
      </div>
    </div>
  );
}

export default Header;
