import { RouterProvider } from "react-router-dom";
import router from "./router";
import { usersProductApi } from "./api/ProductsApi";
import { fetchProducts } from "./Redux/slices/ProductsSlice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

function  App() {
      const dispatch = useDispatch();
      useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);
  return <RouterProvider router={router} />;
}

export default App;
