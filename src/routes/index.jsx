import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Basket from "@/pages/Basket";

function RouterConfig() {
  return (
    <Routes>
      <Route exact path="/" element={<Home />} />
      <Route exact path="/basket" element={<Basket />} />
    </Routes>
  );
}

export default RouterConfig;
