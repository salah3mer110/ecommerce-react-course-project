import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../slices/authSlice";
import productsReducer from "../slices/ProductsSlice";

export const store = configureStore({
  reducer: {
    authR: authReducer,
    productsR: productsReducer,
  },
});
