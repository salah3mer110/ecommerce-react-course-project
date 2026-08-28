import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../slices/authSlice";
import productsReducer from "../slices/ProductsSlice";
import cartReducer from "../slices/cartSlice";
import adminReducer from "../slices/adminSlice";

export const store = configureStore({
  reducer: {
    authR: authReducer,
    productsR: productsReducer,
    cartR: cartReducer,
    adminR: adminReducer,
  },
});
