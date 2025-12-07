import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Spinner } from "@/components/ui/spinner";
import { getProductList } from "../store/slices/productSlice";
import Product from "@/components/Product";

function Products() {
  const { products, loading } = useSelector((store) => store.product);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getProductList());
  }, []);

  return (
    <div>
      {loading && (
        <div className="flex items-center justify-center">
          <div className="items-center content-center flex-col justify-center">
            <div class="flex items-center mb-2 justify-center">
              <Spinner />
            </div>
            <p className="font-medium">product is loading...</p>
          </div>
        </div>
      )}
      <div className="md:grid grid-cols-4 gap-8">
        {products &&
          !loading &&
          products.map((product) => {
            return <Product key={product.id} product={product} />;
          })}
      </div>
    </div>
  );
}

export default Products;
