import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { logout } from "./authSlice";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api/v1";

// The cart is server-side only: every operation needs a logged-in user, so a
// guest is stopped here and the UI sends them to /login (see useRequireAuth).
const AUTH_REQUIRED = "Please sign in to use your cart";

// Fetch Cart
export const fetchCart = createAsyncThunk("cart/fetchCart", async (_, { getState, rejectWithValue }) => {
  const token = getState().authR.token;
  if (!token) return rejectWithValue(AUTH_REQUIRED);

  try {
    const res = await fetch(`${API_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) throw new Error("Failed to fetch cart");
    const data = await res.json();
    return data?.data?.data || [];
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

// Add to Cart
export const addToCart = createAsyncThunk("cart/addToCart", async ({ product, quantity }, { getState, rejectWithValue }) => {
  const token = getState().authR.token;
  if (!token) return rejectWithValue(AUTH_REQUIRED);

  try {
    const res = await fetch(`${API_URL}/cart`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ productId: product.id, quantity }),
    });
    if (!res.ok) throw new Error("Failed to add to cart");
    const data = await res.json();
    return data?.data?.data || [];
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

// Update Quantity
export const updateQuantity = createAsyncThunk("cart/updateQuantity", async ({ productId, quantity }, { getState, rejectWithValue }) => {
  const token = getState().authR.token;
  if (!token) return rejectWithValue(AUTH_REQUIRED);

  try {
    const res = await fetch(`${API_URL}/cart/${productId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ quantity }),
    });
    if (!res.ok) throw new Error("Failed to update quantity");
    const data = await res.json();
    return data?.data?.data || [];
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

// Remove from Cart
export const removeFromCart = createAsyncThunk("cart/removeFromCart", async (productId, { getState, rejectWithValue }) => {
  const token = getState().authR.token;
  if (!token) return rejectWithValue(AUTH_REQUIRED);

  try {
    const res = await fetch(`${API_URL}/cart/${productId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to remove from cart");
    const data = await res.json();
    return data?.data?.data || [];
  } catch (err) {
    return rejectWithValue(err.message);
  }
});


const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearCart: (state) => {
      state.items = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchCart.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchCart.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchCart.rejected, (state, action) => { state.loading = false; state.items = []; state.error = action.payload; })

      // Add
      .addCase(addToCart.fulfilled, (state, action) => { state.items = action.payload; state.error = null; })
      .addCase(addToCart.rejected, (state, action) => { state.error = action.payload; })
      // Update
      .addCase(updateQuantity.fulfilled, (state, action) => { state.items = action.payload; state.error = null; })
      .addCase(updateQuantity.rejected, (state, action) => { state.error = action.payload; })
      // Remove
      .addCase(removeFromCart.fulfilled, (state, action) => { state.items = action.payload; state.error = null; })
      .addCase(removeFromCart.rejected, (state, action) => { state.error = action.payload; })

      // Signing out drops the cart so the next user never sees it
      .addCase(logout, (state) => { state.items = []; state.error = null; });
  },
});

export const { clearCart } = cartSlice.actions;

export const selectCartItems = (state) => state.cartR.items;
export const selectCartLoading = (state) => state.cartR.loading;
export const selectCartError = (state) => state.cartR.error;
export const selectTotalItems = (state) => state.cartR.items.reduce((sum, item) => sum + (item.quantity || 0), 0);
export const selectCartTotal = (state) => state.cartR.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

export default cartSlice.reducer;
